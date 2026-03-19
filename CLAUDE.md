# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install backend dependencies
cd backend && npm install

# Run in development mode (auto-restart with nodemon)
cd backend && npm run dev

# Run in production mode
cd backend && npm start
```

There are no tests configured. The frontend has no build step — open `frontend/index.html` directly in a browser or serve it with Live Server (VS Code extension).

## Architecture

This is a full-stack car inventory CRUD app. The backend and frontend are completely separate; they communicate via REST API.

**Backend** (`backend/`) — Node.js + Express 5, CommonJS modules, data stored in-memory (lost on restart):

- `models/carro.js` — `Carro` class with private fields (`#marca`, `#modelo`, `#anio`, `#placa`) accessed via explicit getters/setters. Requires a `toJSON()` method because `JSON.stringify` cannot access private fields directly.
- `services/carroService.js` — `CarroService` exported as a **singleton instance** (`module.exports = new CarroService()`). Holds the in-memory array and auto-incrementing ID counter. All routes share this single instance.
- `routes/carroRoutes.js` — Express Router defining the five CRUD endpoints at `/api/carros`. IDs are integers; routes parse `req.params.id` with `parseInt`.
- `app.js` — Mounts the router at `/api/carros`, enables CORS and JSON body parsing. Port defaults to `3000`, overridable via `PORT` env var.

**Frontend** (`frontend/`) — Vanilla HTML/CSS/JS, no framework, no bundler:

- `js/control.js` — All logic in a single file. Hardcodes `API_URL = 'http://localhost:3000/api/carros'`. Fetches data on `DOMContentLoaded`, renders cards via template literals, and updates stats. Edit is handled through a modal; search filters the in-memory `carros` array client-side without re-fetching.
- `css/styles.css` — Material Design using CSS custom properties for colors, elevations (box shadows), and animations.

**API response shape** — all endpoints return `{ success: boolean, data?: ..., message: string }`.
