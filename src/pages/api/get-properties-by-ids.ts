// pages/api/get-properties-by-ids.ts
import { NextApiRequest, NextApiResponse } from "next";
import { Pool } from "pg";
import jwt from "jsonwebtoken";

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

// Optional JWT check for API
async function getUserIdFromToken(req: NextApiRequest): Promise<number | null> {
  const auth = req.headers.authorization;
  const secret = process.env.JWT_SECRET;
  if (!auth || !secret) return null;

  const token = auth.split(" ")[1];
  try {
    const decoded = jwt.verify(token, secret) as { userId: number };
    return decoded.userId;
  } catch (err) {
    return null;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const userId = await getUserIdFromToken(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0)
      return res.status(400).json({ error: "Invalid request" });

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
    console.error("get-properties-by-ids error:", err);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
}
