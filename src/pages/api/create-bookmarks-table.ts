import { query } from '@/lib/db';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        // Create user_bookmarks table
        const createTableSQL = `
            CREATE TABLE IF NOT EXISTS user_bookmarks (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(user_id, property_id)
            );
        `;

        await query(createTableSQL);

        // Create indexes
        await query('CREATE INDEX IF NOT EXISTS idx_user_bookmarks_user_id ON user_bookmarks(user_id);');
        await query('CREATE INDEX IF NOT EXISTS idx_user_bookmarks_property_id ON user_bookmarks(property_id);');
        await query('CREATE INDEX IF NOT EXISTS idx_user_bookmarks_created_at ON user_bookmarks(created_at);');

        res.status(200).json({
            message: 'User bookmarks table created successfully',
            success: true
        });
    } catch (error: unknown) {
        console.error('Error creating bookmarks table:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        res.status(500).json({
            message: 'Error creating bookmarks table',
            error: errorMessage,
            success: false
        });
    }
}