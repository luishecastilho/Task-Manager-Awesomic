# Task Management System

Full-stack task manager with a Laravel 13 REST API and React + TypeScript + Tailwind frontend. Containerized with Docker (API, MySQL, Vite dev server).

## Demo video
https://jam.dev/c/21fef2b9-793e-497b-9d00-a9ba6047441f

## Quick start (Docker)
```bash
# Clone repository
git clone [repository-url]
cd task-management-system
```

# Start entire stack
docker compose up -d

# Access application
- API: http://localhost:8000/api
- Frontend: http://localhost:5173
- MySQL: localhost:3306 (tasks / taskuser / taskpass)

## Manual test checklist
- Create task with title, description, priority, status, and due date; see it appear in the list.
- Edit a task and verify changes persist after reload.
- Mark a task as completed and confirm status badge updates + stats change.
- Delete a task and confirm it is removed after refresh.
- Filter by status and priority; results match filters.
- Stats panel matches counts for status and priority.
- Form validations: title required/max length; status/priority enums; due date accepts valid date only; see 422 errors displayed.
- CORS: call API from browser at http://localhost:5173 without errors.

## Running automated tests
- **Backend**: from the `backend/` directory run `./vendor/bin/phpunit` (or while the stack is running, `docker compose run --rm backend ./vendor/bin/phpunit`). Tests will use the configured MySQL service defined in `docker-compose.yml`.
- **Frontend**: there are no unit tests yet, but the `npm run build` command runs `tsc` + `vite build` which helps catch regressions.

## Project layout
- `backend/` – Laravel API, migrations, seeders, logging middleware, CORS config, API docs.
- `frontend/` – React + TypeScript + Tailwind UI, typed API client, dashboard with filters, CRUD modals, stats.
- `docker-compose.yml` – MySQL, API (php artisan serve), and Vite dev server.

## Architecture & trade-offs

### Backend (Laravel API)
- `TaskController` + form requests deliver the CRUD surface, with all responses marshalled through `TaskResource` so the frontend receives normalized fields and ISO timestamps.
- Request logging middleware captures method, path, status, and duration, while the stats endpoint keeps aggregation (`Task::count` plus grouped `status`/`priority` counts) inside SQL to avoid multiple passes.
- Validation rules live in `StoreTaskRequest`/`UpdateTaskRequest`, so required fields, enums, and length limits stay centralized; pagination/filtering is handled via `TaskIndexRequest` and query scopes before returning paged JSON.
- Middleware + CORS wiring happens in `bootstrap/app.php`, ensuring every `/api/*` route shares the stack. Trade-off: stats and tasks are fetched in parallel but still issue two database reads per refresh, so caching would be a natural follow-up.

### Frontend (React + TypeScript)
- `TaskDashboard` relies on the `useTasks` hook to keep filters/sorting/pagination in sync, batch `GET /tasks` with `GET /tasks/stats`, and expose mutation helpers (`create`, `update`, `remove`) that refetch once complete to keep the UI fresh.
- Layout is composed of `TaskList`, `TaskItem`, `TaskForm`, `StatsPanel`, and filter/toolbar controls; Tailwind-powered badges provide status/priority color cues, while form errors surface from `api/client.ts` which unwraps `data` or throws typed `ApiError`s.
- Controlled components + a 300ms debounce for the search input keep the interface responsive while limiting API traffic. Trade-off: the list reloads on every refetch, which is acceptable for now but could be optimized with optimistic updates or caching later.

### Infrastructure
- `docker-compose.yml` orchestrates MySQL, the Laravel API (runs migrations, serves on 8000), and the Vite dev server for the frontend; `backend/.env` + `frontend/.env.example` keep API URLs aligned so the React app hits `http://localhost:8000/api`.
- Each service defines a Dockerfile (`backend/Dockerfile`, `frontend/Dockerfile`) that installs dependencies, runs builds, and exposes the proper port, making `docker compose up` sufficient to start the stack.
- Trade-off: starting containers runs migrations and composer/npm installs to simplify onboarding, which lengthens cold starts but keeps the setup self-contained without extra build scripts.
