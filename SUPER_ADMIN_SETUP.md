# Super Admin Dashboard System - Setup Guide

## 🔒 SECURE LOGIN ACCESS

### Super Admin Login URL
**`/sa-omega-secure-2024-admin`**

Full URL: `http://localhost:3000/sa-omega-secure-2024-admin`

⚠️ **IMPORTANT**: This URL is intentionally obscure for security. Do not share it publicly.

### Login Credentials Required
1. **Regular user email and password** (from your existing users table)
2. **Super Admin Key**: `omega-super-admin-2024-secure`

## Overview
This comprehensive Super Admin Dashboard System provides complete administrative control over the Omega Real Estate platform. It includes user management, content moderation, system settings, audit logging, and security features.

## Features
- ✅ **User Management**: View, edit, ban, unban, and delete users
- ✅ **Content Management**: Moderate properties, posts, and other content
- ✅ **System Settings**: Configure platform-wide settings
- ✅ **Security Features**: Role-based access control, audit logging
- ✅ **Analytics Dashboard**: Real-time platform statistics and insights
- ✅ **Audit Logs**: Complete activity tracking and monitoring
- ✅ **Responsive Design**: Mobile-friendly interface
- ✅ **Production Ready**: Security measures, error handling, validation

## Architecture
- **Backend**: Next.js API routes with TypeScript
- **Database**: PostgreSQL with comprehensive schema
- **Authentication**: JWT-based with role-based permissions
- **Frontend**: React components with Tailwind CSS
- **Security**: Input validation, SQL injection protection, audit logging

## Setup Instructions

### 1. Database Setup
First, create the admin system database tables:

```bash
# Call the API endpoint to create tables
curl -X POST http://localhost:3000/api/admin/create-admin-tables
```

Or visit: `http://localhost:3000/api/admin/create-admin-tables` in your browser.

### 2. Create First Super Admin
Create your first super admin user:

```bash
curl -X POST http://localhost:3000/api/admin/create-super-admin \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Super Admin",
    "email": "admin@omegarealhomes.com",
    "password": "SecureAdminPass123!"
  }'
```

### 3. Environment Variables
Ensure these environment variables are set in your `.env.local`:

```env
# Database
DATABASE_URL=your_postgresql_connection_string
POSTGRES_URLS=your_postgresql_connection_string

# JWT Secret
JWT_SECRET=your_jwt_secret_key

# Email Configuration (for notifications)
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email
SMTP_PASSWORD=your_email_password
```

### 4. Access the Dashboard
1. Login at `/login` with your super admin credentials
2. Navigate to `/dashboard/super-admin` to access the dashboard
3. Start managing your platform!

## Database Schema

### Admin Tables Created:
- `admin_roles`: Role definitions with permissions
- `admin_users`: Links users to admin roles
- `audit_logs`: Complete activity logging
- `system_settings`: Platform configuration
- `content_moderation`: Content review system
- `pages`: Dynamic page management
- `user_bans`: User ban management

### Default Roles:
- **Super Admin**: Full system access
- **Admin**: User and content management
- **Moderator**: Content moderation only

## API Endpoints

### Authentication
- `POST /api/admin/create-super-admin` - Create first super admin
- `GET /api/admin/profile` - Get current admin profile

### User Management
- `GET /api/admin/users` - List users with filtering
- `PUT /api/admin/users/[id]` - Update user
- `DELETE /api/admin/users/[id]` - Delete user
- `POST /api/admin/users/[id]/ban` - Ban user
- `DELETE /api/admin/users/[id]/ban` - Unban user

### Analytics & Monitoring
- `GET /api/admin/analytics` - Dashboard analytics
- `GET /api/admin/audit-logs` - Audit log history

### System Management
- `GET /api/admin/settings` - Get system settings
- `PUT /api/admin/settings` - Update settings

## Frontend Components

### Core Components:
- `AdminLayout`: Main dashboard layout with navigation
- `AdminContext`: Authentication and permission management
- `SuperAdminDashboard`: Main dashboard with analytics
- `UserManagement`: Complete user management interface

### Routes:
- `/dashboard/super-admin` - Main dashboard
- `/dashboard/super-admin/users` - User management
- `/dashboard/super-admin/content` - Content management
- `/dashboard/super-admin/settings` - System settings
- `/dashboard/super-admin/logs` - Audit logs

## Security Features

### Authentication & Authorization:
- JWT-based authentication
- Role-based access control (RBAC)
- Permission-level security checks
- Session management

### Data Protection:
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CSRF protection

### Monitoring:
- Complete audit logging
- Failed login attempt tracking
- User activity monitoring
- System health metrics

## Usage Examples

### Managing Users:
1. Navigate to User Management
2. Use search and filters to find users
3. Edit user details, ban/unban users
4. View user activity and statistics

### Content Moderation:
1. Access Content Management section
2. Review flagged content
3. Approve, reject, or delete content
4. Track moderation history

### System Configuration:
1. Go to System Settings
2. Update platform-wide settings
3. Configure security parameters
4. Manage email templates

### Monitoring:
1. View analytics dashboard
2. Check audit logs for activity
3. Monitor system health
4. Review security alerts

## Customization

### Adding New Permissions:
1. Update role permissions in database
2. Add permission checks in components
3. Update middleware validation

### Adding New Admin Features:
1. Create new API endpoints
2. Add navigation items to AdminLayout
3. Create frontend components
4. Update permission system

## Troubleshooting

### Common Issues:
1. **Database Connection**: Verify DATABASE_URL is correct
2. **Permission Denied**: Check user has admin privileges
3. **JWT Errors**: Verify JWT_SECRET is set
4. **Login Issues**: Ensure user exists and is verified

### Debug Mode:
Enable detailed logging by setting `NODE_ENV=development`

## Production Deployment

### Security Checklist:
- ✅ Change default JWT secret
- ✅ Use strong admin passwords  
- ✅ Enable HTTPS
- ✅ Set up proper CORS
- ✅ Configure rate limiting
- ✅ Regular security audits

### Performance Optimization:
- ✅ Database indexing on frequently queried fields
- ✅ Pagination for large datasets
- ✅ Caching for settings and permissions
- ✅ Image optimization
- ✅ CDN configuration

## Support

For issues or questions:
1. Check the audit logs for detailed error information
2. Review database constraints and permissions
3. Verify environment variables are properly set
4. Ensure all required tables exist

This system provides enterprise-level administrative capabilities with security and scalability in mind. All features are production-ready and follow industry best practices.
