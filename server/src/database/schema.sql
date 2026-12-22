BEGIN;

-- ============================================================
-- Patients
-- ============================================================
CREATE TABLE IF NOT EXISTS patients (
  id             INTEGER PRIMARY KEY,
  full_name      TEXT    NOT NULL
                         CHECK (trim(full_name) <> ''),

  -- IS also allows a missing DOB.
  -- Normalizing catches invalid dates such as February 30.
  date_of_birth  TEXT
                         CHECK (date(date_of_birth, '+0 days') IS date_of_birth)
) STRICT;


-- ============================================================
-- Clinicians
-- ============================================================
CREATE TABLE IF NOT EXISTS clinicians (
  id         INTEGER PRIMARY KEY,
  full_name  TEXT    NOT NULL
                     CHECK (trim(full_name) <> ''),
  role       TEXT    NOT NULL
                     CHECK (trim(role) <> '')
) STRICT;


-- ============================================================
-- Visits
-- ============================================================
CREATE TABLE IF NOT EXISTS visits (
  id            INTEGER PRIMARY KEY,
  patient_id    INTEGER NOT NULL
                        REFERENCES patients(id)   ON DELETE RESTRICT,
  clinician_id  INTEGER NOT NULL
                        REFERENCES clinicians(id) ON DELETE RESTRICT,

  -- Match the UTC format produced by the visit form's Date.toISOString().
  visited_at    TEXT    NOT NULL
                        CHECK (
                          strftime('%Y-%m-%dT%H:%M:%fZ', visited_at, '+0 seconds') IS visited_at
                        ),

  notes         TEXT
) STRICT;


-- ============================================================
-- Indexes
-- ============================================================

-- A patient's visits, newest first
CREATE INDEX IF NOT EXISTS idx_visits_patient_time
  ON visits (patient_id, visited_at DESC);

-- A clinician's visits, newest first
CREATE INDEX IF NOT EXISTS idx_visits_clinician_time
  ON visits (clinician_id, visited_at DESC);

-- All visits, newest first (id breaks ties)
CREATE INDEX IF NOT EXISTS idx_visits_time
  ON visits (visited_at DESC, id DESC);

COMMIT;
