-- Add the stacks used across the portfolio projects and reorder the strip.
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
    ('Figma', '#F24E1E', 'Fg', 'white', 18)
ON CONFLICT (name) DO UPDATE SET
    color = EXCLUDED.color,
    letter = EXCLUDED.letter,
    text_color = EXCLUDED.text_color,
    sort_order = EXCLUDED.sort_order;
