## 2024-05-23 - Prompt Injection in LLM Services
**Vulnerability:** User input was directly concatenated into LLM prompts in `services/geminiService.ts`.
**Learning:** Even internal-facing apps can be vulnerable to prompt injection if they process untrusted data (e.g. from URLs or user settings).
**Prevention:** Use `sanitizeForPrompt` to strip control characters and limit length. Always validate structured inputs like URLs before use.
