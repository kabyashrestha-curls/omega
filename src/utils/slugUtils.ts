// slugUtils.ts

/**
 * Extract numeric ID from slug
 * e.g. "john-doe-123" => 123
 */
export function extractIdFromSlug(slug: string): number | null {
    const match = slug.match(/-(\d+)$/);
    if (match && match[1]) {
      return parseInt(match[1], 10);
    }
    return null;
  }
  
  /**
   * Extract name part from slug
   * e.g. "john-doe-123" => "John Doe"
   */
  export function extractNameFromSlug(slug: string): string | null {
    const match = slug.match(/^(.*)-\d+$/);
    if (match && match[1]) {
      // Replace dashes with spaces and capitalize words
      return match[1]
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    }
    return null;
  }
  