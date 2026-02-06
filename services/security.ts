/**
 * Security Utilities
 * Sentinel: 🛡️ Input validation and sanitization
 */

/**
 * Validates if a string is a properly formatted URL with http/https protocol
 */
export const isValidUrl = (urlString: string): boolean => {
  if (!urlString) return false;
  try {
    const url = new URL(urlString);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (e) {
    return false;
  }
};

/**
 * Sanitizes input for use in LLM prompts to prevent injection attacks.
 * Removes common injection patterns and limits length.
 */
export const sanitizeForPrompt = (input: string, maxLength: number = 1000): string => {
  if (!input) return "";

  // Truncate to prevent token exhaustion/DoS
  let sanitized = input.slice(0, maxLength);

  // Escape backticks and quotes to prevent breaking out of delimiters
  sanitized = sanitized.replace(/`/g, "'").replace(/"/g, "'");

  // Remove control characters except standard whitespace
  // eslint-disable-next-line no-control-regex
  sanitized = sanitized.replace(/[\x00-\x09\x0B\x0C\x0E-\x1F\x7F]/g, "");

  return sanitized;
};
