# Test plan — expected future outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: Joyful Jenny, an original fictional character created by Ginny Saucier.
- Planned three titles: Joyful Sunrise Walk, Joyful Code Line, and Joyful Dance Break.

## Actual Week 8 results

- Tested commit: 6d5d6b8
- Initial Mission Finder page showed all three missions, count 3, and no personalized greeting.
- Nickname Jenny with query code showed Hello, Jenny, Joyful Code Line only, and count 1.
- Nickname Jenny with query joyful showed all three missions and count 3.
- Nickname Jenny with query zzz showed no missions, count 0, and recovery feedback.
- Empty nickname with query code showed helpful feedback, cleared the greeting, restored all three missions, and count 3.
- Empty query after filtering restored all three missions and count 3.
- Live GitHub Pages URL opened the deployed Joyful Jenny site
- My one-match query and title/count: Query `code` returns Joyful Code Line, count 1.
- My multiple-match query and titles/count: Query `joyful` returns Joyful Sunrise Walk, Joyful Code Line, and Joyful Dance Break, count 3.
- My no-match query: Query `zzz` returns no missions, count 0.

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input                                             | Required expected outcome                                                             | My exact planned input/result detail                                                                                                                                                                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Initial interactive page                                        | All three records/count 3, no personalized greeting                                   | Joyful Sunrise Walk, Joyful Code Line, and Joyful Dance Break are shown, count is 3, and greeting is empty.                                                                                                                                        |
| Submit empty nickname with any query                            | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run  | Nickname is empty, query is `code`, feedback says, “Enter a fictional nickname before searching. All missions are shown,” greeting is empty, all three missions return, and count is 3.                                                            |
| Submit spaces-only nickname                                     | Same invalid state; JavaScript trim/validation handles it                             | Nickname is three spaces, query is `code`, feedback says, “Enter a fictional nickname before searching. All missions are shown,” greeting is empty, all three missions return, and count is 3.                                                     |
| Submit valid nickname surrounded by spaces                      | Trimmed nickname in safe greeting; current query applied                              | Nickname is `  Jenny  `, query is `code`, greeting says, “Hello, Jenny,” Joyful Code Line is shown, and count is 1.                                                                                                                                |
| Valid nickname plus one-match query                             | Exactly my matching title/count 1                                                     | Nickname is `Jenny`, query is `code`, Joyful Code Line is shown, and count is 1.                                                                                                                                                                   |
| Valid nickname plus multiple-match query                        | Exactly my matching titles/count                                                      | Nickname is `Jenny`, query is `joyful`, Joyful Sunrise Walk, Joyful Code Line, and Joyful Dance Break are shown, and count is 3.                                                                                                                   |
| Valid nickname plus no-match query after a match                | Old rows removed, count 0, recovery feedback; form remains usable                     | Nickname is `Jenny`, query changes from `code` to `zzz`, old Joyful Code Line row is removed, count is 0, feedback says, “No missions match your title search. Try another title, or submit an empty search,” and the form can be submitted again. |
| Valid nickname plus mixed-case/outer-space query                | Same matches as normalized query                                                      | Nickname is `Jenny`, query is `  CoDe  `, Joyful Code Line is shown, and count is 1.                                                                                                                                                               |
| Valid nickname plus empty query after filtering                 | All three restored; new returned array                                                | Nickname is `Jenny`, query is empty after filtering, all three missions return, count is 3, and the original missions array is not changed.                                                                                                        |
| Valid nickname plus spaces-only query                           | Same all-three state                                                                  | Nickname `Jenny`, query three spaces, all three shown, count 3.                                                                                                                                                                                    |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search           | First nickname `Jenny` with query `code` shows Joyful Code Line, then empty nickname clears greeting, shows helpful feedback, restores all three, count 3, and does not run query search.                                                          |
| Nickname `<b>Sky</b>` with a valid query                        | Literal characters in greeting, not interpreted HTML                                  | Nickname is `<b>Sky</b>`, query is `code`, greeting shows the literal characters, Joyful Code Line is shown, and count is 1.                                                                                                                       |
| Repeat matching/no-match/empty-query submissions                | Current rows/count only; no stale/duplicate rows; source stays three                  | Submit `code`, then `zzz`, then empty query with nickname `Jenny`; rows and count match only the current submit, no duplicates remain, and source missions stay three.                                                                             |
| Press Enter in form                                             | Same submit behavior as native button, no reload/navigation                           | Nickname `Jenny`, query `code`, press Enter; greeting shows, Joyful Code Line is shown, count is 1, and page does not reload.                                                                                                                      |
| Search function called with supplied collection/query           | Explicit loop builds a new result array; no source edits or DOM changes inside search | `findMissions(missions, "code")` returns a new array with Joyful Code Line, source missions stay three, and DOM changes happen only in render.                                                                                                     |

## Planned page, keyboard, and layout checks

| Future check                                          | Expected outcome to describe with my design                                                                                                                 |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All three pages and shared navigation                 | Home/profile, story/gallery, and Mission Finder pages share the same navigation labels, order, and return paths.                                            |
| Images/content credits and alternatives               | Joyful Jenny image has meaningful alternative text, caption, and credit to Ginny Saucier; optional gallery images have captions, alternatives, and credits. |
| Form label association and polite status              | Nickname and title search labels match their controls, and feedback and count update politely for assistive technology.                                     |
| Tab/keyboard/focus                                    | Links, inputs, and submit button are reachable by Tab, focus is visible, and there is no keyboard trap.                                                     |
| 320 and 1280 CSS pixels                               | Content and controls stay readable at 320 and 1280 CSS pixels without horizontal page overflow.                                                             |
| Console through initial/valid/invalid/no-match/repeat | No unexpected JavaScript errors during initial load, valid submit, invalid submit, no-match submit, or repeat submits.                                      |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search: I will submit nickname `Jenny` with query `code` first, then submit an empty nickname with query `code`; greeting must clear, helpful feedback must show, all three missions must return with count 3, and Joyful Code Line must not be the only result, proving query search did not run.

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
