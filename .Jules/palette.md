## 2024-05-23 - Default Data Persistence Logic
**Learning:** The application logic in `App.tsx` was configured to fallback to default seed data if the persisted data (in `localStorage`) was an empty array. This prevented users from ever having a truly empty inventory and made "Empty State" UI components unreachable.
**Action:** When implementing empty states or inventory management, verify that the data loading logic respects empty arrays (`[]`) as valid states rather than treating them as "missing data" and overriding them with defaults.

## 2024-05-23 - Vite Entry Point
**Learning:** The `index.html` file was missing the module script tag for `index.tsx`, causing the application to fail to load in the browser despite a successful build.
**Action:** Always verify `index.html` includes `<script type="module" src="/index.tsx"></script>` (or the appropriate entry file) when troubleshooting blank page issues in Vite projects.
