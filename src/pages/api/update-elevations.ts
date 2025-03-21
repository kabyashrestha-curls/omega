import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Function to fetch elevation data from the external API
async function fetchElevation(lat: number, lon: number): Promise<number | null> {
  try {
    const response = await fetch(`https://api.open-elevation.com/api/v1/lookup?locations=${lat},${lon}`);
    const data = await response.json();
    return data.results[0]?.elevation || null;
  } catch (error) {
    console.error("Error fetching elevation:", error);
    return null;
  }
}

// Function to introduce a delay
function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const targetIds = [2087, 2089, 2088, 1757, 1758, 1559, 1558];
  const newLatitude = 28.144635;
  const newLongitude = 82.710544;

  try {
    const client = await pool.connect();

    // First, update latitude and longitude for each target ID
    for (const id of targetIds) {
      await client.query("UPDATE lists SET latitude = $1, longitude = $2 WHERE id = $3", [newLatitude, newLongitude, id]);
    }

    // Fetch elevation for the new coordinates and update each listing with the elevation
    const elevation = await fetchElevation(newLatitude, newLongitude);

    if (elevation !== null) {
      for (const id of targetIds) {
        await client.query("UPDATE lists SET elevation = $1 WHERE id = $2", [elevation, id]);
        console.log(`Updated elevation for listing ID: ${id} with elevation: ${elevation}`);
        await delay(500); // Delay to avoid API rate limits
      }
    }

    client.release();
    res.status(200).json({ success: true, updated: targetIds.length });
  } catch (err) {
    console.error("Error updating elevations:", err);
    res.status(500).json({ error: 'Error updating elevations' });
  }
}
