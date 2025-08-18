import { NextApiRequest, NextApiResponse } from 'next';
import { Client } from 'pg';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Security check - only allow in development or with special key
  const { initKey } = req.body;
  const INIT_KEY = process.env.ADMIN_INIT_KEY || 'omega-init-2024';
  
  if (initKey !== INIT_KEY) {
    return res.status(403).json({ error: 'Invalid initialization key' });
  }

  const client = new Client({
    connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URLS,
  });

  try {
    await client.connect();

    // Create admin roles table
    const createAdminRolesTable = `
      CREATE TABLE IF NOT EXISTS admin_roles (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50) UNIQUE NOT NULL,
        permissions JSONB DEFAULT '{}',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create admin users table
    const createAdminUsersTable = `
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        role_id INTEGER REFERENCES admin_roles(id) ON DELETE SET NULL,
        is_super_admin BOOLEAN DEFAULT FALSE,
        status VARCHAR(20) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create audit logs table
    const createAuditLogsTable = `
      CREATE TABLE IF NOT EXISTS audit_logs (
        id SERIAL PRIMARY KEY,
        admin_user_id INTEGER REFERENCES admin_users(id) ON DELETE SET NULL,
        action VARCHAR(100) NOT NULL,
        entity_type VARCHAR(50) NOT NULL,
        entity_id INTEGER,
        old_values JSONB,
        new_values JSONB,
        ip_address INET,
        user_agent TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create system settings table
    const createSystemSettingsTable = `
      CREATE TABLE IF NOT EXISTS system_settings (
        id SERIAL PRIMARY KEY,
        key VARCHAR(100) UNIQUE NOT NULL,
        value TEXT,
        type VARCHAR(20) DEFAULT 'string',
        category VARCHAR(50) DEFAULT 'general',
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create content moderation table
    const createContentModerationTable = `
      CREATE TABLE IF NOT EXISTS content_moderation (
        id SERIAL PRIMARY KEY,
        content_type VARCHAR(50) NOT NULL,
        content_id INTEGER NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        moderator_id INTEGER REFERENCES admin_users(id) ON DELETE SET NULL,
        reason TEXT,
        moderated_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create pages table for dynamic page management
    const createPagesTable = `
      CREATE TABLE IF NOT EXISTS pages (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        content TEXT,
        meta_title VARCHAR(255),
        meta_description TEXT,
        meta_keywords TEXT,
        status VARCHAR(20) DEFAULT 'draft',
        author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        featured_image TEXT,
        template VARCHAR(50) DEFAULT 'default',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create user bans table
    const createUserBansTable = `
      CREATE TABLE IF NOT EXISTS user_bans (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        banned_by INTEGER REFERENCES admin_users(id) ON DELETE SET NULL,
        reason TEXT NOT NULL,
        banned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        expires_at TIMESTAMP,
        is_active BOOLEAN DEFAULT TRUE
      );
    `;

    // Add new columns to existing users table if they don't exist
    const addUserColumns = `
      DO $$
      BEGIN
        -- Add status column if it doesn't exist
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='status') THEN
          ALTER TABLE users ADD COLUMN status VARCHAR(20) DEFAULT 'active';
        END IF;
        
        -- Add last_login column if it doesn't exist
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='last_login') THEN
          ALTER TABLE users ADD COLUMN last_login TIMESTAMP;
        END IF;
        
        -- Add login_attempts column if it doesn't exist
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='login_attempts') THEN
          ALTER TABLE users ADD COLUMN login_attempts INTEGER DEFAULT 0;
        END IF;
        
        -- Add locked_until column if it doesn't exist
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='locked_until') THEN
          ALTER TABLE users ADD COLUMN locked_until TIMESTAMP;
        END IF;
      END $$;
    `;

    // Execute all table creation queries
    await client.query(createAdminRolesTable);
    await client.query(createAdminUsersTable);
    await client.query(createAuditLogsTable);
    await client.query(createSystemSettingsTable);
    await client.query(createContentModerationTable);
    await client.query(createPagesTable);
    await client.query(createUserBansTable);
    await client.query(addUserColumns);

    // Insert default admin roles
    const insertDefaultRoles = `
      INSERT INTO admin_roles (name, permissions) VALUES
        ('Super Admin', '{"users": {"read": true, "create": true, "update": true, "delete": true}, "content": {"read": true, "create": true, "update": true, "delete": true, "moderate": true}, "system": {"read": true, "update": true}, "logs": {"read": true}}'),
        ('Admin', '{"users": {"read": true, "create": true, "update": true}, "content": {"read": true, "create": true, "update": true, "moderate": true}, "system": {"read": true}}'),
        ('Moderator', '{"content": {"read": true, "moderate": true}, "users": {"read": true}}')
      ON CONFLICT (name) DO NOTHING;
    `;

    await client.query(insertDefaultRoles);

    // Insert default system settings
    const insertDefaultSettings = `
      INSERT INTO system_settings (key, value, type, category, description) VALUES
        ('site_name', 'Omega Real Estate', 'string', 'general', 'Site name'),
        ('site_description', 'Premium real estate platform', 'string', 'general', 'Site description'),
        ('maintenance_mode', 'false', 'boolean', 'system', 'Enable maintenance mode'),
        ('user_registration', 'true', 'boolean', 'users', 'Allow user registration'),
        ('email_verification_required', 'true', 'boolean', 'users', 'Require email verification'),
        ('max_login_attempts', '5', 'number', 'security', 'Maximum login attempts before lockout'),
        ('lockout_duration', '15', 'number', 'security', 'Lockout duration in minutes')
      ON CONFLICT (key) DO NOTHING;
    `;

    await client.query(insertDefaultSettings);

    res.status(200).json({ 
      message: 'Super admin system initialized successfully',
      instructions: {
        loginUrl: '/sa-omega-secure-2024-admin',
        superAdminKey: process.env.SUPER_ADMIN_KEY || 'omega-super-admin-2024-secure',
        note: 'Use this URL to access the super admin login page. Keep the super admin key secure.'
      },
      tables: [
        'admin_roles',
        'admin_users', 
        'audit_logs',
        'system_settings',
        'content_moderation',
        'pages',
        'user_bans'
      ]
    });
  } catch (error) {
    console.error('Error initializing super admin system:', error);
    res.status(500).json({ error: 'Failed to initialize super admin system' });
  } finally {
    await client.end();
  }
}
