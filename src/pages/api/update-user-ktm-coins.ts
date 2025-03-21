import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PATCH') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  const { userId, newKtmcoins } = req.body;

  if (typeof newKtmcoins !== 'number' || newKtmcoins < 0) {
    return res.status(400).json({ error: 'Invalid KTM coins amount' });
  }

  try {
    // Update the user's KTM coins
    const result = await query(
      `UPDATE users 
       SET ktmcoins = $1 
       WHERE id = $2
       RETURNING *`,
      [newKtmcoins, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('KTM coins updated successfully:', result.rows[0]);
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error updating KTM coins:', error);
    res.status(500).json({ error: 'Error updating KTM coins' });
  }
}
