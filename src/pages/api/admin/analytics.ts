import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest } from '../../../middleware/adminAuth';
import { query } from '../../../lib/dbs';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        // Get user statistics
        const userStatsResult = await query(`
      SELECT 
        COUNT(*) as total_users,
        COUNT(*) FILTER (WHERE status = 'active') as active_users,
        COUNT(*) FILTER (WHERE status = 'banned') as banned_users,
        COUNT(*) FILTER (WHERE verified = true) as verified_users,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as new_users_30d,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as new_users_7d
      FROM users
      WHERE status != 'deleted'
    `);

        // Get property statistics
        const propertyStatsResult = await query(`
      SELECT 
        COUNT(*) as total_properties,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as new_properties_30d,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as new_properties_7d
      FROM properties
    `);

        // Get admin activity statistics
        const activityStatsResult = await query(`
      SELECT 
        COUNT(*) as total_admin_actions,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '24 hours') as actions_24h,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as actions_7d
      FROM audit_logs
    `);

        // Get recent user registrations (daily for last 30 days)
        const registrationTrendsResult = await query(`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as registrations
      FROM users
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
        AND status != 'deleted'
      GROUP BY DATE(created_at)
      ORDER BY date DESC
    `);

        // Get top content creators
        const topCreatorsResult = await query(`
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(p.id) as property_count
      FROM users u
      LEFT JOIN properties p ON u.id = p.user_id
      WHERE u.status = 'active'
      GROUP BY u.id, u.name, u.email
      HAVING COUNT(p.id) > 0
      ORDER BY property_count DESC
      LIMIT 10
    `);

        // Get recent admin actions
        const recentActionsResult = await query(`
      SELECT 
        al.action,
        al.entity_type,
        al.entity_id,
        al.created_at,
        u.name as admin_name
      FROM audit_logs al
      JOIN admin_users au ON al.admin_user_id = au.id
      JOIN users u ON au.user_id = u.id
      ORDER BY al.created_at DESC
      LIMIT 20
    `);

        // Get system health metrics
        const systemHealthResult = await query(`
      SELECT 
        COUNT(*) FILTER (WHERE is_active = true) as active_bans,
        COUNT(*) as total_bans
      FROM user_bans
    `);

        // Calculate growth rates
        const userStats = userStatsResult.rows[0];
        const propertyStats = propertyStatsResult.rows[0];
        const activityStats = activityStatsResult.rows[0];
        const systemHealth = systemHealthResult.rows[0];

        const analytics = {
            overview: {
                totalUsers: parseInt(userStats.total_users),
                activeUsers: parseInt(userStats.active_users),
                bannedUsers: parseInt(userStats.banned_users),
                verifiedUsers: parseInt(userStats.verified_users),
                totalProperties: parseInt(propertyStats.total_properties),
                totalAdminActions: parseInt(activityStats.total_admin_actions),
                activeBans: parseInt(systemHealth.active_bans)
            },
            growth: {
                newUsers30d: parseInt(userStats.new_users_30d),
                newUsers7d: parseInt(userStats.new_users_7d),
                newProperties30d: parseInt(propertyStats.new_properties_30d),
                newProperties7d: parseInt(propertyStats.new_properties_7d),
                adminActions24h: parseInt(activityStats.actions_24h),
                adminActions7d: parseInt(activityStats.actions_7d)
            },
            trends: {
                registrations: registrationTrendsResult.rows
            },
            topCreators: topCreatorsResult.rows,
            recentActions: recentActionsResult.rows,
            systemHealth: {
                userVerificationRate: userStats.total_users > 0 ?
                    ((parseInt(userStats.verified_users) / parseInt(userStats.total_users)) * 100).toFixed(2) : '0',
                banRate: userStats.total_users > 0 ?
                    ((parseInt(userStats.banned_users) / parseInt(userStats.total_users)) * 100).toFixed(2) : '0'
            }
        };

        res.status(200).json({ analytics });
    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
}

export default withAdminAuth(handler, ['system.read']);
