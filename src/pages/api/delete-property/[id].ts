import { notifyAdmin } from '@/components/NotifyAdmin';
import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'DELETE') {
    try {
      // 1. Fetch property before deleting
      const result = await pool.query('SELECT * FROM properties WHERE id = $1', [id]);
      const property = result.rows[0];

      if (!property) {
        return res.status(404).json({ error: 'Property not found' });
      }

      // 2. Delete property
      await pool.query('DELETE FROM properties WHERE id = $1', [id]);

      // 3. Send notification to admin
      await notifyAdmin(
        "Property Deleted",
        `The property "${property.title}" (ID: ${property.id}) was deleted by a user.`
      );

      res.status(200).json({ message: 'Property deleted successfully' });

    } catch (error) {
      console.error('Error deleting property:', error);
      res.status(500).json({ error: 'Error deleting property' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
