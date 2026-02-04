## 2024-05-22 - Route-Level Code Splitting
**Learning:** Large React applications using static imports for all route components bloat the main bundle, causing slower initial load times.
**Action:** Use `React.lazy` and `Suspense` to code-split route components. Ensure to handle named exports correctly using the adapter pattern: `.then(module => ({ default: module.Component }))`.

## 2024-05-22 - Vite Entry Point
**Learning:** Vite requires the entry point script (e.g., `/index.tsx`) to be explicitly included in `index.html` via `<script type="module" src="/index.tsx"></script>`. Without it, the app will not mount, even if the dev server connects successfully.
**Action:** Always verify `index.html` contains the entry script tag.
