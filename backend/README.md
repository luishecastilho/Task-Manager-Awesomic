# Task Management API (Laravel 13)

RESTful API for managing tasks with CRUD operations, validation, statistics, CORS, logging, and MySQL storage. Paired with a React + TypeScript frontend.

## Local setup

```bash
cp .env.example .env
# Update DB credentials if needed (defaults match docker-compose)

# Install dependencies
composer install

# Run migrations + seed sample tasks
php artisan migrate --seed

# Start API locally
php artisan serve
```

### With Docker (recommended)

From the repo root:

```bash
docker compose up --build
```

Services:
- API: http://localhost:8000
- Frontend: http://localhost:5173
- MySQL: localhost:3306 (tasks / taskuser / taskpass)

## Endpoints

Base URL: `/api`

### List tasks
`GET /tasks?status=pending|in_progress|completed&priority=low|medium|high`

### Create task
`POST /tasks`
```json
{
  "title": "Write tests",
  "description": "Cover edge cases",
  "status": "pending",
  "priority": "high",
  "due_date": "2026-04-15T12:00:00Z"
}
```

### Retrieve task
`GET /tasks/{id}`

### Update task
`PUT /tasks/{id}`
```json
{
  "title": "Write more tests",
  "status": "in_progress",
  "priority": "medium"
}
```

### Delete task
`DELETE /tasks/{id}`

### Stats
`GET /tasks/stats`
```json
{
  "totalTasks": 15,
  "byStatus": {
    "pending": 5,
    "in_progress": 3,
    "completed": 7
  },
  "byPriority": {
    "low": 4,
    "medium": 8,
    "high": 3
  }
}
```

## Validation rules
- `title`: required, string, max 100 chars
- `description`: optional, string, max 500 chars
- `status`: pending | in_progress | completed
- `priority`: low | medium | high
- `due_date`: ISO date string (optional)

Errors return HTTP 422 with field messages.

## Middleware & CORS
- Request logging middleware records method, path, status, and duration.
- CORS enabled for `FRONTEND_URL` (`http://localhost:5173` by default) on all `/api/*` routes.

## Seeding
`php artisan db:seed` generates 15 sample tasks via `TaskFactory` for quick UI testing.
