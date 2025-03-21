import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db'; // Your DB query helper

interface ListRequest {
  centerLat: number;
  centerLon: number;
  radius: number;
  selectedCategories: string[];
  elevationThreshold: number;
  page: number;
  limit: number;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { 
      centerLat, 
      centerLon, 
      radius = 10, // Default radius in kilometers
      selectedCategories = '',  
      elevationThreshold = 0,  
      page = 1,
      limit = 10
    } = req.query;

    console.log('Query Parameters:', req.query);

    let categories: string[] = [];
    if (typeof selectedCategories === 'string') {
      categories = selectedCategories.split(',');
    } else if (Array.isArray(selectedCategories)) {
      categories = selectedCategories;
    }

    const parsedCenterLat = parseFloat(centerLat as string);
    const parsedCenterLon = parseFloat(centerLon as string);
    const parsedRadius = parseFloat(radius as string);
    const parsedElevationThreshold = parseFloat(elevationThreshold as string);
    const parsedPage = parseInt(page as string, 10);
    const parsedLimit = parseInt(limit as string, 10);

    if (isNaN(parsedCenterLat) || isNaN(parsedCenterLon) || isNaN(parsedRadius)) {
      return res.status(400).json({ error: 'Invalid center coordinates or radius' });
    }

    const categoryFilter = categories.length ? 
      `AND category IN (${categories.map(c => `'${c}'`).join(',')})` : '';
    const elevationFilter = parsedElevationThreshold >= 0 ? 
      `AND elevation >= $4` : '';

    const offset = (parsedPage - 1) * parsedLimit;

    const queryText = `
      SELECT id, title, slug, category, latitude, longitude, elevation, created_at
      FROM lists
      WHERE ST_DWithin(
        geography(ST_MakePoint(longitude, latitude)),
        geography(ST_MakePoint($1, $2)),
        $3 * 1000
      )
      ${categoryFilter}
      ${elevationFilter}
      LIMIT $5
      OFFSET $6
    `;

    const params = [
      parsedCenterLon, 
      parsedCenterLat, 
      parsedRadius,  
      parsedElevationThreshold >= 0 ? parsedElevationThreshold : undefined,  
      parsedLimit, 
      offset
    ].filter(param => param !== undefined);

    const result = await query(queryText, params);
    const listings = result.rows.map((listing: any) => ({
      ...listing,
      latitude: parseFloat(listing.latitude),
      longitude: parseFloat(listing.longitude),
      elevation: parseFloat(listing.elevation),
    }));

    const countResult = await query(`
      SELECT COUNT(*) FROM lists
      WHERE ST_DWithin(
        geography(ST_MakePoint(longitude, latitude)),
        geography(ST_MakePoint($1, $2)),
        $3 * 1000
      )
      ${categoryFilter}
      ${elevationFilter}
    `, [
      parsedCenterLon, 
      parsedCenterLat, 
      parsedRadius,
      parsedElevationThreshold >= 0 ? parsedElevationThreshold : undefined
    ]);

    const totalListings = parseInt(countResult.rows[0].count, 10);

    res.status(200).json({ listings, totalListings });

  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ error: 'Error fetching listings' });
  }
}
