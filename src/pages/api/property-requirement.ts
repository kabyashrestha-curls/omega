import type { NextApiRequest, NextApiResponse } from 'next';
import { notifyAdmin } from '@/components/NotifyAdmin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { type, data } = req.body;
    if (!type || !data) {
        return res.status(400).json({ error: 'Missing type or data' });
    }

    const typeLower = String(type).toLowerCase();
    const subject = `New Property Requirement: ${type}`;
    let text = '';

    if (typeLower === 'residential') {
        text = `Residential Requirement:\n${JSON.stringify(data, null, 2)}`;
    } else if (typeLower === 'commercial') {
        text = `Commercial Requirement:\n${JSON.stringify(data, null, 2)}`;
    } else if (typeLower === 'land') {
        text = `Land Requirement:\n${JSON.stringify(data, null, 2)}`;
    } else {
        text = `Unknown Requirement:\n${JSON.stringify(data, null, 2)}`;
    }

    try {
        await notifyAdmin(subject, text);
        return res.status(200).json({ success: true });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to send email' });
    }
}
