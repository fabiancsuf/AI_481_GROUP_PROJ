# School Nav: Task List

Work the tasks in order. Phase 1 must be finished before the others, because right now `npm run build` fails and later tasks need it to pass.

Each task lists the requirement IDs it covers (see [REQUIREMENTS.md](REQUIREMENTS.md)). Suggested branch name: `<your-name>/<task-id>-short-description`.

## Phase 1: Fix the build (blocking)

### T1-1: Fix text inside the 3D scene
- **Where:** `src/components/CampusScene.tsx`, the `// Lighting`, `// Environment`, `// Coordinate Axes`, and `// Camera Controls` comments inside the `<Canvas>` JSX.
- **Problem:** Plain `//` comments inside JSX are rendered as text, and the 3D library rejects text inside the scene.
- **Fix:** Change each one to `{/* ... */}`.
- **Covers:** FR-1

### T1-2: Fix the ground plane size
- **Where:** `src/components/CampusScene.tsx`, `<planeGeometry arg={[500, 500]} />`.
- **Problem:** The prop is `arg`, but it should be `args`. The build reports a type error, and the ground is 1×1 instead of 500×500.
- **Fix:** Change `arg` to `args`.
- **Covers:** FR-1, NFR-1

### T1-3: Remove unused imports
- **Where:** `src/components/CampusScene.tsx`, the `Box`, `THREE`, and `turf` imports.
- **Problem:** Unused imports fail the build and cause lint warnings.
- **Fix:** Delete them. Add `turf` back when task T3-2 needs it.
- **Covers:** NFR-1, NFR-2

**Done when:** `npm run build` and `npm run lint` both finish with no errors or warnings.

## Phase 2: Restore the search feature

### T2-1: Bring back the search bar
- **Background:** A `SearchBar` component and its CSS existed in commit `70615b0` and were removed in commit `028c478`. The current `App.tsx` has no search bar.
- **Where:** Recover `src/components/SearchBar.tsx` and `src/components_css/SearchBar.css` from `70615b0` (for example with `git show 70615b0:school_nav/src/components/SearchBar.tsx`), then rebuild them.
- **Fix:** Put the search bar in `App.tsx` above the scene. The old version stored the typed text in a plain variable, so use `useState` instead. Otherwise the value isn't kept between renders.
- **Covers:** FR-4

### T2-2: Show the search result
- **Where:** `src/App.tsx`, `handleSearch`.
- **Fix:** Store the submitted text in state and display it. Right now the function only calls `console.log`.
- **Covers:** FR-4, FR-6 (partial)

## Phase 3: Campus data and buildings

### T3-1: Create the building data file
- **Where:** New file `src/data/buildings.ts`.
- **Fix:** Export an array of buildings. Each entry has `id`, `name`, `description`, and a position `[x, z]` in scene units. Add at least 5 real CSUF buildings, with coordinates estimated from a map.
- **Covers:** FR-9, NFR-7

### T3-2: Draw buildings in the 3D scene
- **Where:** `src/components/CampusScene.tsx` (or a new `src/components/Building.tsx`).
- **Fix:** Render one `<mesh>` box per building from the data file. Use `turf` only if you need geometry calculations. Otherwise don't use it yet.
- **Covers:** FR-3

### T3-3: Highlight the searched building
- **Where:** `CampusScene.tsx`, `App.tsx`.
- **Fix:** Pass the matching building (or its id) into the scene. Change that building's color, and show its name and description in a panel.
- **Covers:** FR-6, FR-7

### T3-4: Show a "not found" message
- **Fix:** If no building name matches the search, show "No building named ___ was found" instead of highlighting anything.
- **Covers:** FR-5, FR-7

## Phase 4: Navigation

### T4-1: Decide on the map library
- **Background:** `maplibre-gl` is installed but nothing uses it. The project currently uses only the 3D scene.
- **Decision needed:** Either use `maplibre-gl` for a 2D map view, or remove it from `package.json` so the project doesn't carry unused dependencies (NFR-6). Discuss with the team and record the choice in this file.
- **Decision (2026-12-02):** Removed `maplibre-gl` from `package.json`. The 3D scene already shows buildings and will show the route (T4-2), so a second, separate 2D map view would duplicate that without adding a requirement it covers. Revisit if the team wants a minimap or a 2D fallback view later.

### T4-2: Draw a route
- **Fix:** Define walkable points (paths between buildings) in the data file. Given a start and a destination, find the shortest path through them, and draw it as a line in the scene.
- **Covers:** FR-8

## Phase 5: Polish

### T5-1: Responsive layout
- **Fix:** Make the search bar and info panel usable on a narrow screen (down to 375px wide).

### T5-2: Update the project README
- **Where:** `school_nav/README.md` (the parent `README.md` still has `<NAME>` placeholders).
- **Fix:** Fill in the team member names and link to `docs/REQUIREMENTS.md` and `docs/TASKS.md`.
