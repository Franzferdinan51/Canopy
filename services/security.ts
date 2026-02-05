/**
 * Security utilities for Canopy application.
 * Focused on input validation and sanitization for AI interactions.
 */

/**
 * Sanitizes input text to be used in AI prompts.
 * Removes potential control characters that could interfere with processing,
 * while preserving the semantic content.
 *
 * @param input The user input string.
 * @returns Sanitized string.
 */
export const sanitizeForPrompt = (input: string): string => {
  if (!input) return "";
  // Trim whitespace
  let sanitized = input.trim();
  // Remove null bytes
  sanitized = sanitized.replace(/\0/g, "");
  return sanitized;
};

/**
 * Validates if a string is a valid HTTP/HTTPS URL.
 *
 * @param url The string to check.
 * @returns True if valid, false otherwise.
 */
export const isValidUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (e) {
    return false;
  }
};

/**
 * Basic validation for API keys.
 * Checks if the key is a non-empty string.
 *
 * @param key The API key to check.
 * @returns True if valid format (not empty).
 */
export const isValidApiKey = (key: string): boolean => {
  return typeof key === 'string' && key.trim().length > 0;
};
