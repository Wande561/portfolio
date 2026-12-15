# Portfolio — Go API + React SPA + PostgreSQL
#
# Common workflows:
#   make db-init     # first time: create and start a local PostgreSQL cluster
#   make api         # run the Go API on :8080
#   make web         # run the Vite dev server on :5173
#   make dev         # run both together
#   make build       # typecheck + build the SPA and compile the API

GO         ?= $(shell command -v go 2>/dev/null || echo $(HOME)/.local/go/bin/go)
PG_BIN     ?= /usr/lib/postgresql/16/bin
DB_PORT    ?= 5433
DB_SOCKET  ?= /tmp
DB_NAME    ?= portfolio
DB_USER    ?= portfolio
DATA_DIR   ?= $(HOME)/.local/share/portfolio/pgdata
DATABASE_URL ?= postgres://$(DB_USER)@localhost:$(DB_PORT)/$(DB_NAME)?sslmode=disable

.PHONY: help api web dev build test fmt vet db-init db-start db-stop db-reset docker-up docker-down docker-logs

help:
	@echo "api        Run the Go API (http://localhost:8080)"
	@echo "web        Run the Vite dev server (http://localhost:5173)"
	@echo "dev        Run API and web together"
	@echo "build      Build the web app and compile the API"
	@echo "test       Run Go tests"
	@echo "db-init    Create + start the local PostgreSQL cluster"
	@echo "db-start   Start the local PostgreSQL cluster"
	@echo "db-stop    Stop the local PostgreSQL cluster"
	@echo "db-reset   Drop and recreate the database (migrations re-run on next API start)"
	@echo "docker-up  Run the whole stack with Docker Compose"

api:
	cd backend && DATABASE_URL="$(DATABASE_URL)" $(GO) run ./cmd/api

web:
	cd web && npm run dev

dev:
	@trap 'kill 0' INT TERM EXIT; \
	(cd backend && DATABASE_URL="$(DATABASE_URL)" $(GO) run ./cmd/api) & \
	(cd web && npm run dev) & \
	wait

build:
	cd backend && $(GO) build -o bin/api ./cmd/api
	cd web && npm run build

test:
	cd backend && $(GO) test ./...

fmt:
	cd backend && $(GO) fmt ./...

vet:
	cd backend && $(GO) vet ./...

db-init:
	@if [ ! -d "$(DATA_DIR)" ]; then \
		$(PG_BIN)/initdb -D "$(DATA_DIR)" -U $(DB_USER) --auth=trust --encoding=UTF8 --locale=C.UTF-8; \
	fi
	@$(MAKE) db-start
	@$(PG_BIN)/createdb -h 127.0.0.1 -p $(DB_PORT) -U $(DB_USER) $(DB_NAME) 2>/dev/null || true

db-start:
	@$(PG_BIN)/pg_ctl -D "$(DATA_DIR)" status >/dev/null 2>&1 || \
		$(PG_BIN)/pg_ctl -D "$(DATA_DIR)" -l "$(DATA_DIR)/../postgres.log" \
			-o "-p $(DB_PORT) -k $(DB_SOCKET)" start

db-stop:
	@$(PG_BIN)/pg_ctl -D "$(DATA_DIR)" stop || true

db-reset:
	@$(PG_BIN)/dropdb -h 127.0.0.1 -p $(DB_PORT) -U $(DB_USER) --if-exists --force $(DB_NAME)
	@$(PG_BIN)/createdb -h 127.0.0.1 -p $(DB_PORT) -U $(DB_USER) $(DB_NAME)

docker-up:
	docker compose up --build

docker-down:
	docker compose down

docker-logs:
	docker compose logs -f
