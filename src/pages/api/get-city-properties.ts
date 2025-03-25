import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getCityProperties = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    
    // Query to get all unique locations from the 'properties' table
    const result = await client.query('SELECT DISTINCT location FROM properties');
    
    // Extract city names by splitting the location string
    const cities = result.rows.map((row) => {
      if (!row.location) {
        return null; // If location is null or empty, return null
      }
      const locationParts = row.location.split(',').map((part: string) => part.trim());
      const city = locationParts[locationParts.length - 3]; // Get the third-to-last part as the city
      return city || null; // If city is empty, return null
    });

    console.log('Cities before filtering:', cities); // Debugging: Log cities

    // Filter out null or empty cities, remove duplicates, and sort the cities alphabetically
    const uniqueCities = Array.from(new Set(cities.filter(city => city !== null && city !== ''))).sort();

    console.log('Unique cities:', uniqueCities); // Debugging: Log filtered and unique cities

    client.release();
    res.status(200).json(uniqueCities); // Return the list of unique cities
  } catch (error) {
    console.error('Error fetching cities:', error);
    res.status(500).json({ error: 'Error fetching cities' });
  }
};

export default getCityProperties;
