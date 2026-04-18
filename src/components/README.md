# Components

This folder follows the Atomic Design structure and the Design Systems Architect rules.

Placement rules:
- `atoms/` — Basic building blocks: buttons, inputs, labels. (Use for single-purpose UI primitives.)
- `molecules/` — Combinations of atoms: form rows, search bars, nav item groups.
- `organisms/` — Complex sections: headers, footers, data tables.
- `templates/` — Page-level layout skeletons using semantic landmarks.
- `pages/` — Page compositions built from templates + organisms + molecules.
- `styles/` — Global tokens, utilities, and shared styles.

BEM and Semantic HTML:
- All CSS classes must follow BEM: `block__element--modifier`.
- Prefer semantic elements (`button`, `nav`, `header`, `main`, `section`, etc.).
- No inline `style` props or utility frameworks allowed in components managed here.

When adding a component, state whether it's an atom, molecule, or organism before implementation.