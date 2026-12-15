package httpapi

import (
	"context"
	"errors"
	"net/http"
	"net/mail"
	"regexp"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/go-chi/chi/v5"

	"portfolio/backend/internal/store"
)

var (
	slugPattern = regexp.MustCompile(`^[a-z0-9]+(?:-[a-z0-9]+)*$`)
	hexPattern  = regexp.MustCompile(`^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$`)
)

var (
	serviceIcons   = map[string]bool{"Code2": true, "Database": true, "Globe": true, "Smartphone": true, "Cloud": true, "Palette": true}
	serviceAccents = map[string]bool{"primary": true, "secondary": true, "chart-3": true, "chart-4": true, "chart-5": true}
)

func requireText(fields map[string]string, key, label, value string, min, max int) string {
	value = strings.TrimSpace(value)
	n := utf8.RuneCountInString(value)
	switch {
	case n == 0:
		fields[key] = label + " is required."
	case n < min:
		fields[key] = label + " is too short."
	case n > max:
		fields[key] = label + " must be " + strconv.Itoa(max) + " characters or fewer."
	}
	return value
}

func optionalText(fields map[string]string, key, label, value string, max int) string {
	value = strings.TrimSpace(value)
	if utf8.RuneCountInString(value) > max {
		fields[key] = label + " must be " + strconv.Itoa(max) + " characters or fewer."
	}
	return value
}

func validAsset(s string) bool {
	return strings.HasPrefix(s, "/") || strings.HasPrefix(s, "http://") || strings.HasPrefix(s, "https://")
}

func validLink(s string) bool {
	return s == "" || s == "#" || validAsset(s) || strings.HasPrefix(s, "mailto:")
}

func parseID(r *http.Request) (int64, bool) {
	id, err := strconv.ParseInt(chi.URLParam(r, "id"), 10, 64)
	return id, err == nil && id > 0
}

func (a *API) storeError(w http.ResponseWriter, err error, label string) {
	switch {
	case errors.Is(err, store.ErrNotFound):
		writeError(w, http.StatusNotFound, label+" not found.")
	case errors.Is(err, store.ErrConflict):
		writeError(w, http.StatusConflict, "That value is already in use.")
	default:
		a.log.Error("admin "+strings.ToLower(label), "err", err)
		writeError(w, http.StatusInternalServerError, "Could not save "+strings.ToLower(label)+".")
	}
}

func validationFailed(w http.ResponseWriter, fields map[string]string) {
	writeJSON(w, http.StatusUnprocessableEntity, map[string]any{
		"error":  "Please check the highlighted fields.",
		"fields": fields,
	})
}

// ---- overview ----

func (a *API) adminOverview(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	overview, err := a.store.Overview(ctx)
	if err != nil {
		a.storeError(w, err, "Overview")
		return
	}
	writeJSON(w, http.StatusOK, overview)
}

// ---- projects ----

func (a *API) adminListProjects(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "projects", a.store.Projects)
}

func projectInputFrom(r *http.Request, w http.ResponseWriter) (store.ProjectInput, bool) {
	var in store.ProjectInput
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return in, false
	}

	fields := make(map[string]string)
	in.Slug = strings.ToLower(strings.TrimSpace(in.Slug))
	if !slugPattern.MatchString(in.Slug) {
		fields["slug"] = "Use lowercase letters, numbers, and hyphens."
	} else if len(in.Slug) > 80 {
		fields["slug"] = "Slug must be 80 characters or fewer."
	}
	in.Title = requireText(fields, "title", "Title", in.Title, 2, 120)
	in.Description = requireText(fields, "description", "Description", in.Description, 10, 600)
	in.ImageURL = requireText(fields, "imageUrl", "Image URL", in.ImageURL, 1, 300)
	if in.ImageURL != "" && !validAsset(in.ImageURL) {
		fields["imageUrl"] = "Use a path like /image.jpg or an http(s) URL."
	}
	in.LiveURL = optionalText(fields, "liveUrl", "Live URL", in.LiveURL, 300)
	if !validLink(in.LiveURL) {
		fields["liveUrl"] = "Use a path, an http(s) URL, mailto:, or #."
	}
	in.GithubURL = optionalText(fields, "githubUrl", "GitHub URL", in.GithubURL, 300)
	if !validLink(in.GithubURL) {
		fields["githubUrl"] = "Use a path, an http(s) URL, mailto:, or #."
	}
	in.VideoURL = optionalText(fields, "videoUrl", "Video URL", in.VideoURL, 500)
	if in.VideoURL != "" && !validAsset(in.VideoURL) {
		fields["videoUrl"] = "Use a path or an http(s) URL."
	}

	tags := make([]string, 0, len(in.Tags))
	seen := make(map[string]bool)
	for _, tag := range in.Tags {
		tag = strings.TrimSpace(tag)
		if tag == "" || seen[tag] {
			continue
		}
		if utf8.RuneCountInString(tag) > 30 {
			fields["tags"] = "Each tag must be 30 characters or fewer."
			break
		}
		seen[tag] = true
		tags = append(tags, tag)
	}
	if len(tags) > 8 {
		fields["tags"] = "Use at most 8 tags."
	}
	in.Tags = tags

	if in.SortOrder < 0 || in.SortOrder > 10000 {
		fields["sortOrder"] = "Sort order must be between 0 and 10000."
	}

	if len(fields) > 0 {
		validationFailed(w, fields)
		return in, false
	}
	return in, true
}

func (a *API) adminCreateProject(w http.ResponseWriter, r *http.Request) {
	in, ok := projectInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	project, err := a.store.CreateProject(ctx, in)
	if err != nil {
		a.storeError(w, err, "Project")
		return
	}
	writeJSON(w, http.StatusCreated, project)
}

func (a *API) adminUpdateProject(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "Invalid project id.")
		return
	}
	in, ok := projectInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	project, err := a.store.UpdateProject(ctx, id, in)
	if err != nil {
		a.storeError(w, err, "Project")
		return
	}
	writeJSON(w, http.StatusOK, project)
}

func (a *API) adminDeleteProject(w http.ResponseWriter, r *http.Request) {
	a.deleteEntity(w, r, "Project", a.store.DeleteProject)
}

// ---- services ----

func (a *API) adminListServices(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "services", a.store.Services)
}

func serviceInputFrom(r *http.Request, w http.ResponseWriter) (store.ServiceInput, bool) {
	var in store.ServiceInput
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return in, false
	}
	fields := make(map[string]string)
	in.Icon = strings.TrimSpace(in.Icon)
	if !serviceIcons[in.Icon] {
		fields["icon"] = "Choose one of the available icons."
	}
	in.Title = requireText(fields, "title", "Title", in.Title, 2, 100)
	in.Description = requireText(fields, "description", "Description", in.Description, 10, 400)
	in.Accent = strings.TrimSpace(in.Accent)
	if !serviceAccents[in.Accent] {
		fields["accent"] = "Choose one of the available accents."
	}
	if in.SortOrder < 0 || in.SortOrder > 10000 {
		fields["sortOrder"] = "Sort order must be between 0 and 10000."
	}
	if len(fields) > 0 {
		validationFailed(w, fields)
		return in, false
	}
	return in, true
}

func (a *API) adminCreateService(w http.ResponseWriter, r *http.Request) {
	in, ok := serviceInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	service, err := a.store.CreateService(ctx, in)
	if err != nil {
		a.storeError(w, err, "Service")
		return
	}
	writeJSON(w, http.StatusCreated, service)
}

func (a *API) adminUpdateService(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "Invalid service id.")
		return
	}
	in, ok := serviceInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	service, err := a.store.UpdateService(ctx, id, in)
	if err != nil {
		a.storeError(w, err, "Service")
		return
	}
	writeJSON(w, http.StatusOK, service)
}

func (a *API) adminDeleteService(w http.ResponseWriter, r *http.Request) {
	a.deleteEntity(w, r, "Service", a.store.DeleteService)
}

// ---- tools ----

func (a *API) adminListTools(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "tools", a.store.Tools)
}

func toolInputFrom(r *http.Request, w http.ResponseWriter) (store.ToolInput, bool) {
	var in store.ToolInput
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return in, false
	}
	fields := make(map[string]string)
	in.Name = requireText(fields, "name", "Name", in.Name, 1, 40)
	in.Color = strings.TrimSpace(in.Color)
	if !hexPattern.MatchString(in.Color) {
		fields["color"] = "Use a hex color such as #61DAFB."
	}
	in.Letter = requireText(fields, "letter", "Letter", in.Letter, 1, 3)
	if in.TextColor != nil {
		text := strings.TrimSpace(*in.TextColor)
		switch {
		case text == "":
			in.TextColor = nil
		case text == "white" || text == "black" || hexPattern.MatchString(text):
			in.TextColor = &text
		default:
			fields["textColor"] = "Use white, black, or a hex color."
		}
	}
	if in.SortOrder < 0 || in.SortOrder > 10000 {
		fields["sortOrder"] = "Sort order must be between 0 and 10000."
	}
	if len(fields) > 0 {
		validationFailed(w, fields)
		return in, false
	}
	return in, true
}

func (a *API) adminCreateTool(w http.ResponseWriter, r *http.Request) {
	in, ok := toolInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	tool, err := a.store.CreateTool(ctx, in)
	if err != nil {
		a.storeError(w, err, "Tool")
		return
	}
	writeJSON(w, http.StatusCreated, tool)
}

func (a *API) adminUpdateTool(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "Invalid tool id.")
		return
	}
	in, ok := toolInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	tool, err := a.store.UpdateTool(ctx, id, in)
	if err != nil {
		a.storeError(w, err, "Tool")
		return
	}
	writeJSON(w, http.StatusOK, tool)
}

func (a *API) adminDeleteTool(w http.ResponseWriter, r *http.Request) {
	a.deleteEntity(w, r, "Tool", a.store.DeleteTool)
}

// ---- skills ----

func (a *API) adminListSkills(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "skills", a.store.Skills)
}

func (a *API) adminCreateSkill(w http.ResponseWriter, r *http.Request) {
	var in store.SkillInput
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return
	}
	fields := make(map[string]string)
	in.Name = requireText(fields, "name", "Name", in.Name, 2, 60)
	if in.SortOrder < 0 || in.SortOrder > 10000 {
		fields["sortOrder"] = "Sort order must be between 0 and 10000."
	}
	if len(fields) > 0 {
		validationFailed(w, fields)
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()
	skill, err := a.store.CreateSkill(ctx, in)
	if err != nil {
		a.storeError(w, err, "Skill")
		return
	}
	writeJSON(w, http.StatusCreated, skill)
}

func (a *API) adminUpdateSkill(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "Invalid skill id.")
		return
	}
	var in store.SkillInput
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return
	}
	fields := make(map[string]string)
	in.Name = requireText(fields, "name", "Name", in.Name, 2, 60)
	if in.SortOrder < 0 || in.SortOrder > 10000 {
		fields["sortOrder"] = "Sort order must be between 0 and 10000."
	}
	if len(fields) > 0 {
		validationFailed(w, fields)
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()
	skill, err := a.store.UpdateSkill(ctx, id, in)
	if err != nil {
		a.storeError(w, err, "Skill")
		return
	}
	writeJSON(w, http.StatusOK, skill)
}

func (a *API) adminDeleteSkill(w http.ResponseWriter, r *http.Request) {
	a.deleteEntity(w, r, "Skill", a.store.DeleteSkill)
}

// ---- stats ----

func (a *API) adminListStats(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "stats", a.store.Stats)
}

func statInputFrom(r *http.Request, w http.ResponseWriter) (store.StatInput, bool) {
	var in store.StatInput
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return in, false
	}
	fields := make(map[string]string)
	in.Value = requireText(fields, "value", "Value", in.Value, 1, 20)
	in.Label = requireText(fields, "label", "Label", in.Label, 2, 60)
	if in.SortOrder < 0 || in.SortOrder > 10000 {
		fields["sortOrder"] = "Sort order must be between 0 and 10000."
	}
	if len(fields) > 0 {
		validationFailed(w, fields)
		return in, false
	}
	return in, true
}

func (a *API) adminCreateStat(w http.ResponseWriter, r *http.Request) {
	in, ok := statInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()
	stat, err := a.store.CreateStat(ctx, in)
	if err != nil {
		a.storeError(w, err, "Stat")
		return
	}
	writeJSON(w, http.StatusCreated, stat)
}

func (a *API) adminUpdateStat(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "Invalid stat id.")
		return
	}
	in, ok := statInputFrom(r, w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()
	stat, err := a.store.UpdateStat(ctx, id, in)
	if err != nil {
		a.storeError(w, err, "Stat")
		return
	}
	writeJSON(w, http.StatusOK, stat)
}

func (a *API) adminDeleteStat(w http.ResponseWriter, r *http.Request) {
	a.deleteEntity(w, r, "Stat", a.store.DeleteStat)
}

// ---- shared delete ----

func (a *API) deleteEntity(w http.ResponseWriter, r *http.Request, label string, remove func(context.Context, int64) error) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "Invalid "+strings.ToLower(label)+" id.")
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	if err := remove(ctx, id); err != nil {
		a.storeError(w, err, label)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

// ---- profile ----

func (a *API) adminProfile(w http.ResponseWriter, r *http.Request) {
	respond(a, w, r, "profile", a.store.Profile)
}

func (a *API) adminUpdateProfile(w http.ResponseWriter, r *http.Request) {
	var in store.Profile
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return
	}

	fields := make(map[string]string)
	in.Name = requireText(fields, "name", "Name", in.Name, 2, 100)
	in.Role = requireText(fields, "role", "Role", in.Role, 2, 100)
	in.Tagline = requireText(fields, "tagline", "Tagline", in.Tagline, 2, 150)
	in.HeroIntro = requireText(fields, "heroIntro", "Hero intro", in.HeroIntro, 10, 500)
	in.Bio = requireText(fields, "bio", "Bio", in.Bio, 10, 2000)
	in.Education = optionalText(fields, "education", "Education", in.Education, 150)
	in.School = optionalText(fields, "school", "School", in.School, 150)
	in.Location = requireText(fields, "location", "Location", in.Location, 2, 100)
	in.Phone = requireText(fields, "phone", "Phone", in.Phone, 5, 40)

	in.Email = strings.TrimSpace(in.Email)
	if addr, err := mail.ParseAddress(in.Email); err != nil || addr.Address != in.Email {
		fields["email"] = "Enter a valid email address."
	}

	for key, value := range map[string]*string{
		"avatarHero":  &in.AvatarHero,
		"avatarAbout": &in.AvatarAbout,
		"resumeUrl":   &in.ResumeURL,
	} {
		*value = strings.TrimSpace(*value)
		if !validAsset(*value) {
			fields[key] = "Use a path like /file.pdf or an http(s) URL."
		}
	}

	if len(fields) > 0 {
		validationFailed(w, fields)
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()
	profile, err := a.store.UpdateProfile(ctx, in)
	if err != nil {
		a.storeError(w, err, "Profile")
		return
	}
	writeJSON(w, http.StatusOK, profile)
}

// ---- messages ----

func (a *API) adminMessages(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	messages, err := a.store.Messages(ctx)
	if err != nil {
		a.storeError(w, err, "Messages")
		return
	}
	writeJSON(w, http.StatusOK, messages)
}

func (a *API) adminUpdateMessage(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "Invalid message id.")
		return
	}
	var in struct {
		Read bool `json:"read"`
	}
	if err := decodeJSON(r, &in); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body.")
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()
	message, err := a.store.SetMessageRead(ctx, id, in.Read)
	if err != nil {
		a.storeError(w, err, "Message")
		return
	}
	writeJSON(w, http.StatusOK, message)
}

func (a *API) adminDeleteMessage(w http.ResponseWriter, r *http.Request) {
	a.deleteEntity(w, r, "Message", a.store.DeleteMessage)
}
