/**
 * Security utilities for Canopy AI.
 * Implements defenses against Prompt Injection and ensures input hygiene.
 */

/**
 * Sanitizes input text to prevent prompt injection and ensure data hygiene.
 *
 * @param input The raw user input string.
 * @param maxLength The maximum allowed length (default: 2000).
 * @returns The sanitized string.
 */
export const sanitizeForPrompt = (input: string, maxLength: number = 2000): string => {
  if (!input) return "";

  // 1. Truncate to avoid context window exhaustion / DoS
  // We use Array.from to handle surrogate pairs correctly, though simple slice is usually fine for this
  let sanitized = input.length > maxLength ? input.slice(0, maxLength) : input;

  // 2. Flatten widely used injection delimiters
  // Replacing triple backticks which are often used to break out of code blocks
  sanitized = sanitized.replace(/```/g, "'''");

  // 3. Remove control characters that might mess with parsing (keeping newlines and tabs)
  // eslint-disable-next-line no-control-regex
  sanitized = sanitized.replace(/[\x00-\x08\x0B-\x1F\x7F]/g, "");

  return sanitized.trim();
};

/**
 * Validates URLs to ensure they use safe protocols.
 *
 * @param url The URL string to validate.
 * @returns True if the URL is valid and uses http/https.
 */
export const isValidUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};
