const { Pool } = require('pg');

const pool = new Pool({
    connectionString: "postgres://postgres:BarunValley%2F25@ktmguide-postgres:5432/omega"
});

async function createBookmarksTable() {
    const client = await pool.connect();
    try {
        // Drop existing indexes if they exist
        await client.query(`
            DROP INDEX IF EXISTS idx_user_bookmarks_user_id;
            DROP INDEX IF EXISTS idx_user_bookmarks_property_id;
            DROP INDEX IF EXISTS idx_user_bookmarks_created_at;
        `);

        // Drop existing table if it exists
        await client.query(`DROP TABLE IF EXISTS user_bookmarks;`);

        // Create the table
        await client.query(`
            CREATE TABLE user_bookmarks (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(user_id, property_id)
            );
        `);

        // Create indexes
        await client.query(`
            CREATE INDEX idx_user_bookmarks_user_id ON user_bookmarks(user_id);
            CREATE INDEX idx_user_bookmarks_property_id ON user_bookmarks(property_id);
            CREATE INDEX idx_user_bookmarks_created_at ON user_bookmarks(created_at);
        `);

        console.log('Bookmarks table created successfully');
    } catch (error) {
        console.error('Error creating bookmarks table:', error);
        throw error;
    } finally {
        client.release();
    }
}

createBookmarksTable()
    .then(() => {
        console.log('Migration completed successfully');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Migration failed:', error);
        process.exit(1);
    });
