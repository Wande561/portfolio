ALTER TABLE profile ADD COLUMN IF NOT EXISTS education TEXT NOT NULL DEFAULT '';

UPDATE profile
SET education = 'University of the People student'
WHERE id = 1 AND education = '';
