# Hip-Hop Deconstructor

Hip-Hop Deconstructor is an end-to-end platform for exploring the lyrical craftsmanship of classic and contemporary hip-hop. The project expands an earlier static experience into a full-stack application featuring synchronized lyrics, rhyme-scheme visualizations, collaborative annotations, and data-rich analytics surfaced across responsive web experiences.

## Purpose

- **For listeners** – Discover deep lyric breakdowns, live rhyme highlighting, waveform-aided playback, and curated album journeys.
- **For creators** – Upload tracks and lyrics, run automated rhyme and cadence analysis, and invite collaborators to annotate verses in real time.
- **For curators** – Manage catalog metadata, approve community submissions, and track engagement metrics via an admin dashboard.

## Tech Stack

### Backend (Go + PostgreSQL)
- **Language & Runtime:** Go 1.21+
- **Web Framework:** Gin for REST APIs and WebSocket endpoints
- **ORM:** GORM with PostgreSQL driver and connection pooling
- **Authentication:** JWT access tokens with refresh-token rotation
- **Documentation:** OpenAPI/Swagger generation for REST surface
- **Streaming & Realtime:** WebSockets for lyric sync, analytics fan-out, and annotation sessions
- **Testing:** Go test/Viper + Testify for unit coverage (planned)
- **Containerization:** Docker Compose for API + PostgreSQL development environments

### Frontend
- **Landing Site:** Next.js 14 (App Router) + TypeScript + Tailwind CSS for marketing/SEO surface
- **Main Application:** Vue 3 (Composition API) + Vite + TypeScript
- **State Management:** Pinia stores with persisted auth/session state
- **Routing:** Vue Router for dashboard/player/admin navigation
- **Styling:** Tailwind CSS with custom design tokens
- **Audio Tooling:** wavesurfer.js for waveform rendering and transport controls
- **Realtime:** Native WebSocket clients for sync updates
- **Type Sharing:** `shared/types.ts` delivers generated DTO interfaces across frontends and backend clients

### Tooling & Operations
- **CI/CD:** GitHub Actions (planned) for lint/test/build pipelines
- **Reverse Proxy:** Nginx configuration for multi-service deployment (planned)
- **Monitoring:** Sentry + performance telemetry integrations (planned)
- **Rate Limiting:** Gin middleware + Redis cache layer (planned)

## Repository Layout

```
Hip-Hop-Deconstructed/
├── backend/                # Go API gateway, services, migrations
│   ├── cmd/server/         # Application entry point
│   ├── internal/           # Config, DB, HTTP handlers, services
│   └── go.mod              # Go module definition
├── frontend/
│   ├── nextjs-landing/     # Marketing/SEO surface (Next.js 14)
│   └── vue-app/            # Core user experience (Vue 3 + Tailwind)
├── shared/                 # Cross-project TypeScript definitions
│   └── types.ts
└── README.md
```

## Core Feature Roadmap

1. **Authentication & Profiles:** Email-based registration, JWT auth, profile editing, and OAuth provider integrations.
2. **Catalog Management:** CRUD workflows for albums, tracks, lyrics, analysis entries, and media uploads.
3. **Interactive Player:** Waveform visualization, lyric follow-along, rhyme scheme toggle, and playback history tracking.
4. **Analytics Dashboards:** Visualizations for user engagement, rhyme-complexity metrics, BPM/key detection, and trending annotations.
5. **Collaborative Annotation:** Multi-user lyric annotation with presence indicators and moderator tools.
6. **Export & Integrations:** PDF/JSON exports, social sharing hooks, and automation webhooks.
7. **Performance & Monitoring:** Rate limiting, caching, Sentry integration, and real-time observability dashboards.

## Getting Started

### Prerequisites
- Go 1.21 or newer
- Node.js 20+
- npm, pnpm, or yarn
- PostgreSQL 14+
- Docker (optional but recommended for local database)

### Backend
```bash
cd backend
cp .env.example .env   # create and customize environment values
go mod tidy            # fetch dependencies (requires network access to gorm.io)
go run ./cmd/server
```

### Vue Application
```bash
cd frontend/vue-app
npm install
npm run dev
# available at http://localhost:5173
```

### Next.js Landing Page
```bash
cd frontend/nextjs-landing
npm install
npm run dev
# available at http://localhost:3000
```

### Dockerized Development (planned)
A top-level `docker-compose.yml` will orchestrate the API, PostgreSQL, and reverse proxy for cohesive local development. Pending addition alongside environment templates.

## Environment Configuration (example)

```
APP_ENV=development
APP_PORT=8080
JWT_SECRET=replace-with-strong-secret
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=hiphop
DB_USER=hiphop
DB_PASSWORD=hiphop
DB_SSLMODE=disable
DB_MAX_IDLE_CONNS=5
DB_MAX_OPEN_CONNS=25
DB_CONN_MAX_LIFETIME=5m
```

## Contributing

- Use feature branches and conventional commits.
- Run `go test ./...` and frontend lint/unit suites before pushing.
- Keep shared DTOs in `shared/types.ts` aligned with Go API responses.
- Document new endpoints via OpenAPI spec updates.

## Status

The repository currently contains scaffolding for the Go backend (config loading, DB connection, health routes), the Vue application shell, the Next.js landing experience, and shared TypeScript contracts. Upcoming work includes database migrations, auth flows, admin dashboards, real-time lyric sync, advanced analytics, and deployment automation.
