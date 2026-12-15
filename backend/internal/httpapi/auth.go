package httpapi

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"net/http"
	"strings"
	"time"

	"golang.org/x/crypto/bcrypt"

	"portfolio/backend/internal/store"
)

const sessionCookie = "portfolio_admin_session"

type contextKey string

const adminUserKey contextKey = "admin_user"

func hashToken(token string) string {
	sum := sha256.Sum256([]byte(token))
	return hex.EncodeToString(sum[:])
}

func (a *API) authenticate(username, password string) bool {
	if username != a.cfg.AdminUsername {
		return false
	}

	if a.cfg.AdminPasswordHash != "" {
		return bcrypt.CompareHashAndPassword([]byte(a.cfg.AdminPasswordHash), []byte(password)) == nil
	}

	// Plain-text comparison is a development convenience only.
	if a.cfg.Env != "production" && a.cfg.AdminPassword != "" {
		return subtle.ConstantTimeCompare([]byte(password), []byte(a.cfg.AdminPassword)) == 1
	}

	return false
}

func (a *API) login(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 8<<10)

	var input struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}
	if err := decodeJSON(r, &input); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return
	}

	username := strings.TrimSpace(input.Username)
	if username == "" || input.Password == "" {
		writeJSON(w, http.StatusUnprocessableEntity, map[string]any{
			"error":  "Enter your username and password.",
			"fields": map[string]string{"username": "Required.", "password": "Required."},
		})
		return
	}

	if !a.authenticate(username, input.Password) {
		a.log.Warn("admin login failed", "username", username, "remote", r.RemoteAddr)
		writeError(w, http.StatusUnauthorized, "Invalid username or password.")
		return
	}

	token, err := newSessionToken()
	if err != nil {
		a.log.Error("generate session token", "err", err)
		writeError(w, http.StatusInternalServerError, "Could not start a session.")
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	expiresAt := time.Now().Add(a.cfg.SessionTTL)
	if err := a.store.CreateSession(ctx, hashToken(token), username, expiresAt); err != nil {
		a.log.Error("create admin session", "err", err)
		writeError(w, http.StatusInternalServerError, "Could not start a session.")
		return
	}
	_ = a.store.DeleteExpiredSessions(ctx)

	http.SetCookie(w, &http.Cookie{
		Name:     sessionCookie,
		Value:    token,
		Path:     "/",
		HttpOnly: true,
		Secure:   a.cfg.Env == "production",
		SameSite: http.SameSiteLaxMode,
		Expires:  expiresAt,
		MaxAge:   int(a.cfg.SessionTTL.Seconds()),
	})

	writeJSON(w, http.StatusOK, map[string]string{"username": username})
}

func (a *API) logout(w http.ResponseWriter, r *http.Request) {
	if cookie, err := r.Cookie(sessionCookie); err == nil {
		ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
		defer cancel()
		if err := a.store.DeleteSession(ctx, hashToken(cookie.Value)); err != nil {
			a.log.Warn("delete admin session", "err", err)
		}
	}

	http.SetCookie(w, &http.Cookie{
		Name:     sessionCookie,
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		Secure:   a.cfg.Env == "production",
		SameSite: http.SameSiteLaxMode,
		MaxAge:   -1,
	})
	writeJSON(w, http.StatusOK, map[string]string{"status": "signed out"})
}

func (a *API) me(w http.ResponseWriter, r *http.Request) {
	username, _ := r.Context().Value(adminUserKey).(string)
	writeJSON(w, http.StatusOK, map[string]string{"username": username})
}

func (a *API) requireAdmin(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		cookie, err := r.Cookie(sessionCookie)
		if err != nil || cookie.Value == "" {
			writeError(w, http.StatusUnauthorized, "Please sign in.")
			return
		}

		ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
		defer cancel()

		username, err := a.store.SessionUsername(ctx, hashToken(cookie.Value))
		if err != nil {
			if !errors.Is(err, store.ErrSessionNotFound) {
				a.log.Error("look up admin session", "err", err)
			}
			writeError(w, http.StatusUnauthorized, "Your session has expired. Please sign in again.")
			return
		}

		next.ServeHTTP(w, r.WithContext(context.WithValue(r.Context(), adminUserKey, username)))
	})
}

// checkOrigin rejects browser requests from origins we do not trust. Requests
// without an Origin header (curl, server-to-server) are left alone; the session
// cookie is HttpOnly and SameSite=Lax, which blocks cross-site form posts.
func (a *API) checkOrigin(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet, http.MethodHead, http.MethodOptions:
			next.ServeHTTP(w, r)
			return
		}

		origin := r.Header.Get("Origin")
		if origin == "" {
			next.ServeHTTP(w, r)
			return
		}
		for _, allowed := range a.cfg.AllowedOrigins {
			if origin == allowed {
				next.ServeHTTP(w, r)
				return
			}
		}
		writeError(w, http.StatusForbidden, "Origin not allowed.")
	})
}

func newSessionToken() (string, error) {
	raw := make([]byte, 32)
	if _, err := rand.Read(raw); err != nil {
		return "", err
	}
	return base64.RawURLEncoding.EncodeToString(raw), nil
}
