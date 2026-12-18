# Project specification — fictional-character site

**Week 7 preparation: complete this plan; implementation remains pending.** Exactly three pages, one coherent form, and the same public `level1-capstone` repository continue into Week 8. Do not copy the private teacher implementation.

## Character, visitor, and smallest useful product

- Site title and fictional character: Joyful Jenny
- Character is original / existing; source and planned credit if existing: created by Ginny Saucier
- Intended visitor and problem/interest: a person who is learning out loud, who feels stuck, wants one tiny joyful mission to finish today.
- User story (“As a ..., I want ..., so that ...”): As a person learning out loud, I want to find one joyful mission so I can move, learn, and feel progress today.
- MVP — the smallest useful version: a three-page website with shared navigation, a Joyful Jenny profile, a Joyful Jenny story, and a Mission Finder form that searches 3 fictional missions by title.
- What I will postpone/exclude: I will postpone accounts, login, API calls, browser storage, a backend server, payments, frameworks, new packages, extra pages, gallery expansion and the Clear button until the required Mission Finder works and passes tests.

## Exactly three pages — content and navigation plan

Describe planned content only. Keep the HTML placeholders unchanged apart from appropriate title/heading/pending text; do not implement these sections or links this week.

| File               | Required purpose                          | My planned content                                                                                                                                                                               |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `index.html`       | Home and character profile                | The home page will introduce Joyful Jenny, share useful character facts, explain learning out loud, and plan one original Joyful Jenny image with alternative text, a caption, and credit.       |
| `story.html`       | Story/world; gallery optional             | The story page will tell how Joyful Jenny learned to take one tiny joyful mission at a time, and it may include an optional gallery with captions, alternative text, and credits if time allows. |
| `interactive.html` | One coherent Activity/Mission Finder form | The Mission Finder page will ask for a required fictional nickname and an optional title search, greet the visitor safely, and show matching tiny joyful missions with a count.                  |

Plan at least one meaningful image for the completed site; no image download or implementation is required this week. A complete gallery is optional.

Use a one-line text layout for each rough wireframe, such as header/navigation → main sections → footer. No design tool, exported image, or extra essay is needed.

- Home/profile rough wireframe: header and navigation → Meet Joyful Jenny → character facts → planned image with caption and credit → Find a tiny joyful mission link → footer
- Story/world rough wireframe: header and navigation → Joyful Jenny story → learning out loud sections → optional gallery with captions and credits → Mission Finder link → footer
- Interactive rough wireframe (form, feedback, results): header and navigation → Mission Finder heading → nickname and title search form → polite feedback → mission results and count → footer
- Shared navigation I will implement in Week 8: Profile | Story and gallery | Mission Finder, with the same labels, order, and links on all three pages
  Readability at 320/1280, semantic structure, labels, visible focus, polite feedback:
  The pages will use semantic headings, readable text, labeled inputs, visible keyboard focus, polite feedback, and layouts that remain readable at 320 pixels and 1280 pixels
- Shared stylesheet/script paths: `css/style.css`, `js/script.js`.
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback: The pages will use semantic headings, readable text, labeled inputs, visible keyboard focus, polite feedback, and layouts that remain readable at 320 pixels and 1280 pixels.
- Outside text/image/character sources and planned credits: Joyful Jenny is an original character created by Ginny Saucier, and any outside image or text source will be named with credit, alternative text, and a caption before publication.; also use [image planning](assets/images/README.md).

## Three fictional records — one consistent shape

Plan your own thematic values. Keep `title` and `topic` as strings and `minutes` as a number. Use titles with one-match and multiple-match query possibilities. This is Markdown planning data, not JavaScript implementation.

| Record | title (string)      | topic (string) | minutes (number) |
| ------ | ------------------- | -------------- | ---------------- |
| 1      | Joyful Sunrise Walk | Joy            | 10               |
| 2      | Joyful Code Line    | Coding         | 25               |
| 3      | Joyful Dance Break  | Movement       | 15               |

- Exact one-match query and expected title/count: Query code returns Joyful Code Line, count 1.
- Exact multiple-match query and expected titles/count: Query joyful returns Joyful Sunrise Walk, Joyful Code Line, and Joyful Dance Break, count 3.
- Exact no-match query and expected count: Query zzz returns no missions, count 0.

## One form — validation, search, and visible state

Plan a **required fictional nickname** and an **optional title query** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule. Returning focus to an invalid input is recommended; a new focus feature is not an extra preparation criterion.

| Starting condition/action                                    | Required future behavior                                                                                       | My planned wording/element/function names                                                                                                                                                               |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Initial page                                                 | All three records and count 3; no personalized greeting yet                                                    | The page will show all three missions in mission-list, show count 3 in result-count, and leave greeting empty until a valid nickname is submitted.                                                      |
| Empty or spaces-only nickname, even after a valid submission | Clear old personalized greeting, show helpful feedback, restore all three/count 3, and do not run query search | The handler will clear greeting, show feedback that says, “Enter a fictional nickname before searching. All missions are shown,” restore all three missions with count 3, and not run the title search. |
| Valid nickname with surrounding spaces                       | Use the trimmed nickname as safe literal greeting text; apply current query                                    | The handler will trim nickname-input, show a safe text greeting in greeting, and apply the current search-input query.                                                                                  |
| Valid nickname plus a matching query                         | Show only matching records and their count                                                                     | The search will show only matching missions in mission-list and update result-count to the number of matches.                                                                                           |
| Valid nickname plus no-match query                           | Remove old rows, show zero count and useful recovery feedback                                                  | The renderer will remove old rows, show count 0, and show feedback that says, “No missions match your title search. Try another title, or submit an empty search.”                                      |
| Valid nickname plus empty/spaces-only query                  | Return/render all three records in a new array                                                                 | The search will return all three missions in a new array, and the renderer will show all three missions with count 3.                                                                                   |
| Repeated submit or Enter                                     | Prevent default navigation; read current values; replace prior rows; preserve source                           | The submit handler will prevent default navigation, read current nickname-input and search-input values, replace prior rows, and preserve the original missions array.                                  |

- Planned parameterized search name/parameters/return: findMissions(missions, query) will trim and lowercase the query, compare it with lowercased mission titles, and return a new array of matching missions.
- Search pattern: trim/lowercase query, compare lowercased `title.includes(...)`, explicit `for...of`/`push`, new returned array, no source mutation or DOM updates inside search.
- Planned renderer name/parameter: renderMissions(results) will clear mission-list once, create fresh mission rows with textContent, append each row, update result-count, and show polite no-match feedback when results is empty.
- Render pattern: clear once before loop, create fresh elements, set `textContent`, append, count supplied results, polite/no-match feedback.
- Planned submit handler and current-value flow: handleMissionSubmit(event) will prevent default navigation, read and trim nickname-input, validate the nickname, call findMissions only for a valid nickname, and pass the returned results to renderMissions.
- Explicit Clear button: optional and ungraded; it is not part of this required preparation contract.

## Observable acceptance criteria

These supplied baseline criteria are the common target. Customize the content/data and exact expected values in the sections above and [TEST_PLAN.md](TEST_PLAN.md); do not write another criteria essay. They are future targets, not claims of actual passes.

| Baseline criterion               | Expected future result                                                                                                                                                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three-page site                  | Home/profile, story/world (gallery optional), and one interactive page use meaningful content and shared navigation.                                                                                                                  |
| Content and access               | At least one meaningful image is planned for the completed site; character/outside sources are credited; images have useful alternatives/captions; pages are readable at 320/1280 with semantic structure and visible keyboard focus. |
| Initial and invalid nickname     | Initial display has all three/count 3. Blank/spaces nickname clears old greeting, shows help, restores all three, and does not run query search, including after a valid search.                                                      |
| Valid greeting and title search  | Trimmed nickname appears as safe text. My exact one/multiple/no-match queries display the expected titles/counts and useful zero-result feedback.                                                                                     |
| Normalization and optional query | Case/outer spaces do not change matches; valid nickname plus empty/spaces query returns all three in a new array.                                                                                                                     |
| Repeat and data flow             | Enter/submit stays on the page, reads current input, uses a pure parameterized explicit loop, preserves source records, and replaces old rows with a count matching received results.                                                 |

## Scope boundaries and unresolved question

- Features deliberately excluded: accounts, login, API calls, browser storage, backend server, payments, frameworks, new packages, extra pages, gallery expansion, and Clear button
- One question for instructor review: Is one original Joyful Jenny image with alt text, caption, and credit enough for the home and profile page, with the story gallery remaining optional in week 8?

No functional implementation or live deployment is due in Week 7. APIs, storage, backend/accounts/payments/frameworks and new packages are outside the required scope. Week 8 deadline, final rubric, and defense logistics are to be announced.
