CREATE TABLE profile (
    id             SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    name           TEXT NOT NULL,
    role           TEXT NOT NULL,
    tagline        TEXT NOT NULL,
    hero_intro     TEXT NOT NULL,
    bio            TEXT NOT NULL,
    education      TEXT NOT NULL DEFAULT '',
    school         TEXT NOT NULL DEFAULT '',
    location       TEXT NOT NULL,
    email          TEXT NOT NULL,
    phone          TEXT NOT NULL,
    avatar_hero    TEXT NOT NULL,
    avatar_about   TEXT NOT NULL,
    resume_url     TEXT NOT NULL,
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE services (
    id          BIGSERIAL PRIMARY KEY,
    icon        TEXT NOT NULL,
    title       TEXT NOT NULL,
    description TEXT NOT NULL,
    accent      TEXT NOT NULL DEFAULT 'primary',
    sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE tools (
    id         BIGSERIAL PRIMARY KEY,
    name       TEXT NOT NULL UNIQUE,
    color      TEXT NOT NULL,
    letter     TEXT NOT NULL,
    text_color TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE projects (
    id          BIGSERIAL PRIMARY KEY,
    slug        TEXT NOT NULL UNIQUE,
    title       TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url   TEXT NOT NULL,
    live_url    TEXT NOT NULL DEFAULT '#',
    github_url  TEXT NOT NULL DEFAULT '#',
    video_url   TEXT NOT NULL DEFAULT '',
    tags        TEXT[] NOT NULL DEFAULT '{}',
    sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE skills (
    id         BIGSERIAL PRIMARY KEY,
    name       TEXT NOT NULL UNIQUE,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE stats (
    id         BIGSERIAL PRIMARY KEY,
    value      TEXT NOT NULL,
    label      TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE contact_messages (
    id         BIGSERIAL PRIMARY KEY,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    subject    TEXT NOT NULL,
    message    TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX contact_messages_created_at_idx ON contact_messages (created_at DESC);
