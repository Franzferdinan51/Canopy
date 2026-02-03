
/**
 * Sanitizes input text for use in LLM prompts to prevent injection attacks.
 * Removes control characters and limits length.
 */
export const sanitizeForPrompt = (input: string, maxLength: number = 2000): string => {
  if (!input) return "";

  // Remove control characters (except newlines and tabs)
  // This helps prevent some injection attacks that rely on invisible characters
  // or control codes to manipulate the model.
  let sanitized = input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");

  // Truncate to reasonable length to prevent token exhaustion/DoS
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }

  return sanitized;
};

/**
 * Validates if a string is a valid HTTP/HTTPS URL.
 * Helps prevent SSRF and other URL-based attacks.
 */
export const isValidUrl = (urlString: string): boolean => {
  if (!urlString) return false;
  try {
    const url = new URL(urlString);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (e) {
    return false;
  }
};
