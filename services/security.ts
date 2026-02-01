/**
 * Security utilities for the application.
 */

/**
 * Sanitizes user input to be safely used in LLM prompts.
 * Prevents Indirect Prompt Injection by removing delimiters and limiting length.
 *
 * @param input The user input string.
 * @returns The sanitized string.
 */
export const sanitizeForPrompt = (input: string | undefined | null): string => {
  if (!input) return "";

  // Convert to string just in case
  let clean = String(input);

  // 1. Replace potential delimiter sequences that could confuse the LLM
  // Replace triple backticks (often used for code blocks/JSON output)
  clean = clean.replace(/```/g, "'''");

  // Replace triple dashes (often used for YAML frontmatter or section breaks)
  clean = clean.replace(/---/g, " - ");

  // 2. Limit length to prevent Context Window Stuffing / DoS
  const MAX_LENGTH = 5000;
  if (clean.length > MAX_LENGTH) {
    clean = clean.substring(0, MAX_LENGTH) + "...[TRUNCATED]";
  }

  return clean;
};
