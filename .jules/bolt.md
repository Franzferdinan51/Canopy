## 2024-05-23 - Lack of Testing Infrastructure & Inline Components
**Learning:** The project lacks a configured test runner (e.g., Jest, Vitest) in `package.json`, making automated performance regression testing impossible. Also, `NutrientList` used inline component definitions (mapping JSX directly), causing unnecessary re-renders of all items when parent state (modals) changed.
**Action:** When optimizing list views, check for inline mapping and extract to memoized components. Advocate for adding a test runner in future tasks.
