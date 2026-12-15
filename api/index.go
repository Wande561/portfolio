package handler

import (
	"net/http"
	"strings"

	portfolioruntime "portfolio/backend/runtime"
)

// Handler sends every /api/* request through the existing Go API router. The
// Vercel rewrite provides the original API suffix in the __route query value.
func Handler(w http.ResponseWriter, r *http.Request) {
	route := strings.Trim(strings.TrimSpace(r.URL.Query().Get("__route")), "/")
	if route == "" {
		http.NotFound(w, r)
		return
	}

	query := r.URL.Query()
	query.Del("__route")
	r.URL.Path = "/api/" + route
	r.URL.RawPath = ""
	r.URL.RawQuery = query.Encode()

	api, err := portfolioruntime.Handler()
	if err != nil {
		http.Error(w, "The API is temporarily unavailable.", http.StatusServiceUnavailable)
		return
	}
	api.ServeHTTP(w, r)
}
