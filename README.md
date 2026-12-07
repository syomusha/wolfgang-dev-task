# Wolfgang Digital Awards Page

A simplified version of the [Wolfgang Digital awards page](https://www.wolfgangdigital.com/awards/), built with React.

**Live site:** [syomushkin.com/wolfgang](https://syomushkin.com/wolfgang/)

## How to run

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

To make a production build:

```bash
npm run build
npm run preview
```

## Built with

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8, for the dev server and build
- [Bootstrap](https://getbootstrap.com/) 5, for layout, spacing and form styles
- [Jost](https://fonts.google.com/specimen/Jost) font from Google Fonts
- ESLint (comes with the Vite React template)

## Features

- Awards for 2024 and 2025, with 4 awards per year, stored as static data
- Filter by award group, which shows that group across both years
- Search by category name (not case-sensitive, so "seo" finds "SEO")
- The filter and search work together
- A "no awards match" message when nothing is found
- Hover effect on award groups: the row turns dark green, and a photo follows the mouse, tilting left or right depending on where the mouse is on the screen
- Responsive layout. On touch screens the hover photo is hidden because there's no hover.

## Approach

**Data:** every award is one object (`id`, `year`, `group`, `category`, `result`) in a single flat array. I didn't nest it by year or group, because a flat list is easier to filter. The grouping happens when the awards are displayed.

**State and filtering:** `App` holds the two filter values (`selectedGroup` and `searchTerm`) in state. The filtered list is worked out from those values on every render, not stored in its own state, so it can't get out of sync. Only the filtered list is passed down to `AwardsList`.

**Components:** the inputs (`GroupFilter`, `SearchBox`) are controlled components. They get their value and an `onChange` function as props and don't hold any state themselves. The display components only receive props. Each one groups the awards it gets one level further (by year, then by award group), so if a group or year has no matches it simply doesn't appear.

**Hover:** the hover state (whether the mouse is over the row, and where) lives inside `AwardGroup`, because only that row needs it. The colour change is plain CSS (`:hover`). The photo uses the mouse position from `onMouseMove`, and the tilt angle is based on how far across the screen the mouse is.

## Notes

- The award data is taken from the real awards page. The award group badges show initials instead of the real logos.
- Every award group uses the same hover photo. Giving each group its own photo would mean adding an `image` field to the data.
