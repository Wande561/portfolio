package httpapi

import (
	"log/slog"
	"net/http"
	"os"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"

	"portfolio/backend/internal/config"
	"portfolio/backend/internal/store"
)

type API struct {
	store          *store.Store
	log            *slog.Logger
	cfg            config.Config
	contactLimiter *rateLimiter
	loginLimiter   *rateLimiter
}

func New(cfg config.Config, st *store.Store, logger *slog.Logger) http.Handler {
	api := &API{
		store:          st,
		log:            logger,
		cfg:            cfg,
		contactLimiter: newRateLimiter(5, 10*time.Minute),
		loginLimiter:   newRateLimiter(5, 15*time.Minute),
	}

	adminDisabled := cfg.AdminPasswordHash == "" && (cfg.Env == "production" || cfg.AdminPassword == "")
	if adminDisabled {
		logger.Warn("admin login is disabled: set ADMIN_PASSWORD_HASH (or ADMIN_PASSWORD in development)")
	}

	r := chi.NewRouter()
	r.Use(middleware.RequestID)
	r.Use(middleware.RealIP)
	r.Use(middleware.Recoverer)
	r.Use(middleware.Timeout(30 * time.Second))
	r.Use(requestLogger(logger))
	if len(cfg.AllowedOrigins) > 0 {
		r.Use(cors.Handler(cors.Options{
			AllowedOrigins: cfg.AllowedOrigins,
			AllowedMethods: []string{
				http.MethodGet, http.MethodPost, http.MethodPut,
				http.MethodPatch, http.MethodDelete, http.MethodOptions,
			},
			AllowedHeaders: []string{"Accept", "Content-Type"},
			MaxAge:         300,
		}))
	}

	r.Route("/api", func(r chi.Router) {
		r.Get("/health", api.health)
		r.Get("/content", api.content)
		r.Get("/profile", api.profile)
		r.Get("/services", api.services)
		r.Get("/tools", api.tools)
		r.Get("/projects", api.projects)
		r.Get("/skills", api.skills)
		r.Get("/stats", api.stats)
		r.With(api.contactLimiter.middleware).Post("/contact", api.createContact)

		r.Route("/admin", func(r chi.Router) {
			r.With(api.loginLimiter.middleware).Post("/login", api.login)
			r.Post("/logout", api.logout)

			r.Group(func(r chi.Router) {
				r.Use(api.requireAdmin)
				r.Use(api.checkOrigin)

				r.Get("/me", api.me)
				r.Get("/overview", api.adminOverview)

				r.Get("/messages", api.adminMessages)
				r.Patch("/messages/{id}", api.adminUpdateMessage)
				r.Delete("/messages/{id}", api.adminDeleteMessage)

				r.Get("/profile", api.adminProfile)
				r.Put("/profile", api.adminUpdateProfile)

				r.Route("/projects", func(r chi.Router) {
					r.Get("/", api.adminListProjects)
					r.Post("/", api.adminCreateProject)
					r.Put("/{id}", api.adminUpdateProject)
					r.Delete("/{id}", api.adminDeleteProject)
				})
				r.Route("/services", func(r chi.Router) {
					r.Get("/", api.adminListServices)
					r.Post("/", api.adminCreateService)
					r.Put("/{id}", api.adminUpdateService)
					r.Delete("/{id}", api.adminDeleteService)
				})
				r.Route("/tools", func(r chi.Router) {
					r.Get("/", api.adminListTools)
					r.Post("/", api.adminCreateTool)
					r.Put("/{id}", api.adminUpdateTool)
					r.Delete("/{id}", api.adminDeleteTool)
				})
				r.Route("/skills", func(r chi.Router) {
					r.Get("/", api.adminListSkills)
					r.Post("/", api.adminCreateSkill)
					r.Put("/{id}", api.adminUpdateSkill)
					r.Delete("/{id}", api.adminDeleteSkill)
				})
				r.Route("/stats", func(r chi.Router) {
					r.Get("/", api.adminListStats)
					r.Post("/", api.adminCreateStat)
					r.Put("/{id}", api.adminUpdateStat)
					r.Delete("/{id}", api.adminDeleteStat)
				})
			})
		})
	})

	if cfg.WebDist != "" {
		if info, err := os.Stat(cfg.WebDist); err == nil && info.IsDir() {
			r.Handle("/*", spaHandler(cfg.WebDist))
		} else {
			logger.Warn("WEB_DIST is set but the directory does not exist", "path", cfg.WebDist)
		}
	}

	r.NotFound(func(w http.ResponseWriter, r *http.Request) {
		writeError(w, http.StatusNotFound, "Not found.")
	})

	return r
}

type statusRecorder struct {
	http.ResponseWriter
	status int
}

func (s *statusRecorder) WriteHeader(code int) {
	s.status = code
	s.ResponseWriter.WriteHeader(code)
}

func requestLogger(log *slog.Logger) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			start := time.Now()
			rec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}
			next.ServeHTTP(rec, r)
			log.Info("request",
				"method", r.Method,
				"path", r.URL.Path,
				"status", rec.status,
				"duration_ms", time.Since(start).Milliseconds(),
				"request_id", middleware.GetReqID(r.Context()),
			)
		})
	}
}
