INSERT INTO profile (
    id, name, role, tagline, hero_intro, bio, education, school, location, email, phone,
    avatar_hero, avatar_about, resume_url
) VALUES (
    1,
    'Mawande Hlangu',
    'Full Stack Developer',
    'Based in South Africa.',
    'I''ve been building websites since 2024.',
    'I''m a passionate full-stack developer with expertise in building scalable web applications. I specialize in React, Next.js, Node.js, and cloud technologies. My goal is to create elegant solutions that solve real-world problems and deliver exceptional user experiences.',
    'BSc in Computer Science',
    'University of the People',
    'South Africa',
    'sbusisiwemawande@gmail.com',
    '+27 73 613 3223',
    '/portrait.jpg',
    '/portrait.jpg',
    '/cv.pdf'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO services (icon, title, description, accent, sort_order) VALUES
    ('Code2', 'Frontend Development', 'Building responsive and interactive user interfaces using React, Next.js, and modern CSS frameworks.', 'primary', 1),
    ('Database', 'Backend Development', 'Creating robust server-side applications with Node.js, Express, and database management systems.', 'secondary', 2),
    ('Globe', 'Full Stack Solutions', 'End-to-end web application development from concept to deployment with scalable architecture.', 'chart-3', 3),
    ('Smartphone', 'Mobile-First Design', 'Responsive web applications optimized for all devices with progressive web app capabilities.', 'chart-4', 4),
    ('Cloud', 'Cloud & DevOps', 'Deployment and management on AWS, Vercel, and other cloud platforms with CI/CD pipelines.', 'chart-5', 5),
    ('Palette', 'UI/UX Implementation', 'Translating design mockups into pixel-perfect, accessible, and performant web interfaces.', 'primary', 6);

INSERT INTO tools (name, color, letter, text_color, sort_order) VALUES
    ('React', '#61DAFB', 'Re', NULL, 1),
    ('Next.js', '#000000', 'Nx', 'white', 2),
    ('TypeScript', '#3178C6', 'TS', 'white', 3),
    ('Tailwind CSS', '#06B6D4', 'Tw', 'white', 4),
    ('Node.js', '#339933', 'No', 'white', 5),
    ('Python', '#3776AB', 'Py', 'white', 6),
    ('Java', '#000000', 'Jv', 'white', 7),
    ('FastAPI', '#009688', 'Fa', 'white', 8),
    ('NestJS', '#E0234E', 'Ne', 'white', 9),
    ('Spring Boot', '#6DB33F', 'Sb', 'white', 10),
    ('PostgreSQL', '#4169E1', 'Pg', 'white', 11),
    ('MongoDB', '#47A248', 'Mg', 'white', 12),
    ('SQLAlchemy', '#D71F00', 'Sq', 'white', 13),
    ('Maven', '#C71A36', 'Mv', 'white', 14),
    ('Docker', '#2496ED', 'Do', 'white', 15),
    ('Git', '#F05032', 'Gt', 'white', 16),
    ('AWS', '#FF9900', 'AW', NULL, 17),
    ('Figma', '#F24E1E', 'Fg', 'white', 18);

INSERT INTO projects (slug, title, description, image_url, live_url, github_url, video_url, tags, sort_order) VALUES
    ('engage', 'Engage', 'A real-time messaging platform for teams, powered by a Python/FastAPI API and a React frontend.', '/Chaty - Messaging App.jpeg', '#', '#', '', ARRAY['React', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'], 1),
    ('serviceconnect', 'ServiceConnect', 'A service marketplace that connects customers with trusted providers, built with NestJS and React.', '/serviceconnect-light-dark.jpg', 'https://serviceconnect-web-ten.vercel.app', '#', '', ARRAY['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Tailwind'], 2),
    ('my-list', 'My List', 'A checklist and task platform for planning work, with a Spring Boot API and a React frontend.', '/Mobile News_ Design Digest_.jpeg', '#', '#', '', ARRAY['React', 'Java', 'Spring Boot', 'PostgreSQL', 'Maven', 'Tailwind'], 3);

INSERT INTO skills (name, sort_order) VALUES
    ('Full Stack Development', 1),
    ('React & Next.js', 2),
    ('Node.js & Express', 3),
    ('TypeScript', 4),
    ('Database Design', 5),
    ('API Development', 6),
    ('Cloud Services', 7),
    ('UI/UX Implementation', 8);

INSERT INTO stats (value, label, sort_order) VALUES
    ('50+', 'Projects Completed', 1),
    ('30+', 'Happy Clients', 2),
    ('5+', 'Years of Experience', 3);
