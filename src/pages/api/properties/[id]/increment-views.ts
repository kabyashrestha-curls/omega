import { NextApiRequest, NextApiResponse } from "next";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

// Simple in-memory cache to prevent multiple fast increments from same IP
const recentViews: Record<string, number> = {};
const VIEW_COOLDOWN = 30 * 1000; // 30 seconds per IP

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!id || Array.isArray(id)) return res.status(400).json({ error: "Invalid property ID" });

  const cacheKey = `${id}-${ip}`;
  const now = Date.now();

  // Prevent rapid multiple increments from same IP
  if (recentViews[cacheKey] && now - recentViews[cacheKey] < VIEW_COOLDOWN) {
    // Return current views without incrementing
    try {
      const { rows } = await pool.query("SELECT views FROM properties WHERE id = $1", [id]);
      return res.status(200).json({ views: rows[0]?.views || 0 });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch views" });
    }
  }

  recentViews[cacheKey] = now;

  try {
    const { rows } = await pool.query(
      `
      UPDATE properties
      SET views = COALESCE(views, 0) + 1
      WHERE id = $1
      RETURNING views
      `,
      [id]
    );

    if (!rows.length) return res.status(404).json({ error: "Property not found" });

    res.status(200).json({ views: rows[0].views });
  } catch (err) {
    console.error("Failed to increment views:", err);
    res.status(500).json({ error: "Failed to increment views" });
  }
}
