// pages/api/bookmarked-properties.ts
import { NextApiRequest, NextApiResponse } from "next";
import { Pool } from "pg";
import jwt, { JwtPayload } from "jsonwebtoken";

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

interface DecodedToken extends JwtPayload {
  userId: number;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const token = req.headers.authorization?.split(" ")[1];
  const secret = process.env.JWT_SECRET;

  if (!token || !secret) return res.status(401).json({ error: "Unauthorized" });

  let decoded: DecodedToken;
  try {
    decoded = jwt.verify(token, secret) as DecodedToken;
    if (!decoded.userId) throw new Error("Invalid token");
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const userId = decoded.userId;

  try {
    // Get bookmarked property IDs
    const { rows: idsRows } = await pool.query(
      "SELECT property_id FROM user_bookmarks WHERE user_id=$1",
      [userId]
    );
    const ids = idsRows.map((r) => r.property_id);

    if (!ids.length) return res.status(200).json([]);

    // Fetch property details
    const { rows } = await pool.query(
      `SELECT id, title, description, images, created_at, slug, price, area, status
       FROM properties
       WHERE id = ANY($1::int[])`,
      [ids]
    );

    const normalized = rows.map((r) => ({
      id: r.id,
      title: r.title || "Untitled",
      description: r.description || "",
      images: r.images ? (Array.isArray(r.images) ? r.images : [r.images]) : [],
      created_at: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
      slug: r.slug || "#",
      price: r.price ? Number(r.price) : 0,
      area: r.area ? Number(r.area) : 0,
      status: r.status || "draft",
    }));

    res.status(200).json(normalized);
  } catch (err) {
    console.error("bookmarked-properties error:", err);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
}
