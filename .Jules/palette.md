
## 2026-02-04 - Form Label Association
**Learning:** Found that form inputs in `NutrientList` were relying solely on placeholders, which disappear on typing and provide no context for screen readers. Explicitly linking labels with `htmlFor` and `id` provides robust accessibility and consistent visual context.
**Action:** Always verify form inputs have associated labels, and if adding visual labels, ensure they are programmatically linked to their inputs.
