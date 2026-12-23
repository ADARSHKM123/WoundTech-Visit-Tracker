CREATE TABLE IF NOT EXISTS patients (
  id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (trim(full_name) <> ''),
  date_of_birth TEXT
);

CREATE TABLE IF NOT EXISTS clinicians (
  id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (trim(full_name) <> ''),
  role TEXT NOT NULL CHECK (trim(role) <> '')
);

CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY,
  patient_id INTEGER NOT NULL REFERENCES patients(id) ON DELETE RESTRICT,
  clinician_id INTEGER NOT NULL REFERENCES clinicians(id) ON DELETE RESTRICT,
  visited_at TEXT NOT NULL,
  notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_visits_time ON visits (visited_at);
