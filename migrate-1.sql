-- Adds deadline (YYYY-MM-DD), deadline time (HH:MM) and extra (meeting decisions / next steps).
ALTER TABLE notes ADD COLUMN deadline TEXT NOT NULL DEFAULT '';
ALTER TABLE notes ADD COLUMN dtime TEXT NOT NULL DEFAULT '';
ALTER TABLE notes ADD COLUMN extra TEXT NOT NULL DEFAULT '';
