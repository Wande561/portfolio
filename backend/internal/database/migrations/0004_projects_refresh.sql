-- Refresh the project list: rename the three shipped apps and drop the rest.
DELETE FROM projects WHERE slug IN ('messaging-app', 'services-app', 'blogs-platform', 'real-estate-platform');

INSERT INTO projects (slug, title, description, image_url, live_url, github_url, tags, sort_order) VALUES
    ('engage', 'Engage', 'A real-time messaging platform for teams, powered by a Python/FastAPI API and a React frontend.', '/Chaty - Messaging App.jpeg', '#', '#', ARRAY['React', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'], 1),
    ('serviceconnect', 'ServiceConnect', 'A service marketplace that connects customers with trusted providers, built with NestJS and React.', '/Skiz - Profile App UI.jpeg', '#', '#', ARRAY['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Tailwind'], 2),
    ('my-list', 'My List', 'A checklist and task platform for planning work, with a Spring Boot API and a React frontend.', '/Mobile News_ Design Digest_.jpeg', '#', '#', ARRAY['React', 'Java', 'Spring Boot', 'PostgreSQL', 'Maven', 'Tailwind'], 3)
ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    image_url = EXCLUDED.image_url,
    live_url = EXCLUDED.live_url,
    github_url = EXCLUDED.github_url,
    tags = EXCLUDED.tags,
    sort_order = EXCLUDED.sort_order;
