ALTER TABLE profile ADD COLUMN IF NOT EXISTS school TEXT NOT NULL DEFAULT '';

UPDATE profile
SET education = 'BSc in Computer Science',
    school = 'University of the People'
WHERE id = 1;
