package store

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
)

var (
	ErrNotFound = errors.New("not found")
	ErrConflict = errors.New("already exists")
)

func mapWriteError(err error) error {
	if errors.Is(err, pgx.ErrNoRows) {
		return ErrNotFound
	}
	var pgErr *pgconn.PgError
	if errors.As(err, &pgErr) && pgErr.Code == "23505" {
		return ErrConflict
	}
	return err
}

type ProjectInput struct {
	Slug        string   `json:"slug"`
	Title       string   `json:"title"`
	Description string   `json:"description"`
	ImageURL    string   `json:"imageUrl"`
	LiveURL     string   `json:"liveUrl"`
	GithubURL   string   `json:"githubUrl"`
	VideoURL    string   `json:"videoUrl"`
	Tags        []string `json:"tags"`
	SortOrder   int      `json:"sortOrder"`
}

type ServiceInput struct {
	Icon        string `json:"icon"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Accent      string `json:"accent"`
	SortOrder   int    `json:"sortOrder"`
}

type ToolInput struct {
	Name      string  `json:"name"`
	Color     string  `json:"color"`
	Letter    string  `json:"letter"`
	TextColor *string `json:"textColor"`
	SortOrder int     `json:"sortOrder"`
}

type SkillInput struct {
	Name      string `json:"name"`
	SortOrder int    `json:"sortOrder"`
}

type StatInput struct {
	Value     string `json:"value"`
	Label     string `json:"label"`
	SortOrder int    `json:"sortOrder"`
}

type Overview struct {
	Projects       int `json:"projects"`
	Services       int `json:"services"`
	Tools          int `json:"tools"`
	Skills         int `json:"skills"`
	Stats          int `json:"stats"`
	Messages       int `json:"messages"`
	UnreadMessages int `json:"unreadMessages"`
}

func (s *Store) CreateProject(ctx context.Context, in ProjectInput) (Project, error) {
	var p Project
	err := s.db.QueryRow(ctx, `
		INSERT INTO projects (slug, title, description, image_url, live_url, github_url, video_url, tags, sort_order)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
		RETURNING id, slug, title, description, image_url, live_url, github_url, video_url, tags`,
		in.Slug, in.Title, in.Description, in.ImageURL, in.LiveURL, in.GithubURL, in.VideoURL, in.Tags, in.SortOrder,
	).Scan(&p.ID, &p.Slug, &p.Title, &p.Description, &p.ImageURL, &p.LiveURL, &p.GithubURL, &p.VideoURL, &p.Tags)
	if err != nil {
		return Project{}, fmt.Errorf("create project: %w", mapWriteError(err))
	}
	return p, nil
}

func (s *Store) UpdateProject(ctx context.Context, id int64, in ProjectInput) (Project, error) {
	var p Project
	err := s.db.QueryRow(ctx, `
		UPDATE projects
		SET slug = $2, title = $3, description = $4, image_url = $5,
		    live_url = $6, github_url = $7, video_url = $8, tags = $9, sort_order = $10
		WHERE id = $1
		RETURNING id, slug, title, description, image_url, live_url, github_url, video_url, tags`,
		id, in.Slug, in.Title, in.Description, in.ImageURL, in.LiveURL, in.GithubURL, in.VideoURL, in.Tags, in.SortOrder,
	).Scan(&p.ID, &p.Slug, &p.Title, &p.Description, &p.ImageURL, &p.LiveURL, &p.GithubURL, &p.VideoURL, &p.Tags)
	if err != nil {
		return Project{}, fmt.Errorf("update project: %w", mapWriteError(err))
	}
	return p, nil
}

func (s *Store) DeleteProject(ctx context.Context, id int64) error {
	return s.deleteByID(ctx, "projects", id)
}

func (s *Store) CreateService(ctx context.Context, in ServiceInput) (Service, error) {
	var svc Service
	err := s.db.QueryRow(ctx, `
		INSERT INTO services (icon, title, description, accent, sort_order)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, icon, title, description, accent`,
		in.Icon, in.Title, in.Description, in.Accent, in.SortOrder,
	).Scan(&svc.ID, &svc.Icon, &svc.Title, &svc.Description, &svc.Accent)
	if err != nil {
		return Service{}, fmt.Errorf("create service: %w", mapWriteError(err))
	}
	return svc, nil
}

func (s *Store) UpdateService(ctx context.Context, id int64, in ServiceInput) (Service, error) {
	var svc Service
	err := s.db.QueryRow(ctx, `
		UPDATE services
		SET icon = $2, title = $3, description = $4, accent = $5, sort_order = $6
		WHERE id = $1
		RETURNING id, icon, title, description, accent`,
		id, in.Icon, in.Title, in.Description, in.Accent, in.SortOrder,
	).Scan(&svc.ID, &svc.Icon, &svc.Title, &svc.Description, &svc.Accent)
	if err != nil {
		return Service{}, fmt.Errorf("update service: %w", mapWriteError(err))
	}
	return svc, nil
}

func (s *Store) DeleteService(ctx context.Context, id int64) error {
	return s.deleteByID(ctx, "services", id)
}

func (s *Store) CreateTool(ctx context.Context, in ToolInput) (Tool, error) {
	var tool Tool
	err := s.db.QueryRow(ctx, `
		INSERT INTO tools (name, color, letter, text_color, sort_order)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, name, color, letter, text_color`,
		in.Name, in.Color, in.Letter, in.TextColor, in.SortOrder,
	).Scan(&tool.ID, &tool.Name, &tool.Color, &tool.Letter, &tool.TextColor)
	if err != nil {
		return Tool{}, fmt.Errorf("create tool: %w", mapWriteError(err))
	}
	return tool, nil
}

func (s *Store) UpdateTool(ctx context.Context, id int64, in ToolInput) (Tool, error) {
	var tool Tool
	err := s.db.QueryRow(ctx, `
		UPDATE tools
		SET name = $2, color = $3, letter = $4, text_color = $5, sort_order = $6
		WHERE id = $1
		RETURNING id, name, color, letter, text_color`,
		id, in.Name, in.Color, in.Letter, in.TextColor, in.SortOrder,
	).Scan(&tool.ID, &tool.Name, &tool.Color, &tool.Letter, &tool.TextColor)
	if err != nil {
		return Tool{}, fmt.Errorf("update tool: %w", mapWriteError(err))
	}
	return tool, nil
}

func (s *Store) DeleteTool(ctx context.Context, id int64) error {
	return s.deleteByID(ctx, "tools", id)
}

func (s *Store) CreateSkill(ctx context.Context, in SkillInput) (Skill, error) {
	var skill Skill
	err := s.db.QueryRow(ctx, `
		INSERT INTO skills (name, sort_order) VALUES ($1, $2)
		RETURNING id, name`,
		in.Name, in.SortOrder,
	).Scan(&skill.ID, &skill.Name)
	if err != nil {
		return Skill{}, fmt.Errorf("create skill: %w", mapWriteError(err))
	}
	return skill, nil
}

func (s *Store) UpdateSkill(ctx context.Context, id int64, in SkillInput) (Skill, error) {
	var skill Skill
	err := s.db.QueryRow(ctx, `
		UPDATE skills SET name = $2, sort_order = $3
		WHERE id = $1
		RETURNING id, name`,
		id, in.Name, in.SortOrder,
	).Scan(&skill.ID, &skill.Name)
	if err != nil {
		return Skill{}, fmt.Errorf("update skill: %w", mapWriteError(err))
	}
	return skill, nil
}

func (s *Store) DeleteSkill(ctx context.Context, id int64) error {
	return s.deleteByID(ctx, "skills", id)
}

func (s *Store) CreateStat(ctx context.Context, in StatInput) (Stat, error) {
	var stat Stat
	err := s.db.QueryRow(ctx, `
		INSERT INTO stats (value, label, sort_order) VALUES ($1, $2, $3)
		RETURNING id, value, label`,
		in.Value, in.Label, in.SortOrder,
	).Scan(&stat.ID, &stat.Value, &stat.Label)
	if err != nil {
		return Stat{}, fmt.Errorf("create stat: %w", mapWriteError(err))
	}
	return stat, nil
}

func (s *Store) UpdateStat(ctx context.Context, id int64, in StatInput) (Stat, error) {
	var stat Stat
	err := s.db.QueryRow(ctx, `
		UPDATE stats SET value = $2, label = $3, sort_order = $4
		WHERE id = $1
		RETURNING id, value, label`,
		id, in.Value, in.Label, in.SortOrder,
	).Scan(&stat.ID, &stat.Value, &stat.Label)
	if err != nil {
		return Stat{}, fmt.Errorf("update stat: %w", mapWriteError(err))
	}
	return stat, nil
}

func (s *Store) DeleteStat(ctx context.Context, id int64) error {
	return s.deleteByID(ctx, "stats", id)
}

func (s *Store) deleteByID(ctx context.Context, table string, id int64) error {
	// table is never user input: callers pass a constant.
	tag, err := s.db.Exec(ctx, `DELETE FROM `+table+` WHERE id = $1`, id)
	if err != nil {
		return fmt.Errorf("delete %s: %w", table, err)
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (s *Store) UpdateProfile(ctx context.Context, p Profile) (Profile, error) {
	var out Profile
	err := s.db.QueryRow(ctx, `
		UPDATE profile
		SET name = $1, role = $2, tagline = $3, hero_intro = $4, bio = $5,
		    education = $6, school = $7, location = $8, email = $9, phone = $10,
		    avatar_hero = $11, avatar_about = $12, resume_url = $13, updated_at = now()
		WHERE id = 1
		RETURNING name, role, tagline, hero_intro, bio, education, school, location, email, phone,
		          avatar_hero, avatar_about, resume_url`,
		p.Name, p.Role, p.Tagline, p.HeroIntro, p.Bio, p.Education, p.School, p.Location, p.Email,
		p.Phone, p.AvatarHero, p.AvatarAbout, p.ResumeURL,
	).Scan(
		&out.Name, &out.Role, &out.Tagline, &out.HeroIntro, &out.Bio, &out.Education, &out.School, &out.Location,
		&out.Email, &out.Phone, &out.AvatarHero, &out.AvatarAbout, &out.ResumeURL,
	)
	if err != nil {
		return Profile{}, fmt.Errorf("update profile: %w", mapWriteError(err))
	}
	return out, nil
}

func (s *Store) Messages(ctx context.Context) ([]ContactMessage, error) {
	rows, err := s.db.Query(ctx, `
		SELECT id, name, email, subject, message, read_at, created_at
		FROM contact_messages ORDER BY created_at DESC, id DESC`)
	if err != nil {
		return nil, fmt.Errorf("query messages: %w", err)
	}
	defer rows.Close()

	messages := make([]ContactMessage, 0, 16)
	for rows.Next() {
		var msg ContactMessage
		if err := rows.Scan(&msg.ID, &msg.Name, &msg.Email, &msg.Subject, &msg.Message, &msg.ReadAt, &msg.CreatedAt); err != nil {
			return nil, fmt.Errorf("scan message: %w", err)
		}
		messages = append(messages, msg)
	}
	return messages, rows.Err()
}

func (s *Store) SetMessageRead(ctx context.Context, id int64, read bool) (ContactMessage, error) {
	var msg ContactMessage
	var readAt *time.Time
	if read {
		now := time.Now()
		readAt = &now
	}
	err := s.db.QueryRow(ctx, `
		UPDATE contact_messages
		SET read_at = $2
		WHERE id = $1
		RETURNING id, name, email, subject, message, read_at, created_at`,
		id, readAt,
	).Scan(&msg.ID, &msg.Name, &msg.Email, &msg.Subject, &msg.Message, &msg.ReadAt, &msg.CreatedAt)
	if err != nil {
		return ContactMessage{}, fmt.Errorf("update message: %w", mapWriteError(err))
	}
	return msg, nil
}

func (s *Store) DeleteMessage(ctx context.Context, id int64) error {
	return s.deleteByID(ctx, "contact_messages", id)
}

func (s *Store) Overview(ctx context.Context) (Overview, error) {
	var o Overview
	err := s.db.QueryRow(ctx, `
		SELECT
			(SELECT count(*) FROM projects),
			(SELECT count(*) FROM services),
			(SELECT count(*) FROM tools),
			(SELECT count(*) FROM skills),
			(SELECT count(*) FROM stats),
			(SELECT count(*) FROM contact_messages),
			(SELECT count(*) FROM contact_messages WHERE read_at IS NULL)`,
	).Scan(&o.Projects, &o.Services, &o.Tools, &o.Skills, &o.Stats, &o.Messages, &o.UnreadMessages)
	if err != nil {
		return Overview{}, fmt.Errorf("query overview: %w", err)
	}
	return o, nil
}
