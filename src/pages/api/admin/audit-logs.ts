import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest } from '../../../middleware/adminAuth';
import { query } from '../../../lib/dbs';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const {
            page = 1,
            limit = 50,
            action = '',
            entityType = '',
            adminId = '',
            startDate = '',
            endDate = '',
            sortBy = 'created_at',
            sortOrder = 'DESC'
        } = req.query;

        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE 1=1';
        const queryParams: any[] = [];
        let paramCount = 0;

        if (action) {
            paramCount++;
            whereClause += ` AND al.action ILIKE $${paramCount}`;
            queryParams.push(`%${action}%`);
        }

        if (entityType) {
            paramCount++;
            whereClause += ` AND al.entity_type = $${paramCount}`;
            queryParams.push(entityType);
        }

        if (adminId) {
            paramCount++;
            whereClause += ` AND au.user_id = $${paramCount}`;
            queryParams.push(adminId);
        }

        if (startDate) {
            paramCount++;
            whereClause += ` AND al.created_at >= $${paramCount}`;
            queryParams.push(startDate);
        }

        if (endDate) {
            paramCount++;
            whereClause += ` AND al.created_at <= $${paramCount}`;
            queryParams.push(endDate);
        }

        // Get total count
        const countResult = await query(`
      SELECT COUNT(*) as total 
      FROM audit_logs al
      LEFT JOIN admin_users au ON al.admin_user_id = au.id
      LEFT JOIN users u ON au.user_id = u.id
      ${whereClause}
    `, queryParams);

        // Get audit logs with admin user details
        paramCount++;
        const offsetParam = paramCount;
        paramCount++;
        const limitParam = paramCount;

        const logsResult = await query(`
      SELECT 
        al.id,
        al.action,
        al.entity_type,
        al.entity_id,
        al.old_values,
        al.new_values,
        al.ip_address,
        al.user_agent,
        al.created_at,
        u.name as admin_name,
        u.email as admin_email
      FROM audit_logs al
      LEFT JOIN admin_users au ON al.admin_user_id = au.id
      LEFT JOIN users u ON au.user_id = u.id
      ${whereClause}
      ORDER BY al.${sortBy} ${sortOrder}
      LIMIT $${limitParam} OFFSET $${offsetParam}
    `, [...queryParams, Number(limit), offset]);

        const totalLogs = parseInt(countResult.rows[0].total);
        const totalPages = Math.ceil(totalLogs / Number(limit));

        // Get summary statistics
        const summaryResult = await query(`
      SELECT 
        al.action,
        COUNT(*) as count
      FROM audit_logs al
      LEFT JOIN admin_users au ON al.admin_user_id = au.id
      ${whereClause.replace(/al\.(created_at)/g, 'al.created_at')}
      GROUP BY al.action
      ORDER BY count DESC
      LIMIT 10
    `, queryParams.slice(0, -2)); // Remove limit and offset params

        res.status(200).json({
            logs: logsResult.rows,
            summary: summaryResult.rows,
            pagination: {
                currentPage: Number(page),
                totalPages,
                totalLogs,
                hasNext: Number(page) < totalPages,
                hasPrev: Number(page) > 1
            }
        });
    } catch (error) {
        console.error('Error fetching audit logs:', error);
        res.status(500).json({ error: 'Failed to fetch audit logs' });
    }
}

export default withAdminAuth(handler, ['logs.read']);
