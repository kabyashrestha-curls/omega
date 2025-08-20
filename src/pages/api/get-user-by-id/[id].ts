import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

// Initialize PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.POSTGRES_URLS,
});

const getUserById = async (req: NextApiRequest, res: NextApiResponse) => {
  const { id } = req.query;

  // Allow only GET
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Validate ID - allow both numeric and string IDs
  if (!id || (typeof id !== 'string' && typeof id !== 'number')) {
    return res.status(400).json({ error: 'Invalid or missing user ID' });
  }

  try {
    const client = await pool.connect();
    let result;

    // Try first with numeric ID if it's a number
    if (!isNaN(Number(id))) {
      result = await client.query(
        `SELECT id, name, profession, bio, profile_image_url, phone, email, cover_image_url, youtube_url 
         FROM users 
         WHERE id = $1`,
        [Number(id)]
      );
    }

    // If no result and it's a string, try searching by name or other fields
    if ((!result || result.rows.length === 0) && typeof id === 'string') {
      // Try to find user by username-like pattern or name
      const searchTerm = id.replace(/[-_]/g, ' '); // Convert dashes/underscores to spaces
      result = await client.query(
        `SELECT id, name, profession, bio, profile_image_url, phone, email, cover_image_url, youtube_url 
         FROM users 
         WHERE (LOWER(name) LIKE LOWER($1) OR LOWER(email) LIKE LOWER($1)) 
         LIMIT 1`,
        [`%${searchTerm}%`]
      );
    } client.release();

    if (result && result.rows.length > 0) {
      console.log(`User found: ID ${id}, Name: ${result.rows[0].name}`);
      res.status(200).json(result.rows[0]);
    } else {
      console.log(`User not found for ID: ${id}`);
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Error fetching user' });
  }
};

export default getUserById;
