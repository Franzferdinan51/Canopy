## 2024-05-22 - List Virtualization and Memoization
**Learning:** Extracting list items into memoized components (`React.memo`) is critical in this codebase because parent components (like `NutrientList`) often manage modal state (`isModalOpen`, `formData`). Without memoization, every keystroke in a modal causes the entire underlying list to re-render, which is a significant performance anti-pattern found here.
**Action:** When working on list components with integrated forms/modals, always extract the list item into a separate, memoized component and wrap handlers in `useCallback`.

## 2024-05-22 - Vite Entry Point Requirement
**Learning:** `vite build` in this project silently fails to generate JavaScript bundles if `index.html` does not strictly include `<script type="module" src="/index.tsx"></script>`. It outputs only HTML.
**Action:** Always verify `index.html` contains the entry point script tag before diagnosing build issues.
