# Web Accessibility Resources

## Knowledge

### Standards (primary sources: cite these in interviews)
- [WCAG 2.2 (W3C Recommendation)](https://www.w3.org/TR/WCAG22/)
  The standard itself. Use for: exact wording and level (A/AA/AAA) of each success criterion.
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
  W3C's per-criterion explainers with intent, examples and common failures. Use for: "why does this criterion exist?", e.g. [4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html), [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html).
- [Using ARIA (W3C Note)](https://www.w3.org/TR/using-aria/)
  Source of the "rules of ARIA use", including the first rule: prefer native HTML. Use for: any "when should you use ARIA?" question.
- [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/)
  W3C patterns for custom widgets with required keyboard behaviour, e.g. [Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Use for: building dialogs, tabs, menus, comboboxes. Note: APG shows *patterns*, not production-tested components.

### Courses and guides
- [MDN: HTML, a good basis for accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML)
  Short, free, developer-oriented. Use for: semantic HTML, why `<div>` isn't a button.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility)
  Google's free evergreen course; strong modules on [ARIA and HTML](https://web.dev/learn/accessibility/aria-html), focus, AT testing. Use for: second explanation of any core concept.
- [WebAIM articles](https://webaim.org/articles/)
  Long-standing non-profit. Use for: [VoiceOver testing](https://webaim.org/articles/voiceover/), [screen reader testing](https://webaim.org/articles/screenreader_testing/), contrast, forms.
- [Practical Accessibility (Sara Soueidan)](https://practical-accessibility.today/)
  Paid, 15+ hours of video for developers; widely praised as deep and practical. Use for: optional deep dive if budget allows.
- [Inclusive Components (Heydon Pickering)](https://inclusive-components.design/)
  Worked, reasoned builds of common components. Use for: toggle buttons, menus, tabs, cards.
- [Adrian Roselli's blog](https://adrianroselli.com/)
  Expert practitioner with rigorous screen-reader test results. Use for: edge cases, "does X actually work in VoiceOver/NVDA?"

### Data (useful for "why does a11y matter?" answers)
- [The WebAIM Million (2025)](https://webaim.org/projects/million/2025)
  Annual automated scan of 1M home pages. Use for: the top six detected failures (low contrast, missing alt, missing labels, empty links, empty buttons, missing lang) and the ARIA-correlates-with-more-errors finding.

### Tools
- [Chrome DevTools accessibility reference](https://developer.chrome.com/docs/devtools/accessibility/reference) and [full accessibility tree](https://developer.chrome.com/blog/full-accessibility-tree)
  Use for: inspecting role, name and state of any element.

### Added while writing lessons 3–14
- [web.dev: Keyboard focus](https://web.dev/learn/accessibility/focus)
  Focus order, tabindex, focus indicators. Use for: Lesson 3 topics, a second explanation of tabindex.
- [W3C WAI Tutorials: Page Structure](https://www.w3.org/WAI/tutorials/page-structure/)
  Regions, headings, content structure with code. Use for: heading levels, landmarks.
- [APG: Landmark Regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)
  Element-to-landmark mapping, labelling repeated landmarks. Use for: banner/contentinfo scoping, multiple navs.
- [WebAIM Screen Reader User Survey #10 (2024)](https://webaim.org/projects/screenreadersurvey10/)
  1,539 respondents; most navigate long pages by headings first. Use for: "why structure matters" answers.
- [Apple VoiceOver User Guide: web commands](https://support.apple.com/guide/voiceover/vo27972/mac) and [on/off](https://support.apple.com/guide/voiceover/vo2682/mac)
  Official key commands. Use for: any VoiceOver key question.
- [WebAIM: Three things VoiceOver users should know](https://webaim.org/blog/three-things-voiceover/)
  VoiceOver vs Windows screen reader differences. Use for: "why test more than one screen reader".
- [W3C WAI Images Tutorial](https://www.w3.org/WAI/tutorials/images/) and [alt decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)
  One page per image type with examples. Use for: any "what alt should this have?" question.
- [WebAIM: Alternative Text](https://webaim.org/techniques/alttext/)
  Practical alt writing: context, no "image of", empty vs missing. Use for: wording alt text.
- [W3C ACT rule: SVG with explicit role has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/2022-06-23/)
  Notes inconsistent support for SVG `<title>`. Use for: naming inline SVG.
- [W3C WAI Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/)
  Labels, grouping, instructions, validation, notifications. Use for: any form question.
- [W3C technique ARIA21: aria-invalid](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA21)
  When to set aria-invalid and how to link error text. Use for: error markup.
- [GOV.UK Design System: Error summary](https://design-system.service.gov.uk/components/error-summary/) and [Error message](https://design-system.service.gov.uk/components/error-message/)
  Production-tested error pattern. Use for: "what happens after a failed submit?"
- [W3C APG: Disclosure (Show/Hide) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
  Roles, states, keys, FAQ example. Use for: show/hide, accordions, mobile nav.
- [MDN: aria-pressed](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-pressed)
  Toggle buttons; label must not change with state. Use for: toggle questions.
- [Scott O'Hara: details and summary](https://www.scottohara.me/blog/2022/09/12/details-summary.html)
  How the native disclosure is exposed, and the marker-removal pitfall. Use for: "can I just use details?"
- [APG: Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
  W3C keyboard and ARIA requirements for modals. Use for: the checklist when building a modal without <dialog>.
- [MDN: <dialog> element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)
  Native modal behaviour (showModal, form method="dialog", accessibility notes). Use for: modal live-builds.
- [Chrome: Dialog guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog)
  What native modals already do and what not to add on top. Use for: "do I need aria-modal / a focus trap?"
- [APG: Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
  Roles, states, keyboard, automatic vs manual activation. Use for: tabs live-builds.
- [APG: Developing a Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
  Roving tabindex vs aria-activedescendant. Use for: toolbars, menus, listboxes, radio groups.
- [MDN: ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)
  Politeness levels and roles with implicit live behaviour. Use for: toasts, status and alert messages.
- [Gatsby + Fable: user testing of accessible client-side routing (2019)](https://www.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing)
  User research on focus vs announcement after SPA route changes. Use for: "what happens on route change?"
- [Next.js docs: Accessibility](https://nextjs.org/docs/architecture/accessibility)
  Built-in route announcer. Use for: framework-specific route-change answers.
- [WebAIM: Contrast and Color Accessibility](https://webaim.org/articles/contrast/)
  Practical guide to 1.4.3, 1.4.11, 1.4.1 with exceptions. Use for: contrast questions, large-text and logo exceptions.
- [WebAIM: Reflow](https://webaim.org/techniques/reflow/)
  Short 1.4.10 explainer with the 1280px/400% test. Use for: zoom and reflow testing.
- [GDS: How do automated accessibility checkers compare?](https://alphagov.github.io/accessibility-tool-audit/)
  142 known barriers vs 13 tools; best 40%, worst 13% (2018). Use for: "how much does automation catch?" with an independent number.
- [Deque: Automated testing study identifies 57% of issues (2021)](https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues/)
  Vendor study by issue volume across 2,000+ audits. Use for: the counter-figure, cited with its caveat.
- [Testing Library: ByRole](https://testing-library.com/docs/queries/byrole/) and [query priority](https://testing-library.com/docs/queries/about/#priority)
  Use for: role-based queries as accessibility checks.
- [eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) · [jest-axe](https://github.com/NickColley/jest-axe)
  Use for: lint and component-test layers; both state their limits.
- [web.dev: Automated testing](https://web.dev/learn/accessibility/test-automated)
  Use for: tool-neutral overview of linters, extensions and CI.
- [React: useId](https://react.dev/reference/react/useId)
  Use for: unique ids for htmlFor / aria-describedby.
- [W3C: How to Meet WCAG 2.2 (Quick Reference)](https://www.w3.org/WAI/WCAG22/quickref/)
  Filterable list of every criterion with techniques. Use for: looking up any SC number fast.
- [WCAG 2 Overview](https://www.w3.org/WAI/standards-guidelines/wcag/) · [What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
  2.2 published 5 Oct 2023, 9 new criteria, 4.1.1 removed. Use for: version questions.
- [WHO disability fact sheet](https://www.who.int/news-room/fact-sheets/detail/disability-and-health)
  1.3 billion people, 16%. Use for: "why it matters".
- [EU Council: European Accessibility Act](https://www.consilium.europa.eu/en/policies/accessibility-goods-services/) · [ADA.gov: Title II web rule](https://www.ada.gov/resources/2024-03-08-web-rule/)
  EAA applies from 28 June 2025; ADA Title II rule uses WCAG 2.1 AA. Use for: legal context, briefly.

## Wisdom (Communities)
Optional: for testing your answers with practitioners.
- [web-a11y Slack](https://accessibility.github.io/a11yslack/)
  Active real-time community; recommended by members when the WebAIM email list was retired in 2025. Use for: "is this pattern OK?", career questions.

## Gaps
- No high-trust source yet for *interview-specific* a11y questions (what front-end interviewers actually ask). Search for first-hand accounts or hiring-manager write-ups.
