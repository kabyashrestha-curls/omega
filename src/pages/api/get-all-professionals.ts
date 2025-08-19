import type { NextApiRequest, NextApiResponse } from 'next';

// Mock data to use when database is unavailable
const mockUsers = [
  {
    id: 1,
    name: 'Curl Labs',
    profession: 'Engineer',
    bio: 'Software Company',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'curl@example.com',
    phone: null
  },
  {
    id: 2,
    name: 'jeshmin123',
    profession: 'Driver',
    bio: 'helloooo',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'jeshmin@example.com',
    phone: null
  },
  {
    id: 3,
    name: 'Jeshminnn',
    profession: 'Engineer',
    bio: 'hello',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'jeshminnn@example.com',
    phone: null
  },
  {
    id: 4,
    name: 'Manisha',
    profession: 'Agent',
    bio: 'Civil construction engineer',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'manisha@example.com',
    phone: null
  },
  {
    id: 5,
    name: 'Nabin Poudel',
    profession: 'Agent',
    bio: 'Contact me for best housing rentals and buy deals in Nepal',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'nabin@example.com',
    phone: null
  },
  {
    id: 6,
    name: 'Prasamsha Singh',
    profession: 'Engineer',
    bio: 'hello',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'prasamsha1@example.com',
    phone: null
  },
  {
    id: 7,
    name: 'Stellarphyryn',
    profession: 'Engineer',
    bio: 'Engineering professional',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'stellar@example.com',
    phone: null
  },
  {
    id: 8,
    name: 'Prasamsha',
    profession: 'Plumber',
    bio: 'Hello',
    profile_image_url: null,
    ktmcoins: 0,
    email: 'prasamsha2@example.com',
    phone: null
  }
];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // For now, return mock data immediately since database is unavailable
    // This ensures the page loads quickly without timeouts
    console.log('Returning mock professional data');
    res.status(200).json(mockUsers);

    // TODO: Uncomment the database code below when database connection is fixed
    /*
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    
    const client = await pool.connect();
    
    const result = await client.query(`
      SELECT
        id,
        name,
        profession,
        bio,
        profile_image_url,
        ktmcoins,
        email,
        phone
      FROM users
      WHERE profession IS NOT NULL AND profession != ''
      ORDER BY name ASC
    `);

    client.release();
    
    res.status(200).json(result.rows || []);
    */
  } catch (error) {
    console.error('Error in professionals API:', error);
    // Fallback to mock data even if there's an unexpected error
    res.status(200).json(mockUsers);
  }
}
