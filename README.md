# Web accessibility, interview-ready

A 14-lesson course on web accessibility (a11y) for front-end developers preparing for interviews. Each lesson takes about 25 minutes and ends with a 30-second answer you can say out loud in an interview.

Everything is plain HTML, CSS and JavaScript: no build step, no dependencies.

## Start

Take the course online at **<https://jrreda.github.io/a11y-interview-prep/>**, or open `index.html` in a browser. Everything works opened straight from disk.

To serve it locally instead:

```bash
python3 -m http.server 8765
```

Then go to <http://localhost:8765>.

## Lessons

| Unit | Lessons |
|---|---|
| 1 · Foundations | 1 [Why a `<div>` isn't a button](lessons/0001-why-a-div-isnt-a-button.html) · 2 [Every control needs a name](lessons/0002-every-control-needs-a-name.html) · 3 [Where is focus?](lessons/0003-keyboard-focus.html) · 4 [Page structure](lessons/0004-headings-landmarks.html) |
| 2 · Testing like a user | 5 [Testing with VoiceOver](lessons/0005-voiceover-testing.html) |
| 3 · Content and forms | 6 [Images and alt text](lessons/0006-alt-text.html) · 7 [Forms that explain themselves](lessons/0007-forms-errors.html) |
| 4 · Interactive widgets | 8 [ARIA states: disclosure and toggle buttons](lessons/0008-aria-states-disclosure.html) · 9 [Modal dialogs](lessons/0009-modal-dialogs.html) · 10 [Tabs and roving tabindex](lessons/0010-tabs-roving-tabindex.html) · 11 [Announcing changes](lessons/0011-live-regions.html) |
| 5 · Visual design and process | 12 [Contrast, zoom and touch](lessons/0012-color-contrast-visual.html) · 13 [How do you test for accessibility?](lessons/0013-testing-workflow.html) |
| 6 · Interview day | 14 [Capstone: mock interview](lessons/0014-mock-interview.html) |

Every lesson has the same shape:

1. A **warm-up** of questions from earlier lessons, answered from memory.
2. A short explanation, with each claim linked to its source (W3C WCAG 2.2, the ARIA Authoring Practices Guide, MDN, WebAIM).
3. A **fix-it exercise**: edit broken code in the page, see it live, and get instant pass/fail checks.
4. **Say it out loud**: an interview question, your attempt, then a model answer to compare against.
5. A six-question **quiz** with instant feedback.
6. One recommended primary source to read next.

Do one lesson a day rather than several in a row: the warm-ups only build long-term memory when there's a gap between lessons.

## Reference sheets

Short, printable summaries in `reference/`. Two are worth rereading weekly:

- [Interview answers](reference/interview-answers.html): one 30-second answer per lesson.
- [WCAG map](reference/wcag-map.html): every WCAG 2.2 success criterion the course covers, by number, level and lesson.

The rest are per-topic cheat sheets: buttons, names, keyboard focus, page structure, VoiceOver commands, alt text, forms, rules of ARIA, dialogs, tabs, live regions, visual design and testing.

## Layout

```
index.html            course home
lessons/              one self-contained HTML file per lesson
reference/            cheat sheets
assets/
  course.css          shared styles (light, print-friendly)
  quiz.js             multiple-choice quizzes with instant feedback
  exercise.js         edit-and-check exercises, plus accessible-name and role helpers
  exercise-scripts.js runs <script> in exercise code; keyboard and focus test helpers
  contrast.js         WCAG contrast ratio and an interactive checker
  img/                images for the alt text lesson
RESOURCES.md          the vetted sources the lessons draw on
GLOSSARY.md           the terms the lessons use consistently
```

## Sources

The course leans on primary sources: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and its [Understanding documents](https://www.w3.org/WAI/WCAG22/Understanding/), the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/), [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility) and [WebAIM](https://webaim.org/). The full annotated list is in [RESOURCES.md](RESOURCES.md).
