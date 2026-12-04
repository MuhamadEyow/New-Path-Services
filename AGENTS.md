## Project architecture
- Keep TanStack file routes thin and compose public, form, and admin views from focused modules; every content route owns metadata.
- Keep the prototype browser-only: one centralized mock service persists synthetic records/public settings only, while entered personal form data stays in component memory.
- Use centralized company and service configuration for public content and preselected inquiry links to prevent mismatched service names.
- Define all visual roles and responsive styles in src/styles.css and use shared design-system controls.
