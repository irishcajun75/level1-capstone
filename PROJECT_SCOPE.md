# Joyful Jenny Project Scope

## User and problem

The intended visitor is a person learning out loud who wants one tiny joyful mission through joy, movement, and coding.

## MVP

The MVP is a three-page Joyful Jenny website with a shared navigation bar, one shared stylesheet, and a Mission Finder that searches three mission titles and shows the matching missions with the correct count.

## Included

- `index.html` introduces Joyful Jenny and her key facts.
- `story.html` tells Joyful Jenny's story and world.
- `interactive.html` contains the Mission Finder form.
- The Mission Finder uses a required fictional nickname and an optional title search.
- The three missions are Joyful Sunrise Walk, Joyful Code Line, and Joyful Dance Break.
- The site uses `css/style.css`, `js/script.js`, and `assets/images/`.
- Images need alternative text, captions, and credits.
- The finished site will be deployed on GitHub Pages.

## Not included

- No accounts or login.
- No payments.
- No backend server.
- No API calls.
- No browser storage.
- No extra pages.
- No required Clear button until the required Mission Finder works.

## Acceptance criteria

- All three pages share the same navigation labels, order, and links.
- Searching `code` shows Joyful Code Line and count 1.
- Searching `joyful` shows all three missions and count 3.
- Searching `zzz` shows no missions and count 0.
- An empty search with a valid fictional nickname shows all three missions and count 3.
- An empty fictional nickname shows helpful feedback and restores all three missions without running the title search.
- Repeated searches replace old results instead of leaving stale or duplicate missions.
