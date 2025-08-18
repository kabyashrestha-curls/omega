import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest } from '../../../middleware/adminAuth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        // The admin user is already attached to the request by the middleware
        res.status(200).json({ adminUser: req.user });
    } catch (error) {
        console.error('Error fetching admin profile:', error);
        res.status(500).json({ error: 'Failed to fetch admin profile' });
    }
}

export default withAdminAuth(handler);
