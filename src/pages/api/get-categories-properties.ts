import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getCategoriesWithCounts = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    
    // Modify the query to count the number of lists in each category
    const result = await client.query(`
      SELECT category, COUNT(*) as count 
      FROM properties 
      GROUP BY category 
      ORDER BY category
    `);

    // Map the results to an array of objects
    const categoriesWithCounts = result.rows.map(row => ({
      category: row.category,
      count: parseInt(row.count, 10) // Parse the count to an integer
    }));

    client.release();
    res.status(200).json(categoriesWithCounts);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Error fetching categories' });
  }
};

export default getCategoriesWithCounts;
