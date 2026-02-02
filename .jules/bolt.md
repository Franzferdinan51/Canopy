## 2024-05-23 - Code Splitting & Build Fixes
**Learning:** The project was missing the `<script type="module" src="/index.tsx"></script>` tag in `index.html`, causing Vite builds to produce no assets. Always check the entry point in `index.html` if builds are empty.
**Action:** Ensure `index.html` has the correct entry point. Implemented `React.lazy` with named exports pattern (`.then(m => ({ default: m.Component }))`) to successfully split code chunks.

## 2024-05-23 - Code Splitting Performance
**Learning:** `React.lazy` effectively splits large dependencies like `recharts` (used in Dashboard/Analytics) into separate chunks (`PieChart-....js` ~360kB), preventing them from blocking the initial load of other routes if configured correctly.
**Action:** Continue using `React.lazy` for route-level splitting.
