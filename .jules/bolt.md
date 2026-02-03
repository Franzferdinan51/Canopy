## 2024-02-03 - Named Exports with React.lazy
**Learning:** This codebase uses named exports for all components (e.g., `export const Dashboard = ...`). `React.lazy` expects a default export.
**Action:** Use `React.lazy(() => import('./path').then(module => ({ default: module.ComponentName })))` when code splitting in this project.
