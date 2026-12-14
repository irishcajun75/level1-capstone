# Build plan and walkthrough takeaway

**Week 7 preparation: write the plan and brief takeaway here. Do not implement the site yet.** Use the same `level1-capstone` repository in Week 8. Its final deadline, grading rubric, and defense logistics will be announced separately.

## Future implementation order

Put small achievable tasks in dependency order. These are proposed steps, not completed-work claims or a fixed course calendar.

| Order | Planned small result                                                             | What I will check before moving on                                                                                                                                                    |
| ----- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Three-page content/structure and credits; shared paths                           | `index.html`, `story.html`, and `interactive.html` open, use shared `css/style.css`, `js/script.js`, and `assets/images/`, and Joyful Jenny credit is clear.                          |
| 2     | Shared readable layout and navigation                                            | Same navigation labels, order, and links appear on all three pages, text is readable, and keyboard focus is visible.                                                                  |
| 3     | Three consistent records and pure normalized title search                        | Missions have string `title`, string `topic`, and numeric `minutes`; `findMissions` trims, lowercases, uses an explicit loop, and returns a new array.                                |
| 4     | Safe reusable renderer, count, initial all-three display                         | `renderMissions` clears old rows once, creates fresh elements with `textContent`, appends results, updates count, and initial page shows all three with count 3.                      |
| 5     | Nickname/query form submit, JavaScript validation, normal/invalid paths          | `handleMissionSubmit` prevents reload, trims nickname, validates required nickname, greets safely, searches only after valid nickname, and restores all three after invalid nickname. |
| 6     | Planned regression, keyboard/layout/Console checks and repairs                   | TEST_PLAN cases pass with real observations, Tab order works, 320 and 1280 widths stay readable, and Console has no unexpected errors.                                                |
| 7     | Eventual publication, README evidence, and explanation after Week 8 instructions | Public repo and live site are verified only after Week 8 instructions, README links are exact, and I can explain the code without AI.                                                 |

- One scope risk: Adding a Clear button, gallery expansion, accounts, storage, API calls, or extra pages could create bugs before the required Mission Finder works.
- A smaller fallback that preserves the useful core: Keep three pages, shared navigation, one Joyful Jenny image with credit, three missions, nickname validation, title search, render, count, and feedback.
- One feature I will postpone: Clear button, until the required Mission Finder works and passes tests.

## Trace the planned valid path

Use your intended element/function names. Explain: form submit/Enter → prevent default → read current nickname/query → trim nickname → valid decision → safe greeting → normalized title search → new returned array → renderer replaces rows → supplied-result count/feedback.

My planned trace: Visitor submits `search-form` or presses Enter, `handleMissionSubmit(event)` calls `event.preventDefault()`, reads `nickname-input` and `search-input`, trims nickname, sees nickname is valid, writes a safe greeting with `textContent`, calls `findMissions(missions, query)`, receives a new returned array, calls `renderMissions(results)`, replaces old rows, and updates `result-count` and `feedback` from the supplied results.

Why empty/spaces-only query with a valid nickname shows all three: The query is optional, so after trim it becomes empty, every mission title includes the empty search text, and `findMissions` returns all three missions in a new array.

Where/how I will preserve the three-record source: The original `missions` array stays unchanged because `findMissions` only reads it, builds a separate `results` array with `push`, and returns that new array; rendering changes the page, not the source data.

## Trace the planned invalid-nickname path

Explain: current nickname → trim → empty decision → clear old personalized greeting → helpful feedback → render full source/count 3 → leave handler without running query search. The query must not hide records when the required nickname is invalid.

My planned trace: Visitor submits `search-form`, `handleMissionSubmit(event)` prevents reload, reads and trims `nickname-input`, sees nickname is empty, clears `greeting`, writes helpful feedback, calls `renderMissions(missions)` to show all three with count 3, and returns before calling `findMissions`, so query search does not run.

Why clear old output and keep form controls usable: Clearing old greeting and stale rows prevents a previous visitor result from looking current, and keeping controls usable lets the visitor fix the nickname and submit again without reloading.

## Friday walkthrough — brief takeaway, no separate essay

- Route/date: live teacher walkthrough / shared deck and guides, with date: Week 7 capstone preparation walkthrough.
- One useful takeaway about a decision or sequence: Plan the contract first, then build in dependency order: structure, layout, data, search, render, form validation, tests, publication.
- How it affects my plan: I will not add Clear, gallery expansion, storage, API calls, accounts, or extra pages until the required Mission Finder passes TEST_PLAN checks.
- Current file or starting point: `level1-capstone` preparation files, especially `PROJECT_SPEC.md`, `TEST_PLAN.md`, and `BUILD_PLAN.md`.
- Next concrete implementation step for Week 8: Build shared navigation and page structure first, then add the three mission records and `findMissions` search function with comments.
- One question for instructor/TA: Is one original Joyful Jenny image with alternative text, caption, and credit enough for the home/profile page if the story gallery stays optional?

If called for Badge 3, save and leave current file, last observed result, and next step. Resume afterward. Keep interview prompts, scores, and other students' information private.

[Back to README](README.md).
