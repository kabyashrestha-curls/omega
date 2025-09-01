// pages/api/sitemap.xml.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { query } from "../../lib/db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/xml");

  try {
    const baseUrl = "https://omegarealhomes.com";

    // Fetch all property slugs
    const propertiesResult = await query(
      "SELECT slug, updated_at FROM properties"
    );
    const properties = propertiesResult.rows || [];

    // Fetch all profiles (users) → assuming you have slug column
    const profilesResult = await query(
      "SELECT id, name, slug, updated_at FROM users"
    );
    const profiles = profilesResult.rows || [];

    // ✅ Static pages
    const staticPages = [
      "",
      "about",
      "contact",
      "login",
      "register",
      "add-property",
      "profiles", // listing page
      "properties", // listing page
    ];

    // Properties entries
    const propertyEntries = properties
      .map(
        (p: any) => `
        <url>
          <loc>${baseUrl}/properties/${p.slug}</loc>
          <lastmod>${
            p.updated_at
              ? new Date(p.updated_at).toISOString()
              : new Date().toISOString()
          }</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.8</priority>
        </url>`
      )
      .join("");

    // Profiles entries
    const profileEntries = profiles
      .map((u: any) => {
        const profileSlug = u.slug || `${u.name?.toLowerCase().replace(/\s+/g, "-")}-${u.id}`;
        return `
        <url>
          <loc>${baseUrl}/profiles/${profileSlug}</loc>
          <lastmod>${
            u.updated_at
              ? new Date(u.updated_at).toISOString()
              : new Date().toISOString()
          }</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.6</priority>
        </url>`;
      })
      .join("");

    // Static pages entries
    const staticEntries = staticPages
      .map(
        (page) => `
        <url>
          <loc>${baseUrl}/${page}</loc>
          <lastmod>${new Date().toISOString()}</lastmod>
          <changefreq>monthly</changefreq>
          <priority>0.5</priority>
        </url>`
      )
      .join("");

    // Combine into one sitemap
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${staticEntries}
        ${propertyEntries}
        ${profileEntries}
      </urlset>`;

    res.status(200).send(sitemap);
  } catch (error) {
    console.error("Error generating sitemap:", error);
    res.status(500).send("Error generating sitemap");
  }
}
