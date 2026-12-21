CREATE TABLE IF NOT EXISTS bulletins (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  date TEXT NOT NULL,
  reference_no TEXT NOT NULL,
  summary TEXT NOT NULL,
  is_placeholder INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bulletins_created_at ON bulletins(created_at DESC);

INSERT OR IGNORE INTO bulletins (
  id, title, category, date, reference_no, summary, is_placeholder, created_at
) VALUES
(
  'adv-1',
  '[PLACEHOLDER] Enrollment Schedule & Learner Information System (LIS) Updating for SY 2026–2027',
  'Enrollment',
  'SY 2026–2027',
  'ERES-ADV-2026-01 (Template)',
  'Parents and guardians of incoming Kindergarten, Grade 1, continuing learners, and transferees are advised to prepare required documents (PSA Birth Certificate, SF 9 / Report Card). Exact enrollment desk dates and online form links are to be posted by the School Registrar.',
  1,
  1766304000004
),
(
  'adv-2',
  'Implementation of the DepEd MATATAG Curriculum Across Elementary Grade Levels',
  'DepEd Memo',
  'Ongoing SY',
  'DepEd Order / SDO Caloocan Rollout',
  'Eulogio Rodriguez Elementary School implements the decongested MATATAG Curriculum focusing on foundational literacy, numeracy, Good Manners and Right Conduct (GMRC), and Makabansa in alignment with Schools Division Office of Caloocan directives.',
  0,
  1766304000003
),
(
  'adv-3',
  '[PLACEHOLDER] Brigada Eskwela: National Schools Maintenance Week Volunteer Call',
  'School Event',
  'Pre-Opening Week',
  'ERES-BE-2026 (Template)',
  'Parents, alumni, barangay officials of Brgy. 100, and community partners are invited to participate in classroom cleaning, minor repairs, and safety inspections prior to the opening of classes. Specific room assignments will be issued by class advisers.',
  1,
  1766304000002
),
(
  'adv-4',
  'Class Suspension Protocol During Typhoon Signals and Heavy Rainfall',
  'Weather / Suspension',
  'Standing Advisory',
  'DepEd Order No. 037, s. 2022 / Local EO',
  'Automatic suspension of in-person classes applies when PAGASA raises Tropical Cyclone Wind Signal (TCWS) No. 1 or higher over Metro Manila, or upon official announcement by the City Government of Caloocan. Monitor official DepEd Caloocan channels for localized advisories.',
  0,
  1766304000001
);
