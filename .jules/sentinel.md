## 2024-05-22 - Missing Input Validation for AI Prompts
**Vulnerability:** User input and external URLs were being interpolated directly into LLM prompts without sanitization or validation.
**Learning:** Even when using advanced AI SDKs, basic input hygiene (trimming, removing control characters) and strict validation (URL structure) are necessary to prevent prompt injection or malformed data processing.
**Prevention:** Always implement a dedicated security layer (e.g., `services/security.ts`) to validate and sanitize all inputs before they reach the AI service or external APIs.
