import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest, createAuditLog } from '../../../../../middleware/adminAuth';
import { query } from '../../../../../lib/dbs';
import { notifyAdmin } from '@/components/NotifyAdmin';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        return getPropertiesForAdmin(req, res);
    } else if (req.method === 'DELETE') {
        return deleteProperty(req, res);
    }

    return res.status(405).json({ error: 'Method not allowed' });
}

async function getPropertiesForAdmin(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const {
            page = 1,
            limit = 20,
            search = '',
            category = '',
            status = '',
            sortBy = 'created_at',
            sortOrder = 'DESC'
        } = req.query;

        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE 1=1';
        const queryParams: any[] = [];
        let paramCount = 0;

        if (search) {
            paramCount++;
            whereClause += ` AND (p.title ILIKE $${paramCount} OR p.description ILIKE $${paramCount})`;
            queryParams.push(`%${search}%`);
        }

        if (category) {
            paramCount++;
            whereClause += ` AND p.category = $${paramCount}`;
            queryParams.push(category);
        }

        if (status) {
            paramCount++;
            whereClause += ` AND p.status = $${paramCount}`;
            queryParams.push(status);
        }

        // Get total count
        const countResult = await query(`
      SELECT COUNT(*) as total 
      FROM properties p
      JOIN users u ON p.user_id = u.id
      ${whereClause}
    `, queryParams);

        // Get properties with user details
        paramCount++;
        const offsetParam = paramCount;
        paramCount++;
        const limitParam = paramCount;

        const propertiesResult = await query(`
      SELECT 
        p.*,
        u.name as user_name,
        u.email as user_email,
        u.phone as user_phone
      FROM properties p
      JOIN users u ON p.user_id = u.id
      ${whereClause}
      ORDER BY p.${sortBy} ${sortOrder}
      LIMIT $${limitParam} OFFSET $${offsetParam}
    `, [...queryParams, Number(limit), offset]);

        const totalProperties = parseInt(countResult.rows[0].total);
        const totalPages = Math.ceil(totalProperties / Number(limit));

        res.status(200).json({
            properties: propertiesResult.rows,
            pagination: {
                currentPage: Number(page),
                totalPages,
                totalProperties,
                hasNext: Number(page) < totalPages,
                hasPrev: Number(page) > 1
            }
        });
    } catch (error) {
        console.error('Error fetching properties:', error);
        res.status(500).json({ error: 'Failed to fetch properties' });
    }
}

async function deleteProperty(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const { propertyId } = req.query;

        if (!propertyId) {
            return res.status(400).json({ error: 'Property ID is required' });
        }

        // Get property data for audit log
        const propertyResult = await query('SELECT * FROM properties WHERE id = $1', [propertyId]);
        const property = propertyResult.rows[0];

        if (!property) {
            return res.status(404).json({ error: 'Property not found' });
        }

        // Delete property
        await query('DELETE FROM properties WHERE id = $1', [propertyId]);

        // Create audit log
        await createAuditLog(
            req.user.id,
            'DELETE_PROPERTY',
            'properties',
            Number(propertyId),
            property,
            null
        );// ✅ Notify admin
        await notifyAdmin
        (
         '🗑️ Property Deleted',
        `
        Hello Admin,

        A property has been deleted from the system. Here are the details:

        ----------------------------------------
        Property ID: ${property.id}
        Title: ${property.title}
        Category: ${property.category || 'N/A'}
        Transaction Type: ${property.transaction_type || 'N/A'}
        Property Type: ${property.property_type || 'N/A'}
        Price: ${property.price || 'N/A'}
        Location: ${property.location || 'N/A'}
        Area: ${property.area || 'N/A'}
        Deleted By Admin User ID: ${req.user.id}
        Deleted At: ${new Date().toLocaleString()}
        ----------------------------------------

        This action is logged in the system audit.

        Best regards,
        Your Property Management System
        `
        );

res.status(200).json({ message: 'Property deleted successfully' });} catch (error) {
        console.error('Error deleting property:', error);
        res.status(500).json({ error: 'Failed to delete property' });
    }
}

export default withAdminAuth(handler, ['content.read', 'content.delete']);
