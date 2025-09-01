// pages/api/bookmarks.ts
import { NextApiRequest, NextApiResponse } from "next";
import { Pool } from "pg";
import jwt from "jsonwebtoken";

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

async function getUserIdFromToken(req: NextApiRequest): Promise<number | null> {
  const auth = req.headers.authorization;
  if (!auth) return null;

  const token = auth.split(" ")[1]; // Bearer <token>
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;

  try {
    const decoded = jwt.verify(token, secret) as { userId: number };
    return decoded.userId;
  } catch (err) {
    console.error("JWT verification failed:", err);
    return null;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = await getUserIdFromToken(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  if (req.method === "POST") {
    const { propertyId, action } = req.body;
    if (!propertyId || !["add", "remove"].includes(action)) {
      return res.status(400).json({ error: "Invalid request" });
    }

    try {
      if (action === "add") {
        await pool.query(
          "INSERT INTO user_bookmarks (user_id, property_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
          [userId, propertyId]
        );
      } else {
        await pool.query(
          "DELETE FROM user_bookmarks WHERE user_id = $1 AND property_id = $2",
          [userId, propertyId]
        );
      }
      return res.status(200).json({ success: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to update bookmark" });
    }
  }

  if (req.method === "GET") {
    try {
      // Get all bookmarked property IDs
      const { rows: bookmarkRows } = await pool.query(
        "SELECT property_id FROM user_bookmarks WHERE user_id = $1",
        [userId]
      );

      const propertyIds = bookmarkRows.map((r) => r.property_id);

      // If client only needs IDs
      if (req.query.idsOnly === "true") {
        return res.status(200).json({ bookmarks: propertyIds });
      }

      if (propertyIds.length === 0) {
        return res.status(200).json({ bookmarks: [] });
      }

      // Fetch full property data
      const { rows: properties } = await pool.query(
        `SELECT id, title, description, images, created_at, slug, status, price, area
         FROM properties
         WHERE id = ANY($1::int[])`,
        [propertyIds]
      );

      return res.status(200).json({ bookmarks: properties });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch bookmarks" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
