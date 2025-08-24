-- Create users table if not exists (assuming you already have this)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create properties table if not exists (assuming you already have this)
CREATE TABLE IF NOT EXISTS properties (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(15,2),
    location VARCHAR(255),
    area DECIMAL(10,2),
    property_type VARCHAR(50),
    transaction_type VARCHAR(50),
    slug VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create bookmarks table
CREATE TABLE IF NOT EXISTS user_bookmarks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, property_id) -- Prevent duplicate bookmarks
);

-- Create indexes for better search performance
CREATE INDEX idx_user_bookmarks_user_id ON user_bookmarks(user_id);
CREATE INDEX idx_user_bookmarks_property_id ON user_bookmarks(property_id);
CREATE INDEX idx_user_bookmarks_created_at ON user_bookmarks(created_at);

-- Sample queries for bookmark management

-- Add a bookmark
INSERT INTO user_bookmarks (user_id, property_id) 
VALUES (:user_id, :property_id);

-- Remove a bookmark
DELETE FROM user_bookmarks 
WHERE user_id = :user_id AND property_id = :property_id;

-- Get all bookmarks for a user with property details
SELECT 
    p.id as property_id,
    p.title,
    p.description,
    p.price,
    p.location,
    p.area,
    p.property_type,
    p.transaction_type,
    p.slug,
    ub.created_at as bookmarked_at
FROM user_bookmarks ub
JOIN properties p ON p.id = ub.property_id
WHERE ub.user_id = :user_id
ORDER BY ub.created_at DESC;

-- Search bookmarked properties with multiple criteria
SELECT 
    p.id as property_id,
    p.title,
    p.description,
    p.price,
    p.location,
    p.area,
    p.property_type,
    p.transaction_type,
    p.slug,
    ub.created_at as bookmarked_at
FROM user_bookmarks ub
JOIN properties p ON p.id = ub.property_id
WHERE ub.user_id = :user_id
AND (
    p.title ILIKE :search_term
    OR p.description ILIKE :search_term
    OR p.location ILIKE :search_term
    OR p.property_type ILIKE :search_term
    OR p.transaction_type ILIKE :search_term
)
AND (p.price BETWEEN :min_price AND :max_price)
AND (p.area BETWEEN :min_area AND :max_area)
AND (p.property_type = :property_type OR :property_type IS NULL)
AND (p.transaction_type = :transaction_type OR :transaction_type IS NULL)
ORDER BY 
    CASE 
        WHEN :sort_by = 'price_asc' THEN p.price 
        WHEN :sort_by = 'price_desc' THEN p.price 
        WHEN :sort_by = 'date_asc' THEN ub.created_at
        ELSE ub.created_at
    END DESC;

-- Get bookmark count for a user
SELECT COUNT(*) 
FROM user_bookmarks 
WHERE user_id = :user_id;

-- Check if a property is bookmarked by a user
SELECT EXISTS (
    SELECT 1 
    FROM user_bookmarks 
    WHERE user_id = :user_id 
    AND property_id = :property_id
);
