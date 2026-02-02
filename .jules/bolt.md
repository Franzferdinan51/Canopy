## 2024-05-22 - StrainList Re-render Bottleneck
**Learning:** The `StrainList` component re-renders the entire list of items whenever the user types in the "Add/Edit Strain" modal (updating `formData` state). This is because the modal state is in the same component as the list, and `StrainList` is not virtualized or memoized.
**Action:** Extract list items into `React.memo` components and use `useCallback` for handlers passed to them. This ensures that typing in a modal doesn't trigger a re-render of every item in the background list.
