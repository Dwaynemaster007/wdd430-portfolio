-- Week 04: add the year a project was completed.
-- Run once in Vercel → Storage → wdd430-portfolio-db → Query.
ALTER TABLE projects
  ADD COLUMN IF NOT EXISTS year_completed INTEGER
  CHECK (year_completed BETWEEN 2000 AND 2099);
