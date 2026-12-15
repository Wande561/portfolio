package main

import (
	"context"
	"fmt"
	"os"
	"strings"
	"time"

	"github.com/joho/godotenv"

	"portfolio/backend/internal/database"
)

func main() {
	if envFile := strings.TrimSpace(os.Getenv("VERCEL_ENV_FILE")); envFile != "" {
		if err := godotenv.Load(envFile); err != nil {
			fail("could not load the Vercel production environment file")
		}
	}
	if strings.TrimSpace(os.Getenv("DATABASE_URL")) == "" {
		fail("DATABASE_URL must be available in the environment")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()

	pool, err := database.Connect(ctx, os.Getenv("DATABASE_URL"))
	if err != nil {
		fail("could not connect to the configured PostgreSQL database")
	}
	defer pool.Close()

	if err := database.Migrate(ctx, pool); err != nil {
		fail("could not apply the portfolio database migrations")
	}
	fmt.Println("Portfolio database migrations completed.")
}

func fail(message string) {
	fmt.Fprintln(os.Stderr, message)
	os.Exit(1)
}
