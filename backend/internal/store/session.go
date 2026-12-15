package store

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5"
)

var ErrSessionNotFound = errors.New("session not found")

func (s *Store) CreateSession(ctx context.Context, tokenHash, username string, expiresAt time.Time) error {
	_, err := s.db.Exec(ctx, `
		INSERT INTO admin_sessions (token_hash, username, expires_at)
		VALUES ($1, $2, $3)`,
		tokenHash, username, expiresAt,
	)
	if err != nil {
		return fmt.Errorf("create session: %w", err)
	}
	return nil
}

func (s *Store) SessionUsername(ctx context.Context, tokenHash string) (string, error) {
	var username string
	err := s.db.QueryRow(ctx, `
		SELECT username FROM admin_sessions
		WHERE token_hash = $1 AND expires_at > now()`,
		tokenHash,
	).Scan(&username)
	if errors.Is(err, pgx.ErrNoRows) {
		return "", ErrSessionNotFound
	}
	if err != nil {
		return "", fmt.Errorf("look up session: %w", err)
	}
	return username, nil
}

func (s *Store) DeleteSession(ctx context.Context, tokenHash string) error {
	_, err := s.db.Exec(ctx, `DELETE FROM admin_sessions WHERE token_hash = $1`, tokenHash)
	if err != nil {
		return fmt.Errorf("delete session: %w", err)
	}
	return nil
}

func (s *Store) DeleteExpiredSessions(ctx context.Context) error {
	_, err := s.db.Exec(ctx, `DELETE FROM admin_sessions WHERE expires_at <= now()`)
	if err != nil {
		return fmt.Errorf("delete expired sessions: %w", err)
	}
	return nil
}
