import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        // Insert some sample users if they don't exist
        const sampleUsers = [
            {
                name: 'John Smith',
                email: 'john.smith@example.com',
                profession: 'Agent',
                bio: 'Experienced real estate agent with 10+ years in the industry.',
                phone: '1234567890'
            },
            {
                name: 'Sarah Wilson',
                email: 'sarah.wilson@example.com',
                profession: 'Engineer',
                bio: 'Civil engineer specializing in residential construction.',
                phone: '0987654321'
            },
            {
                name: 'Mike Johnson',
                email: 'mike.johnson@example.com',
                profession: 'Electrician',
                bio: 'Licensed electrician providing reliable electrical services.',
                phone: '5555551234'
            }
        ];

        for (const user of sampleUsers) {
            // Check if user already exists
            const existing = await query('SELECT id FROM users WHERE email = $1', [user.email]);

            if (existing.rows.length === 0) {
                await query(
                    `INSERT INTO users (name, email, profession, bio, phone, is_verified) 
           VALUES ($1, $2, $3, $4, $5, true)`,
                    [user.name, user.email, user.profession, user.bio, user.phone]
                );
            }
        }

        res.status(200).json({ message: 'Sample users created successfully' });
    } catch (error) {
        console.error('Error creating sample users:', error);
        res.status(500).json({ error: 'Failed to create sample users' });
    }
}
