// pages/api/add-to-cart.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }
  const { userId, productId, quantity } = req.body;
  if (!userId || !productId || !quantity) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  try {
    // Insert or update cart item
    await query(
      `INSERT INTO cart (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET quantity = cart.quantity + $3`,
      [userId, productId, quantity]
    );
    return res.status(200).json({ message: 'Added to cart' });
  } catch (error) {
    return res.status(500).json({ message: 'Database error', error });
  }
}
