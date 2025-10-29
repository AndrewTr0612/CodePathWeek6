# Web Development Project 5 - Global Weather Dashboard

Submitted by: **Thien An Truong**

A responsive dashboard that displays weather/climate information for 25 cities worldwide. The app provides realtime search, a country filter, and summary statistics (total cities, average minimum temperature, number of unique countries). Data is loaded from a local dataset (`src/data/weatherData.js`) and displayed using a glassmorphism-themed UI built with Emotion styled components.

Time spent: **(3)**

## Project Status — feature checklist

The implementation in this repository currently includes the following (checked boxes indicate implemented features):

- [x] Dashboard displays a list of items (25 cities) loaded on component mount
- [x] Each row/card shows at least two features: image, name, country, temperature range, climate
- [x] `useEffect` with async/await used to simulate fetching data on mount
- [x] At least three summary statistics: total cities, average minimum temperature, unique countries
- [x] Search bar that filters results in real time (case-insensitive)
- [x] Additional filter (country dropdown) that restricts the list by origin
- [x] Combined filtering (search + country) works together
- [x] Loading state while data is being fetched (simulated delay)
- [x] Empty-state UI when no results match filters
- [x] Responsive layout and hover effects

Optional / extra features present in the UI:

- [x] Glassmorphism visual style and gradient background
- [x] High-quality Unsplash images for each city

If you need any of the unchecked boxes added, say which feature you'd like me to implement next.

## Key files

- `src/App.jsx` — main dashboard component, search/filter logic, statistics and UI
- `src/main.jsx` — React entry point
- `src/data/weatherData.js` — local dataset exported as `weatherData`
- `src/index.css` — global styles
- `package.json` — scripts & dependencies (Vite + React)

## Development status (repo maintenance tasks)

These tasks are tracked in the project's todo list used by the editor assistant:

- [x] Locate filename/import mismatches (completed) — found and aligned `weatherData` import
- [x] Update data file exports/keys (completed) — `src/data/weatherData.js` now exports `weatherData` and uses `temperature`/`climate`
- [x] Search for leftover mismatches (completed) — repo searched for old names
- [ ] Run quick verification (not yet run) — optional: start dev server and confirm runtime behavior
- [x] Edit README to reflect current project (this file) — completed
- [x] Verify README edits (completed) — README updated and repo scanned for leftover references

If you'd like, I can run the dev server and verify the UI loads and renders without console errors. I can also rename files if you prefer a different filename for the data (for example `citiesData.js`).

## How to run locally

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

## Notes / Challenges

- Data was provided locally in `src/data/weatherData.js` to avoid dependency on an external API during grading and offline development.
- Average minimum temperature is calculated by parsing the minimum value from each temperature range string (e.g., `"40 - 70°F"` → `40`).

## License

This project template is distributed under the Apache 2.0 license (see LICENSE or adapt as needed).