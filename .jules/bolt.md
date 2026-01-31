## 2024-05-23 - Vite Entry Point Configuration
**Learning:** `vite build` may silently fail to bundle JS if the entry point script tag (e.g., `<script type="module" src="/index.tsx"></script>`) is missing from `index.html`, even if the file exists in the project root. It reports "modules transformed" but only processes the HTML.
**Action:** Always verify `index.html` contains the correct entry point script tag when setting up or debugging Vite builds.
