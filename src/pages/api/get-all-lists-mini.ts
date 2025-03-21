import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';
import { parse } from 'json2csv';  // Import json2csv's parse function

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { category, page = 1 } = req.query;
  const limit = 2500;
  const offset = (Number(page) - 1) * limit;

  try {
    let query = 'SELECT id, title, category FROM lists';
    const values: (string | number)[] = [];

    // Add category filter if specified
    if (category) {
      query += ' WHERE category = $1';
      values.push(category as string);
    }

    // Add pagination
    query += ` ORDER BY created_at DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`;
    values.push(limit, offset);

    const { rows } = await pool.query(query, values);

    // Convert the rows into CSV format
    const csv = parse(rows);

    // Set the response headers to trigger a file download
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=lists.csv');

    // Send the CSV file in the response
    res.status(200).send(csv);
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ error: 'Error fetching listings' });
  }
}
