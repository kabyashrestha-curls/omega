import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs';

interface Location {
  id: number;
  lat: number;
  lon: number;
  category: string;
  elevation: number;
  title: string;
  score: number;
  slug: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    console.log("Fetching locations from database...");

    // Extract query parameters
    const { categories, elevationThreshold, minLon, minLat, maxLon, maxLat } = req.query;

    // Parse categories and ensure it's an array (if provided)
    const categoryList = Array.isArray(categories) ? categories : categories ? categories.split(',') : [];

    // Create the base SQL query
    let queryText = `
      SELECT id, title, slug, latitude AS lat, longitude AS lon, category, elevation, score
      FROM lists
      WHERE 1=1
    `;

    // Add filters based on categories if provided
    if (categoryList.length > 0) {
      queryText += ` AND category IN ('${categoryList.join("', '")}')`;
    }

    // Add the elevation threshold filter if provided
    if (elevationThreshold) {
      const elevation = parseInt(elevationThreshold as string);
      queryText += ` AND elevation >= ${elevation}`;
    }

    // Add the bounding box filter if provided
    if (minLon && minLat && maxLon && maxLat) {
      queryText += `
        AND longitude BETWEEN ${minLon} AND ${maxLon}
        AND latitude BETWEEN ${minLat} AND ${maxLat}
      `;
    }

    // Add the ORDER BY clause to sort by score in descending order
    queryText += ` ORDER BY score DESC`;

    // Limit results for performance
    queryText += ` LIMIT 25`;

    // Execute the query
    const result = await query(queryText) as { rows: { id: number; title: string; lat: string; lon: string; category: string; elevation: number; score: number; slug: string; }[] };

    console.log("Raw database result:", result);

    // Map to ensure consistent data structure and normalize category names
    const locations: Location[] = result.rows.map((location) => ({
      id: location.id,
      lat: parseFloat(location.lat),
      lon: parseFloat(location.lon),
      category: location.category.charAt(0).toUpperCase() + location.category.slice(1), // Capitalize category
      elevation: location.elevation,
      title: location.title,
      score: location.score,
      slug: location.slug,
    }));

    console.log("Processed locations data:", locations);

    if (locations.length === 0) {
      console.log("No locations found.");
      return res.status(404).json({ message: 'No locations found' });
    }

    // Return the locations
    res.status(200).json({ locations });
    console.log("Response sent:", { locations });
  } catch (error) {
    console.error("Error fetching locations:", error);
    res.status(500).json({ message: 'Error fetching locations from database' });
  }
}
