import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/dbs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    // Parse request body
    const {
      date,
      time,
      band,
      mode,
      operator_callsign,
      dxcc_entity,
      signal_report_sent,
      signal_report_received,
      notes,
      my_callsign,  // Add my_callsign here
    } = req.body;

    // Validate required fields
    if (
      !date ||
      !time ||
      !band ||
      !mode ||
      !operator_callsign ||
      !dxcc_entity ||
      !signal_report_sent ||
      !signal_report_received ||
      !my_callsign  // Validate the my_callsign field
    ) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    // JWT verification
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid token.' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    // Insert QSO log into the database, now including my_callsign
    const result = await query(
      `INSERT INTO qso_logs 
      (date, time, band, mode, operator_callsign, dxcc_entity, signal_report_sent, signal_report_received, notes, my_callsign, user_id) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [
        date,
        time,
        band,
        mode,
        operator_callsign,
        dxcc_entity,
        signal_report_sent,
        signal_report_received,
        notes,
        my_callsign, // Add my_callsign to the query
        userId,
      ]
    );

    res.status(201).json({ success: true, qsoLog: result.rows[0] });
  } catch (error) {
    console.error('Error adding QSO log:', error);
    res.status(500).json({ error: 'Error adding QSO log.' });
  }
}
