## 2026-02-06 - Prompt Injection in Inventory Features
**Vulnerability:** User input from URLs and Settings was directly interpolated into LLM prompts without sanitization. This allowed potential Prompt Injection attacks where a malicious user (or malicious URL) could override system instructions.
**Learning:** Even in client-side applications, data flowing into LLMs must be treated as untrusted. "Research Assistant" features that read external content are particularly risky vectors.
**Prevention:**
1. Created `services/security.ts` with `sanitizeForPrompt`.
2. Escaped quotes and removed control characters from inputs.
3. Added strict URL validation (`isValidUrl`) before processing external links.
