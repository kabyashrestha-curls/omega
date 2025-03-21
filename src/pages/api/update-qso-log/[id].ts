import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/dbs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    const { id } = req.query;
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
      my_callsign,
    } = req.body;

    // Debug log: Check incoming request data
    console.log('Request received:', {
      id,
      date,
      time,
      band,
      mode,
      operator_callsign,
      dxcc_entity,
      signal_report_sent,
      signal_report_received,
      notes,
      my_callsign,
    });

    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      console.log('No token provided');
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    console.log('Decoded token:', decoded);

    // Validate the date and time format
    const parsedDate = new Date(date);
    const parsedTime = new Date(`${date}T${time}Z`);

    if (isNaN(parsedDate.getTime()) || isNaN(parsedTime.getTime())) {
      console.log('Invalid date or time format:', { date, time });
      return res.status(400).json({ error: 'Invalid date or time format' });
    }

    // Convert to UTC in 'YYYY-MM-DD' format for date
    const utcDate = parsedDate.toISOString().split('T')[0];
    const formattedTime = parsedTime.toISOString().split('T')[1].split('.')[0]; // HH:MM:SS

    console.log('Converted UTC date and time:', { utcDate, formattedTime });

    // Update the QSO log in the database
    const updateResult = await query(
      `UPDATE qso_logs SET 
        date = $1, 
        time = $2,
        band = $3,
        mode = $4,
        operator_callsign = $5,
        dxcc_entity = $6,
        signal_report_sent = $7,
        signal_report_received = $8,
        notes = $9,
        my_callsign = $10
      WHERE id = $11 AND user_id = $12 RETURNING *`,
      [
        utcDate, // 'YYYY-MM-DD' format
        formattedTime, // 'HH:MM:SS' UTC format
        band,
        mode,
        operator_callsign,
        dxcc_entity,
        signal_report_sent,
        signal_report_received,
        notes,
        my_callsign,
        id,
        userId,
      ]
    );

    if (updateResult.rows.length > 0) {
      console.log('QSO log updated successfully:', updateResult.rows[0]);
      res.status(200).json({ message: 'QSO Log updated successfully', qsoLog: updateResult.rows[0] });
    } else {
      console.log('QSO log not found or not authorized for update');
      res.status(404).json({ error: 'QSO Log not found or not authorized' });
    }
  } catch (error) {
    console.error('Error updating QSO Log:', error);
    res.status(500).json({ error: 'Error updating QSO Log' });
  }
}
