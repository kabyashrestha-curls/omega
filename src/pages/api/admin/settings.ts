import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest, createAuditLog } from '../../../middleware/adminAuth';
import { query } from '../../../lib/dbs';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        return getSettings(req, res);
    } else if (req.method === 'PUT') {
        return updateSettings(req, res);
    }

    return res.status(405).json({ error: 'Method not allowed' });
}

async function getSettings(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const { category } = req.query;

        let whereClause = '';
        const queryParams: any[] = [];

        if (category) {
            whereClause = 'WHERE category = $1';
            queryParams.push(category);
        }

        const result = await query(`
      SELECT key, value, type, category, description
      FROM system_settings 
      ${whereClause}
      ORDER BY category, key
    `, queryParams);

        // Group settings by category
        const settingsByCategory = result.rows.reduce((acc, setting) => {
            if (!acc[setting.category]) {
                acc[setting.category] = {};
            }
            acc[setting.category][setting.key] = {
                value: setting.value,
                type: setting.type,
                description: setting.description
            };
            return acc;
        }, {});

        res.status(200).json({ settings: settingsByCategory });
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
}

async function updateSettings(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const { settings } = req.body;

        if (!settings || typeof settings !== 'object') {
            return res.status(400).json({ error: 'Settings object is required' });
        }

        // Get current settings for audit log
        const currentSettingsResult = await query('SELECT * FROM system_settings');
        const currentSettings = currentSettingsResult.rows.reduce((acc, setting) => {
            acc[setting.key] = setting.value;
            return acc;
        }, {});

        // Update settings
        for (const [key, value] of Object.entries(settings)) {
            await query(`
        UPDATE system_settings 
        SET value = $1, updated_at = CURRENT_TIMESTAMP
        WHERE key = $2
      `, [value, key]);
        }

        // Create audit log
        await createAuditLog(
            req.user.id,
            'UPDATE_SETTINGS',
            'system_settings',
            null,
            currentSettings,
            settings
        );

        res.status(200).json({ message: 'Settings updated successfully' });
    } catch (error) {
        console.error('Error updating settings:', error);
        res.status(500).json({ error: 'Failed to update settings' });
    }
}

export default withAdminAuth(handler, ['system.read', 'system.update']);
