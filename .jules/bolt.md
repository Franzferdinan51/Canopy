## 2024-05-23 - Vite Lazy Loading with Named Exports & Entry Point
**Learning:** Vite/React `lazy` requires explicit default export wrapping for named exports (`.then(m => ({ default: m.Comp }))`). Also, `vite build` fails to produce JS bundles if `index.html` lacks `<script type="module" src="/index.tsx">`.
**Action:** Always verify `index.html` entry point presence in Vite projects and use the wrapper pattern for lazy loading named exports.
