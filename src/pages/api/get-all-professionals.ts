import type { NextApiRequest, NextApiResponse } from "next";
import { query } from "../../lib/dbs";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const result = await query(`
      SELECT
        id,
        name,
        profession,
        bio,
        profile_image_url,
        ktmcoins,
        CONCAT(LOWER(REPLACE(name, ' ', '-')), '-', id) AS slug
      FROM users
      WHERE profession IS NOT NULL
      ORDER BY name ASC
    `);

    const users = result.rows.map((r) => ({
      ...r,
      slug: r.slug, // ensure frontend receives slug
    }));

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
}
