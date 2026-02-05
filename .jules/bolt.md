## 2024-05-22 - [Vite Entry Point Missing]
**Learning:** `index.html` was missing `<script type="module" src="/index.tsx"></script>`, causing Vite to only copy static assets instead of building the bundle. Code splitting relies on a proper build graph.
**Action:** Always verify `index.html` has the correct entry point when `vite build` output is suspiciously small/fast.
