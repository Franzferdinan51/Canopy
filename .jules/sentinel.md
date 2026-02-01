## 2024-05-22 - Indirect Prompt Injection
**Vulnerability:** User inputs (username, strain details, URLs) were interpolated directly into LLM prompts without sanitization.
**Learning:** Even internal settings like "Username" can be vectors for prompt injection if the AI uses them in the system prompt.
**Prevention:** Always sanitize inputs destined for LLM prompts by stripping delimiters (```, ---) and limiting length.
