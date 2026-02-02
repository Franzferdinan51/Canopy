# Sentinel's Journal

## 2026-02-02 - Prompt Injection Defense
**Vulnerability:** User inputs (chat messages and URLs) were directly interpolated into LLM prompts without sanitization.
**Learning:** Even internal tools using LLMs need input hygiene to prevent Prompt Injection, where a user could manipulate the model's instructions or context.
**Prevention:** Implemented `sanitizeForPrompt` to flatten delimiters (` ``` `) and truncate input, ensuring user data is treated as data, not instructions.
