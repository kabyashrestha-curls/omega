// Utility function to create URL-friendly slugs
export function createUserSlug(name: string, id: number): string {
    // Convert name to lowercase, replace spaces with hyphens, remove special characters
    const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
        .replace(/\s+/g, '-') // Replace spaces with hyphens
        .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
        .trim()
        .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens

    // Add ID at the end to ensure uniqueness
    return `${slug}-${id}`;
}

// Extract ID from slug
export function extractIdFromSlug(slug: string): number | null {
    const match = slug.match(/-(\d+)$/);
    return match ? parseInt(match[1], 10) : null;
}

// Extract name from slug
export function extractNameFromSlug(slug: string): string {
    const parts = slug.split('-');
    parts.pop(); // Remove the ID part
    return parts.join(' ').replace(/\b\w/g, l => l.toUpperCase());
}
