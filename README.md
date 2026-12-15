# Mawande Hlangu — Portfolio

A full-stack portfolio split into a **Go API**, a **React + TypeScript SPA**, and **PostgreSQL**.

```
Browser ──> React SPA (Vite, Tailwind CSS) ──/api──> Go API (Chi) ──> PostgreSQL
```

## Tech stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Backend    | Go 1.22, Chi router, pgx            |
| Frontend   | React 19, TypeScript, Vite          |
| Styling    | Tailwind CSS v4, shadcn-style UI    |
| Database   | PostgreSQL 16                       |
| Deployment | Vercel or Docker Compose              |

## Project layout

```
backend/
  cmd/api/main.go                  # entrypoint: config, DB, migrations, server
  cmd/migrate/main.go              # one-off migration runner for hosted databases
  runtime/runtime.go               # serverless API initialization
  internal/config/                 # environment configuration
  internal/database/               # pgx pool + embedded SQL migrations
  internal/httpapi/                # router, handlers, validation, static SPA serving
  internal/store/                  # models and SQL queries
  internal/database/migrations/
    0001_init.sql                  # schema
    0002_seed.sql                  # portfolio content
    0003_admin.sql                 # admin sessions + message read state
  cmd/hashpw/                      # generate ADMIN_PASSWORD_HASH
web/
  src/app.tsx                      # public + admin routes
  src/components/                  # sections and UI primitives
  src/lib/api.ts                   # typed API client
  src/hooks/use-content.ts         # content loading state
  src/pages/public-site.tsx        # public page composition
  src/pages/admin/                 # login, dashboard, CRUD screens
  src/lib/admin-api.ts             # typed admin API client
  src/index.css                    # Tailwind v4 theme + animations
docker-compose.yml                 # db + api + web
Makefile                           # local workflows
```

## Quick start

### Option A — Docker (everything included)

```bash
docker compose up --build
```

- Site: <http://localhost:3000>
- Admin: <http://localhost:3000/admin>
- API health: <http://localhost:3000/api/health>

The API is only reachable through the web container in Compose. Set the admin
credentials in a root `.env` before starting (see [Admin CMS](#admin-cms)).

If Docker reports `permission denied` for `/var/run/docker.sock`, add your user
to the `docker` group once and sign back in:

```bash
sudo usermod -aG docker "$USER"
```

### Option B — local tools

Requirements: Go 1.22+, Node 18+, PostgreSQL 16.

```bash
# 1. First time only: create a dev PostgreSQL cluster on port 5433
make db-init

# 2. Install frontend dependencies
cd web && npm install && cd ..

# 3. Run API (:8080) and SPA (:5173) together
make dev
```

Open <http://localhost:5173> (admin at <http://localhost:5173/admin>). Vite proxies
`/api` to the Go server, so the browser stays on one origin during development. The Compose stack only publishes port
`3000`, so it can run alongside the local dev servers.

If you already have PostgreSQL running elsewhere, skip `make db-init`, copy
`backend/.env.example` to `backend/.env`, and point `DATABASE_URL` at your database.
Migrations run automatically when the API starts.

## Configuration

The API reads `backend/.env` and the process environment (environment wins).

| Variable          | Default                                                         | Purpose                                      |
| ----------------- | --------------------------------------------------------------- | -------------------------------------------- |
| `APP_ENV`         | `development`                                                   | Environment label                            |
| `PORT`            | `8080`                                                          | API listen port                              |
| `DATABASE_URL`    | `postgres://portfolio@localhost:5433/portfolio?sslmode=disable` | PostgreSQL connection string                 |
| `ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173`                   | CORS origins (comma separated)               |
| `WEB_DIST`        | unset                                                           | Serve a built SPA from the API (production)  |
| `ADMIN_USERNAME`  | `admin`                                                         | Admin CMS username                           |
| `ADMIN_PASSWORD`  | unset                                                           | Plain password (development only)            |
| `ADMIN_PASSWORD_HASH` | unset                                                       | bcrypt hash (required for production)        |
| `ADMIN_SESSION_TTL` | `12h`                                                         | Admin session lifetime                       |

The frontend uses relative `/api` by default. Set `VITE_API_URL` at build time to
point at another API host.

## API

| Method | Path            | Description                                      |
| ------ | --------------- | ------------------------------------------------ |
| GET    | `/api/health`   | Health check, including database connectivity    |
| GET    | `/api/content`  | Everything the SPA needs in one response         |
| GET    | `/api/profile`  | Hero/about profile                               |
| GET    | `/api/services` | Services grid                                    |
| GET    | `/api/tools`    | Tools strip                                      |
| GET    | `/api/projects` | Portfolio projects                               |
| GET    | `/api/skills`   | Marquee skill list                               |
| GET    | `/api/stats`    | About-section stats                              |
| POST   | `/api/contact`  | Validate and store a contact message             |

### Admin API

All routes below `/api/admin` require the session cookie, except `login` and
`logout`. Mutating requests from a browser must send an allowed `Origin`.

| Method | Path                       | Description                          |
| ------ | -------------------------- | ------------------------------------ |
| POST   | `/api/admin/login`         | Sign in (5 attempts / 15 min / IP)   |
| POST   | `/api/admin/logout`        | Clear the session                    |
| GET    | `/api/admin/me`            | Current session user                 |
| GET    | `/api/admin/overview`      | Content counts and unread messages   |
| GET/POST | `/api/admin/projects`    | List / create projects               |
| PUT/DELETE | `/api/admin/projects/{id}` | Update / delete a project       |
| GET/POST | `/api/admin/services`    | List / create services               |
| PUT/DELETE | `/api/admin/services/{id}` | Update / delete a service       |
| GET/POST | `/api/admin/tools`       | List / create tools                  |
| PUT/DELETE | `/api/admin/tools/{id}`  | Update / delete a tool               |
| GET/POST | `/api/admin/skills`      | List / create skills                 |
| PUT/DELETE | `/api/admin/skills/{id}` | Update / delete a skill              |
| GET/POST | `/api/admin/stats`       | List / create stats                  |
| PUT/DELETE | `/api/admin/stats/{id}`  | Update / delete a stat               |
| GET/PUT  | `/api/admin/profile`     | Read / update the profile            |
| GET      | `/api/admin/messages`    | Contact inbox                        |
| PATCH/DELETE | `/api/admin/messages/{id}` | Mark read / delete a message    |

`POST /api/contact` accepts:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Project enquiry",
  "message": "I would like to discuss a new project."
}
```

It responds with `201` on success, `422` with per-field errors, and `400`/`500`
for malformed bodies or storage failures. Contact submissions are limited to
**5 per IP per 10 minutes** to deter spam.

## Database

Content lives in PostgreSQL and is seeded from the current portfolio:

`profile`, `services`, `tools`, `projects`, `skills`, `stats`, `contact_messages`,
`admin_sessions`.

To change content, update the rows or add a new migration in
`backend/internal/database/migrations/`. Applied migrations are tracked in
`schema_migrations` and never run twice.

```bash
# Inspect stored messages
psql "postgres://portfolio@localhost:5433/portfolio?sslmode=disable" \
  -c "select id, name, email, subject, created_at from contact_messages order by id desc;"

# Rebuild the database from scratch (drops data)
make db-reset && make api
```

## Admin CMS

The admin dashboard lives at `/admin` and lets you edit the profile, projects,
services, tools, skills, stats, and read or delete contact messages.

Credentials come from the environment:

| Variable              | Purpose                                                             |
| --------------------- | ------------------------------------------------------------------- |
| `ADMIN_USERNAME`      | Admin username (default `admin`)                                    |
| `ADMIN_PASSWORD`      | Plain password, **development only**                                |
| `ADMIN_PASSWORD_HASH` | bcrypt hash, required for production and Docker                     |
| `ADMIN_SESSION_TTL`   | Session lifetime (default `12h`)                                    |

Generate a hash:

```bash
cd backend
go run ./cmd/hashpw 'your strong password'
```

For Docker, put the escaped hash in the root `.env` (Compose reads it):

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH='$2a$10$...'
```

The single quotes are required so Compose does not treat `$` in the bcrypt hash
as variable interpolation.

For local development, `backend/.env` may use `ADMIN_PASSWORD` instead. Sessions
are server-side rows in `admin_sessions`; the cookie is `HttpOnly`, `SameSite=Lax`,
and `Secure` when `APP_ENV=production`. Login attempts are rate limited.

## Scripts

| Command        | What it does                                        |
| -------------- | --------------------------------------------------- |
| `make dev`     | API + Vite dev server                               |
| `make api`     | Go API only                                         |
| `make web`     | Vite dev server only                                |
| `make build`   | Compile API and build the SPA                       |
| `make test`    | Go tests                                            |
| `make vet`     | `go vet`                                            |
| `make db-init` | Create/start the local PostgreSQL cluster           |
| `make db-reset`| Drop and recreate the database                      |
| `docker compose up --build` | Full stack in containers                |

## Production notes

- Build the SPA with `npm --prefix web run build`, then either serve `web/dist`
  with nginx or point `WEB_DIST` at it so the Go server serves the SPA and API
  from one port.
- Set `DATABASE_URL` from your platform's secret store; do not ship the dev
  credentials used in `docker-compose.yml`.
- The API sets sensible timeouts and shuts down gracefully on `SIGINT`/`SIGTERM`.
- Docker deployments apply embedded migrations when the API starts. Hosted
  deployments should apply migrations before publishing the new API version.

### Vercel

The repository root is the Vercel project root. `vercel.json` builds the Vite
app from `web/`, serves its static assets, and routes `/api/*` to the Go
Function. The API function runs in Frankfurt alongside the production Neon
database.

After pulling the Vercel Production environment, apply database migrations
from the `backend/` directory before deploying:

```bash
VERCEL_ENV_FILE=../.vercel/.env.production.local go run ./cmd/migrate
```

The public site works without admin credentials. Admin login stays disabled
until a production `ADMIN_PASSWORD_HASH` is configured.

## Migration note

This project was previously a single Next.js app. It has been migrated to
Vite + React with the Go API; the old Next.js files are removed and the design
and content are preserved in the new structure.
