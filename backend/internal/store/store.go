package store

import (
	"context"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

type Store struct {
	db *pgxpool.Pool
}

func New(db *pgxpool.Pool) *Store {
	return &Store{db: db}
}

// Ping verifies that the database is reachable.
func (s *Store) Ping(ctx context.Context) error {
	return s.db.Ping(ctx)
}

type Profile struct {
	Name        string `json:"name"`
	Role        string `json:"role"`
	Tagline     string `json:"tagline"`
	HeroIntro   string `json:"heroIntro"`
	Bio         string `json:"bio"`
	Education   string `json:"education"`
	School      string `json:"school"`
	Location    string `json:"location"`
	Email       string `json:"email"`
	Phone       string `json:"phone"`
	AvatarHero  string `json:"avatarHero"`
	AvatarAbout string `json:"avatarAbout"`
	ResumeURL   string `json:"resumeUrl"`
}

type Service struct {
	ID          int64  `json:"id"`
	Icon        string `json:"icon"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Accent      string `json:"accent"`
}

type Tool struct {
	ID        int64   `json:"id"`
	Name      string  `json:"name"`
	Color     string  `json:"color"`
	Letter    string  `json:"letter"`
	TextColor *string `json:"textColor"`
}

type Project struct {
	ID          int64    `json:"id"`
	Slug        string   `json:"slug"`
	Title       string   `json:"title"`
	Description string   `json:"description"`
	ImageURL    string   `json:"imageUrl"`
	LiveURL     string   `json:"liveUrl"`
	GithubURL   string   `json:"githubUrl"`
	VideoURL    string   `json:"videoUrl"`
	Tags        []string `json:"tags"`
}

type Skill struct {
	ID   int64  `json:"id"`
	Name string `json:"name"`
}

type Stat struct {
	ID    int64  `json:"id"`
	Value string `json:"value"`
	Label string `json:"label"`
}

type Content struct {
	Profile  Profile   `json:"profile"`
	Services []Service `json:"services"`
	Tools    []Tool    `json:"tools"`
	Projects []Project `json:"projects"`
	Skills   []Skill   `json:"skills"`
	Stats    []Stat    `json:"stats"`
}

type ContactInput struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Subject string `json:"subject"`
	Message string `json:"message"`
}

type ContactMessage struct {
	ID        int64      `json:"id"`
	Name      string     `json:"name"`
	Email     string     `json:"email"`
	Subject   string     `json:"subject"`
	Message   string     `json:"message"`
	ReadAt    *time.Time `json:"readAt"`
	CreatedAt time.Time  `json:"createdAt"`
}

func (s *Store) Profile(ctx context.Context) (Profile, error) {
	var p Profile
	err := s.db.QueryRow(ctx, `
		SELECT name, role, tagline, hero_intro, bio, education, school, location, email, phone,
		       avatar_hero, avatar_about, resume_url
		FROM profile WHERE id = 1`,
	).Scan(
		&p.Name, &p.Role, &p.Tagline, &p.HeroIntro, &p.Bio, &p.Education, &p.School, &p.Location,
		&p.Email, &p.Phone, &p.AvatarHero, &p.AvatarAbout, &p.ResumeURL,
	)
	if err != nil {
		return Profile{}, fmt.Errorf("query profile: %w", err)
	}
	return p, nil
}

func (s *Store) Services(ctx context.Context) ([]Service, error) {
	rows, err := s.db.Query(ctx, `
		SELECT id, icon, title, description, accent
		FROM services ORDER BY sort_order, id`)
	if err != nil {
		return nil, fmt.Errorf("query services: %w", err)
	}
	defer rows.Close()

	services := make([]Service, 0, 6)
	for rows.Next() {
		var svc Service
		if err := rows.Scan(&svc.ID, &svc.Icon, &svc.Title, &svc.Description, &svc.Accent); err != nil {
			return nil, fmt.Errorf("scan service: %w", err)
		}
		services = append(services, svc)
	}
	return services, rows.Err()
}

func (s *Store) Tools(ctx context.Context) ([]Tool, error) {
	rows, err := s.db.Query(ctx, `
		SELECT id, name, color, letter, text_color
		FROM tools ORDER BY sort_order, id`)
	if err != nil {
		return nil, fmt.Errorf("query tools: %w", err)
	}
	defer rows.Close()

	tools := make([]Tool, 0, 10)
	for rows.Next() {
		var tool Tool
		if err := rows.Scan(&tool.ID, &tool.Name, &tool.Color, &tool.Letter, &tool.TextColor); err != nil {
			return nil, fmt.Errorf("scan tool: %w", err)
		}
		tools = append(tools, tool)
	}
	return tools, rows.Err()
}

func (s *Store) Projects(ctx context.Context) ([]Project, error) {
	rows, err := s.db.Query(ctx, `
		SELECT id, slug, title, description, image_url, live_url, github_url, video_url, tags
		FROM projects ORDER BY sort_order, id`)
	if err != nil {
		return nil, fmt.Errorf("query projects: %w", err)
	}
	defer rows.Close()

	projects := make([]Project, 0, 8)
	for rows.Next() {
		var p Project
		if err := rows.Scan(
			&p.ID, &p.Slug, &p.Title, &p.Description, &p.ImageURL,
			&p.LiveURL, &p.GithubURL, &p.VideoURL, &p.Tags,
		); err != nil {
			return nil, fmt.Errorf("scan project: %w", err)
		}
		projects = append(projects, p)
	}
	return projects, rows.Err()
}

func (s *Store) Skills(ctx context.Context) ([]Skill, error) {
	rows, err := s.db.Query(ctx, `SELECT id, name FROM skills ORDER BY sort_order, id`)
	if err != nil {
		return nil, fmt.Errorf("query skills: %w", err)
	}
	defer rows.Close()

	skills := make([]Skill, 0, 8)
	for rows.Next() {
		var skill Skill
		if err := rows.Scan(&skill.ID, &skill.Name); err != nil {
			return nil, fmt.Errorf("scan skill: %w", err)
		}
		skills = append(skills, skill)
	}
	return skills, rows.Err()
}

func (s *Store) Stats(ctx context.Context) ([]Stat, error) {
	rows, err := s.db.Query(ctx, `SELECT id, value, label FROM stats ORDER BY sort_order, id`)
	if err != nil {
		return nil, fmt.Errorf("query stats: %w", err)
	}
	defer rows.Close()

	stats := make([]Stat, 0, 3)
	for rows.Next() {
		var stat Stat
		if err := rows.Scan(&stat.ID, &stat.Value, &stat.Label); err != nil {
			return nil, fmt.Errorf("scan stat: %w", err)
		}
		stats = append(stats, stat)
	}
	return stats, rows.Err()
}

// Content loads everything the single-page frontend needs in one call.
func (s *Store) Content(ctx context.Context) (Content, error) {
	profile, err := s.Profile(ctx)
	if err != nil {
		return Content{}, err
	}
	services, err := s.Services(ctx)
	if err != nil {
		return Content{}, err
	}
	tools, err := s.Tools(ctx)
	if err != nil {
		return Content{}, err
	}
	projects, err := s.Projects(ctx)
	if err != nil {
		return Content{}, err
	}
	skills, err := s.Skills(ctx)
	if err != nil {
		return Content{}, err
	}
	stats, err := s.Stats(ctx)
	if err != nil {
		return Content{}, err
	}
	return Content{
		Profile:  profile,
		Services: services,
		Tools:    tools,
		Projects: projects,
		Skills:   skills,
		Stats:    stats,
	}, nil
}

func (s *Store) CreateContactMessage(ctx context.Context, in ContactInput) (ContactMessage, error) {
	var msg ContactMessage
	err := s.db.QueryRow(ctx, `
		INSERT INTO contact_messages (name, email, subject, message)
		VALUES ($1, $2, $3, $4)
		RETURNING id, name, email, subject, message, created_at`,
		in.Name, in.Email, in.Subject, in.Message,
	).Scan(&msg.ID, &msg.Name, &msg.Email, &msg.Subject, &msg.Message, &msg.CreatedAt)
	if err != nil {
		return ContactMessage{}, fmt.Errorf("insert contact message: %w", err)
	}
	return msg, nil
}
