package runtime

import (
	"context"
	"fmt"
	"log/slog"
	"net/http"
	"sync"
	"time"

	"portfolio/backend/internal/config"
	"portfolio/backend/internal/database"
	"portfolio/backend/internal/httpapi"
	"portfolio/backend/internal/store"
)

var (
	initOnce sync.Once
	api      http.Handler
	initErr  error
)

// Handler initializes a database pool and the API router once per warm Vercel
// function instance. Database migrations are run separately before deployment.
func Handler() (http.Handler, error) {
	initOnce.Do(func() {
		cfg := config.Load()
		ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
		defer cancel()

		pool, err := database.ConnectServerless(ctx, cfg.DatabaseURL)
		if err != nil {
			initErr = fmt.Errorf("connect portfolio API to PostgreSQL: %w", err)
			return
		}

		api = httpapi.New(cfg, store.New(pool), slog.Default())
	})
	return api, initErr
}
