# School Nav: Requirements

A web app that shows an interactive 3D map of the CSUF campus and lets a user search for a building and see how to get there.

## Scope

In scope:
- 3D campus view with buildings, ground, and navigation controls
- Search for a destination by name
- Show a route from the user's current point to the destination

Out of scope for now:
- Live GPS tracking of a real user
- Indoor floor plans
- User accounts or saved data

## Functional requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-1 | The app loads and renders the 3D campus scene without errors in the browser console. | Must |
| FR-2 | The user can orbit, pan, and zoom the camera with the mouse. | Must |
| FR-3 | Campus buildings are drawn in the scene from a data file, not hard-coded in components. | Must |
| FR-4 | A search box lets the user type a building name and submit it. | Must |
| FR-5 | Search matches building names case-insensitively and ignores extra spaces. | Should |
| FR-6 | When a search matches a building, the app shows that building's name and highlights it in the scene. | Must |
| FR-7 | When a search matches no building, the app shows a clear "not found" message. | Must |
| FR-8 | The app draws a route from a starting point to the selected building. | Should |
| FR-9 | Each building has a name, a short description, and a position on the map. | Must |

## Non-functional requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | `npm run build` completes with no TypeScript errors. |
| NFR-2 | `npm run lint` completes with no warnings. |
| NFR-3 | The app runs with `npm run dev` on Windows, macOS, and Linux using Node.js 22 or newer. |
| NFR-4 | The app works in current Chrome, Edge, and Firefox. |
| NFR-5 | Code is written in TypeScript. Components are React function components. |
| NFR-6 | No dependency is added to `package.json` unless the code uses it. |
| NFR-7 | Campus data is kept in one place (`src/data/`) so it can be updated without changing components. |

## Definition of done

A task is done when:
1. The change meets the requirement IDs listed for it in [TASKS.md](TASKS.md).
2. `npm run build` and `npm run lint` both pass.
3. The change was tested by running `npm run dev` and using the feature in the browser.
4. It's merged through a pull request reviewed by at least one teammate.
