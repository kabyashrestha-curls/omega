import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/dbs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PATCH') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  const { listingId } = req.query;
  const { featured, startDate, endDate } = req.body;

  if (!listingId) {
    return res.status(400).json({ error: 'Listing ID is required' });
  }

  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    // Log the request details
    console.log('Request received with: ', { listingId, featured, startDate, endDate });

    if (typeof featured !== 'boolean') {
      return res.status(400).json({ error: 'Featured status must be a boolean' });
    }

    // Convert empty strings for dates to null
    const validStartDate = startDate === '' ? null : startDate;
    const validEndDate = endDate === '' ? null : endDate;

    // Fetch user's current KTM coins balance
    const userRes = await query('SELECT ktmcoins FROM users WHERE id = $1', [userId]);
    if (userRes.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const currentKtmcoins = userRes.rows[0].ktmcoins;

    // Calculate the cost of featuring based on the selected date range
    const cost = calculateKtmCoinsCost(validStartDate, validEndDate);

    if (currentKtmcoins < cost) {
      return res.status(400).json({ error: `Insufficient KTM coins. You need ${cost} coins to feature this listing, but you only have ${currentKtmcoins} coins.` });
    }

    // Deduct the calculated coins from the user's balance
    const updatedKtmcoins = currentKtmcoins - cost;
    await query('UPDATE users SET ktmcoins = $1 WHERE id = $2', [updatedKtmcoins, userId]);

    // Update the listing's featured status and dates
    const result = await query(
      `UPDATE lists 
       SET featured = $1, feature_start_date = $2, feature_end_date = $3 
       WHERE id = $4 AND user_id = $5
       RETURNING *`,
      [featured, validStartDate, validEndDate, listingId, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Listing not found or you do not have permission' });
    }

    console.log('Feature status updated successfully:', result.rows[0]);
    res.status(200).json(result.rows[0]); // Return the updated listing
  } catch (error) {
    console.error('Error updating listing featured status:', error);
    res.status(500).json({ error: 'Error updating featured status' });
  }
}

// Calculate the required coins based on the feature duration in days
function calculateKtmCoinsCost(startDate: string | null, endDate: string | null): number {
  if (!startDate || !endDate) return 0;

  const start = new Date(startDate);
  const end = new Date(endDate);

  // Calculate the duration in days, rounding up to ensure full days are counted
  const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));

  return duration; // Each day costs 1 KTM coin
}
