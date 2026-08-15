# Pegboard — Kanban Task Board

A drag-and-drop Kanban board built with React, the Context API, and
`localStorage` persistence. Tasks are laid out as cards pinned to three
columns — To Do, In Progress, and Done — styled like index cards on a
pegboard.

## Features

- Three-column board (To Do / In Progress / Done)
- Create, edit, and delete tasks
- Drag and drop cards between columns ([`@dnd-kit`](https://dndkit.com/))
- Task detail modal with inline editing of title, description, column,
  priority, and tags
- Optional tags and priority (low / medium / high) per task
- State managed with the Context API (`useState`, `useContext`, `useEffect`)
- Tasks persist in `localStorage`, so a refresh never loses progress
- Responsive layout with Tailwind CSS

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Build

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

## Project structure

```
src/
  components/       Board, Column, TaskCard, AddTaskForm, TaskModal, PriorityFlag
  context/          TaskContext.jsx — global task state (Context API)
  utils/            id.js, storage.js — id generation + localStorage helpers
  App.jsx           App shell / header
  main.jsx          React entry point
  index.css         Tailwind + pegboard theme styles
```

## Deploying

**Netlify**
1. Push this repo to GitHub.
2. In Netlify, "Add new site" → "Import an existing project" → pick the repo.
3. Build command: `npm run build`, publish directory: `dist` (already set
   in `netlify.toml`, so Netlify should pick these up automatically).
4. Deploy.

**GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Pegboard kanban board"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Notes

- No backend or external API is used — all data lives in the browser's
  `localStorage` under the key `pegboard.tasks.v1`.
- Clearing site data / browser storage will reset the board back to the
  seed tasks.
