package httpapi

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/mail"
	"strings"
	"time"
	"unicode/utf8"

	"portfolio/backend/internal/store"
)

func (a *API) health(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
	defer cancel()

	dbStatus := "up"
	status := http.StatusOK
	overall := "ok"
	if err := a.store.Ping(ctx); err != nil {
		a.log.Error("health check: database unreachable", "err", err)
		dbStatus = "down"
		status = http.StatusServiceUnavailable
		overall = "degraded"
	}

	writeJSON(w, status, map[string]string{
		"status":   overall,
		"database": dbStatus,
	})
}

func (a *API) content(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	content, err := a.store.Content(ctx)
	if err != nil {
		a.log.Error("load content", "err", err)
		writeError(w, http.StatusInternalServerError, "Could not load site content.")
		return
	}
	writeJSON(w, http.StatusOK, content)
}

func (a *API) profile(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "profile", a.store.Profile)
}

func (a *API) services(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "services", a.store.Services)
}

func (a *API) tools(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "tools", a.store.Tools)
}

func (a *API) projects(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "projects", a.store.Projects)
}

func (a *API) skills(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "skills", a.store.Skills)
}

func (a *API) stats(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "stats", a.store.Stats)
}

func respond[T any](a *API,
	w http.ResponseWriter,
	r *http.Request,
	label string,
	load func(context.Context) (T, error),
) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	value, err := load(ctx)
	if err != nil {
		a.log.Error("load "+label, "err", err)
		writeError(w, http.StatusInternalServerError, "Could not load "+label+".")
		return
	}
	writeJSON(w, http.StatusOK, value)
}

func (a *API) createContact(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 64<<10)

	var input struct {
		Name    string `json:"name"`
		Email   string `json:"email"`
		Subject string `json:"subject"`
		Message string `json:"message"`
	}
	if err := decodeJSON(r, &input); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return
	}

	fields := validateContact(input.Name, input.Email, input.Subject, input.Message)
	if len(fields) > 0 {
		writeJSON(w, http.StatusUnprocessableEntity, map[string]any{
			"error":  "Please check the highlighted fields.",
			"fields": fields,
		})
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	msg, err := a.store.CreateContactMessage(ctx, store.ContactInput{
		Name:    strings.TrimSpace(input.Name),
		Email:   strings.TrimSpace(input.Email),
		Subject: strings.TrimSpace(input.Subject),
		Message: strings.TrimSpace(input.Message),
	})
	if err != nil {
		a.log.Error("save contact message", "err", err)
		writeError(w, http.StatusInternalServerError, "Could not send your message. Please try again.")
		return
	}

	writeJSON(w, http.StatusCreated, map[string]any{
		"message": "Thanks for reaching out. I'll get back to you soon.",
		"id":      msg.ID,
	})
}

func validateContact(name, email, subject, message string) map[string]string {
	fields := make(map[string]string)

	switch n := utf8.RuneCountInString(name); {
	case n == 0:
		fields["name"] = "Name is required."
	case n < 2:
		fields["name"] = "Name is too short."
	case n > 100:
		fields["name"] = "Name must be 100 characters or fewer."
	}

	if len(email) == 0 {
		fields["email"] = "Email is required."
	} else if len(email) > 254 {
		fields["email"] = "Email is too long."
	} else if addr, err := mail.ParseAddress(email); err != nil || addr.Address != email {
		fields["email"] = "Enter a valid email address."
	}

	switch n := utf8.RuneCountInString(subject); {
	case n == 0:
		fields["subject"] = "Subject is required."
	case n < 2:
		fields["subject"] = "Subject is too short."
	case n > 150:
		fields["subject"] = "Subject must be 150 characters or fewer."
	}

	switch n := utf8.RuneCountInString(message); {
	case n == 0:
		fields["message"] = "Message is required."
	case n < 10:
		fields["message"] = "Message must be at least 10 characters."
	case n > 5000:
		fields["message"] = "Message must be 5000 characters or fewer."
	}

	return fields
}

func decodeJSON(r *http.Request, dst any) error {
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil {
		return err
	}
	if err := dec.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		return errors.New("request body must contain a single JSON object")
	}
	return nil
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(value); err != nil {
		http.Error(w, "failed to encode response", http.StatusInternalServerError)
	}
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}
