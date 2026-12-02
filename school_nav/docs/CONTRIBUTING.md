# Contributing to School Nav

## Setup
1. Install Node.js 22 or newer from https://nodejs.org.
2. From the `school_nav` folder, run `npm install`.
3. Run `npm run dev` and open the address it prints (usually http://localhost:5173).

On Windows, if PowerShell says scripts are disabled, use `npm.cmd` in place of `npm`, or run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` once.

## Workflow
1. Pick a task from [TASKS.md](TASKS.md) and check that nobody else has claimed it.
2. Update `main` and create a branch:
   ```
   git checkout main
   git pull
   git checkout -b <your-name>/<task-id>-short-description
   ```
3. Make your change. Keep each branch to one task.
4. Before you commit, run both checks. Both must pass:
   ```
   npm run build
   npm run lint
   ```
5. Commit only the files you changed:
   ```
   git status
   git add school_nav/src school_nav/docs
   git commit -m "T1-1: Fix comments inside the 3D scene"
   git push -u origin <your-branch>
   ```
6. Open a pull request on GitHub into `main`. Describe what you changed and which task it covers. Ask a teammate to review it.

## Rules
- Don't commit directly to `main`.
- Don't commit `node_modules` or `dist`. `.gitignore` already excludes them.
- Don't add a dependency without telling the team first.
- Keep campus data in `src/data/`, not inside components.
