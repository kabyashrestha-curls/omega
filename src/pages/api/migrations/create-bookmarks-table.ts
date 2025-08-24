import { query } from '@/lib/db';

async function createBookmarksTable() {
    try {
        // Drop existing indexes if they exist
        await query(`
            DROP INDEX IF EXISTS idx_user_bookmarks_user_id;
            DROP INDEX IF EXISTS idx_user_bookmarks_property_id;
            DROP INDEX IF EXISTS idx_user_bookmarks_created_at;
        `);

        // Drop existing table if it exists
        await query(`DROP TABLE IF EXISTS user_bookmarks;`);

        // Create the table
        await query(`
            CREATE TABLE user_bookmarks (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(user_id, property_id)
            );
        `);

        // Create indexes
        await query(`
            CREATE INDEX idx_user_bookmarks_user_id ON user_bookmarks(user_id);
            CREATE INDEX idx_user_bookmarks_property_id ON user_bookmarks(property_id);
            CREATE INDEX idx_user_bookmarks_created_at ON user_bookmarks(created_at);
        `);

        console.log('Bookmarks table created successfully');
    } catch (error) {
        console.error('Error creating bookmarks table:', error);
        throw error;
    }
}

// Export a handler to run via API route
export default async function handler(req: any, res: any) {
    try {
        await createBookmarksTable();
        res.status(200).json({ message: 'Bookmarks table created successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create bookmarks table' });
    }
}

// Execute immediately if this file is run directly
if (require.main === module) {
    createBookmarksTable()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error(error);
            process.exit(1);
        });
}
