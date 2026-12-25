-- type 'order' = a task the manager gave (with a deadline); type 'meeting' = what a meeting talked about.
CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  who TEXT NOT NULL DEFAULT '',
  date TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'send',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  deadline TEXT NOT NULL DEFAULT '',
  dtime TEXT NOT NULL DEFAULT '',
  extra TEXT NOT NULL DEFAULT ''
);
