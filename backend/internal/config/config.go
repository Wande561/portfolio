package config

import (
	"os"
	"strings"
	"time"
)

// Config holds runtime configuration loaded from environment variables.
type Config struct {
	Env            string
	Port           string
	DatabaseURL    string
	AllowedOrigins []string
	// WebDist optionally points at a built frontend directory that the API
	// serves itself. Leave empty during development (Vite serves the web app).
	WebDist string

	AdminUsername     string
	AdminPassword     string // development convenience; prefer the hash
	AdminPasswordHash string
	SessionTTL        time.Duration
}

func Load() Config {
	return Config{
		Env:               env("APP_ENV", "development"),
		Port:              env("PORT", "8080"),
		DatabaseURL:       env("DATABASE_URL", "postgres://portfolio@localhost:5433/portfolio?sslmode=disable"),
		AllowedOrigins:    splitList(env("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")),
		WebDist:           os.Getenv("WEB_DIST"),
		AdminUsername:     env("ADMIN_USERNAME", "admin"),
		AdminPassword:     os.Getenv("ADMIN_PASSWORD"),
		AdminPasswordHash: os.Getenv("ADMIN_PASSWORD_HASH"),
		SessionTTL:        duration("ADMIN_SESSION_TTL", 12*time.Hour),
	}
}

func env(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

func duration(key string, fallback time.Duration) time.Duration {
	raw := strings.TrimSpace(os.Getenv(key))
	if raw == "" {
		return fallback
	}
	value, err := time.ParseDuration(raw)
	if err != nil || value <= 0 {
		return fallback
	}
	return value
}

func splitList(raw string) []string {
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for _, p := range parts {
		if p = strings.TrimSpace(p); p != "" {
			out = append(out, p)
		}
	}
	return out
}
