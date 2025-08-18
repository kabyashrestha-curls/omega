import { Client } from 'pg';

export default async function handler(req: any, res: any) {
  const client = new Client({
    user: process.env.PGUSER,
    host: process.env.PGHOST, // Make sure PGHOST does not include 'http://'
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT ? parseInt(process.env.PGPORT) : 5432,
  });

  try {
    await client.connect();

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255),
        phone VARCHAR(30) UNIQUE,
        verified BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await client.query(createTableQuery);

    res.status(200).json({ message: 'Users table created successfully' });
  } catch (error) {
    console.error('Error creating table:', error);
    res.status(500).json({ error: 'Failed to create table' });
  } finally {
    await client.end();
  }
}
