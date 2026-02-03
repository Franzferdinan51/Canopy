## 2024-05-22 - Empty States & Accessibility
**Learning:** Users deleting all inventory items were left with a blank screen, causing confusion about system state.
**Action:** Implement reusable `EmptyState` component with clear CTA for all list views to guide users back to happy path.

**Learning:** Icon-only buttons (Edit/Delete) relied on `title` attribute which is insufficient for screen readers.
**Action:** Always include `aria-label` with dynamic context (e.g., "Delete Purple Kush") on icon buttons.
