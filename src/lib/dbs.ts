// lib/db.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.POSTGRES_URLS,
});

export const query = (text: string, params?: any[]) => pool.query(text, params);
