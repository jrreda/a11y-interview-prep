# Web Accessibility Glossary

The canonical terms for this workspace. Terms are added only once the learner can use them correctly.

## Core model

**Accessibility tree**:
The browser's simplified copy of the page, built alongside the DOM, that it exposes to assistive technology. Each node has a role, an accessible name and, for some, states.
_Avoid_: a11y DOM, shadow tree

**Assistive technology (AT)**:
Software or hardware people use to perceive or operate a page: screen readers, voice control, switch devices, magnifiers.
_Avoid_: accessibility tools (ambiguous with testing tools)

**Role**:
What a node in the accessibility tree is (button, link, heading, textbox, generic). Comes from the HTML element or from an ARIA `role` attribute.
_Avoid_: type, element type

**Accessible name**:
The short text that identifies a node to assistive technology: what a screen reader announces and what a voice control user says. Computed from the first available source: aria-labelledby, aria-label, native label, content, then fallbacks.
_Avoid_: "label" on its own (in this workspace, *label* means the visible text or the `<label>` element)

**State**:
A changeable property of a node, such as pressed, expanded, checked or disabled.
_Avoid_: status, mode
