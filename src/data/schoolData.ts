export interface Advisory {
  id: string;
  title: string;
  date: string;
  category: 'DepEd Memo' | 'Weather / Suspension' | 'School Event' | 'Enrollment';
  referenceNo: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface DirectoryEntry {
  role: string;
  name: string;
  officeOrGrade: string;
  status: 'Placeholder — Verify with School Admin' | 'Historical Record';
}

export interface DownloadableForm {
  code: string;
  title: string;
  purpose: string;
  format: string;
  availability: string;
}

export interface CalendarMilestone {
  period: string;
  activity: string;
  notes: string;
  isPlaceholder?: boolean;
}

export const SCHOOL_PROFILE = {
  name: 'Eulogio Rodriguez Elementary School',
  shortName: 'ERES',
  schoolId: '136622',
  division: 'DepEd Schools Division Office of Caloocan City',
  region: 'National Capital Region (NCR)',
  address: 'Corner Biglang-Awa St., 11th Ave., Barangay 100, Zone 9, District II, Grace Park, Caloocan City, Metro Manila',
  shortAddress: 'Corner Biglang-Awa St., 11th Ave., Caloocan City',
  gradeLevels: 'Kindergarten to Grade 6',
  curriculum: 'DepEd MATATAG Curriculum & K to 12 Basic Education Program',
  officeHours: 'Monday to Friday, 7:00 AM – 4:00 PM (Except Regular Holidays)',
  sdoWebsite: 'https://depedcaloocan.com',
  sdoEmail: 'caloocan.city@deped.gov.ph',
  legacyPhoneNote: '352-35-66 (Previously listed landline; verify current 8-digit Metro Manila trunkline with School Office)',
  legacyEmailNote: 'eres.lrmdsportal@gmail.com (Previously listed LRMDS portal email; verify active official school email)',
  history: [
    {
      year: '1958',
      event: 'Established as the Tandang Sora Elementary School Annex at 10th Street corner 11th Avenue, Caloocan City.',
    },
    {
      year: 'Early 1960s',
      event: 'Granted full administrative independence and renamed Eulogio Rodriguez Elementary School after Barrio Rodriguez.',
    },
    {
      year: '1983 – 1985',
      event: 'Relocated to its present campus site along Biglang-Awa Street corner 11th Avenue under the administration of then-Principal Juanito Dela Cruz.',
    },
    {
      year: 'Present',
      event: 'Continues serving families in South Caloocan (Grace Park / Barangay 100 and neighboring barangays) under SDO Caloocan.',
    },
  ],
};

export const ADVISORIES: Advisory[] = [
  {
    id: 'adv-1',
    title: '[PLACEHOLDER] Enrollment Schedule & Learner Information System (LIS) Updating for SY 2026–2027',
    date: 'SY 2026–2027',
    category: 'Enrollment',
    referenceNo: 'ERES-ADV-2026-01 (Template)',
    summary:
      'Parents and guardians of incoming Kindergarten, Grade 1, continuing learners, and transferees are advised to prepare required documents (PSA Birth Certificate, SF 9 / Report Card). Exact enrollment desk dates and online form links are to be posted by the School Registrar.',
    isPlaceholder: true,
  },
  {
    id: 'adv-2',
    title: 'Implementation of the DepEd MATATAG Curriculum Across Elementary Grade Levels',
    date: 'Ongoing SY',
    category: 'DepEd Memo',
    referenceNo: 'DepEd Order / SDO Caloocan Rollout',
    summary:
      'Eulogio Rodriguez Elementary School implements the decongested MATATAG Curriculum focusing on foundational literacy, numeracy, Good Manners and Right Conduct (GMRC), and Makabansa in alignment with Schools Division Office of Caloocan directives.',
    isPlaceholder: false,
  },
  {
    id: 'adv-3',
    title: '[PLACEHOLDER] Brigada Eskwela: National Schools Maintenance Week Volunteer Call',
    date: 'Pre-Opening Week',
    category: 'School Event',
    referenceNo: 'ERES-BE-2026 (Template)',
    summary:
      'Parents, alumni, barangay officials of Brgy. 100, and community partners are invited to participate in classroom cleaning, minor repairs, and safety inspections prior to the opening of classes. Specific room assignments will be issued by class advisers.',
    isPlaceholder: true,
  },
  {
    id: 'adv-4',
    title: 'Class Suspension Protocol During Typhoon Signals and Heavy Rainfall',
    date: 'Standing Advisory',
    category: 'Weather / Suspension',
    referenceNo: 'DepEd Order No. 037, s. 2022 / Local EO',
    summary:
      'Automatic suspension of in-person classes applies when PAGASA raises Tropical Cyclone Wind Signal (TCWS) No. 1 or higher over Metro Manila, or upon official announcement by the City Government of Caloocan. Monitor official DepEd Caloocan channels for localized advisories.',
    isPlaceholder: false,
  },
];

export const DIRECTORY_ENTRIES: DirectoryEntry[] = [
  {
    role: 'Office of the School Principal',
    name: '[PLACEHOLDER: Current School Head — Verify with SDO Caloocan]',
    officeOrGrade: 'Administration Building, Ground Floor',
    status: 'Placeholder — Verify with School Admin',
  },
  {
    role: 'Assistant / Officer-in-Charge',
    name: '[PLACEHOLDER: Assistant Principal / OIC Name]',
    officeOrGrade: 'Administration Office',
    status: 'Placeholder — Verify with School Admin',
  },
  {
    role: 'School Registrar / LIS Coordinator',
    name: '[PLACEHOLDER: LIS & Enrollment Coordinator]',
    officeOrGrade: 'Registrar & Records Desk',
    status: 'Placeholder — Verify with School Admin',
  },
  {
    role: 'Kindergarten & Grade 1–3 Chairpersons',
    name: '[PLACEHOLDER: Key Stage 1 Grade-Level Chairs]',
    officeOrGrade: 'Primary Wing (Kindergarten – Grade 3)',
    status: 'Placeholder — Verify with School Admin',
  },
  {
    role: 'Grade 4–6 Chairpersons',
    name: '[PLACEHOLDER: Key Stage 2 Grade-Level Chairs]',
    officeOrGrade: 'Intermediate Wing (Grades 4 – 6)',
    status: 'Placeholder — Verify with School Admin',
  },
  {
    role: 'School Paper Advisers (English & Filipino)',
    name: '[PLACEHOLDER: Campus Journalism Advisers]',
    officeOrGrade: 'Faculty Room / Journalism Corner',
    status: 'Placeholder — Verify with School Admin',
  },
  {
    role: 'Brigada Eskwela & DRRM Coordinator',
    name: '[PLACEHOLDER: School DRRM & Brigada Coordinator]',
    officeOrGrade: 'School Clinic / DRRM Desk',
    status: 'Placeholder — Verify with School Admin',
  },
];

export const DOWNLOADABLE_FORMS: DownloadableForm[] = [
  {
    code: 'BEEF / Annex 1',
    title: 'Basic Education Enrollment Form (Revised)',
    purpose: 'Required for all incoming Kindergarten, Grade 1, and transferee learners during registration.',
    format: 'Printable Form (At School Desk / DepEd Portal)',
    availability: 'Available at ERES Enrollment Desk & DepEd Official Site',
  },
  {
    code: 'SF 9 (Form 138)',
    title: 'Learner’s Progress Report Card',
    purpose: 'Issued by previous class adviser; required for Grade 1–6 enrollment and transferees.',
    format: 'Original Copy from Previous School',
    availability: 'Issued per quarter / end of school year',
  },
  {
    code: 'SF 10 (Form 137)',
    title: 'Learner’s Permanent Academic Record',
    purpose: 'School-to-school official transfer record requested upon transfer.',
    format: 'Official School-to-School Request',
    availability: 'Processed via Registrar Office',
  },
  {
    code: 'BE-Form 01',
    title: '[PLACEHOLDER] Brigada Eskwela Volunteer & Donation Pledge Slip',
    purpose: 'Used by parents, alumni, and community stakeholders to log volunteer hours or material donations.',
    format: 'Printable Slip (Template)',
    availability: 'Obtainable at ERES Brigada Eskwela Desk',
  },
];

export const SCHOOL_CALENDAR: CalendarMilestone[] = [
  {
    period: 'January – February',
    activity: 'Early Registration (Incoming Kindergarten & Grade 1)',
    notes: 'Follows annual DepEd Early Registration Memorandum.',
    isPlaceholder: true,
  },
  {
    period: 'May',
    activity: 'Brigada Eskwela & Oplan Balik Eskwela',
    notes: 'Campus maintenance, classroom preparation, and parent orientation.',
    isPlaceholder: true,
  },
  {
    period: 'June',
    activity: 'Opening of Classes (First Quarter Begins)',
    notes: 'Exact opening date per official DepEd School Calendar Order.',
    isPlaceholder: true,
  },
  {
    period: 'October',
    activity: 'National Teachers’ Month & Mid-Year Assessment',
    notes: 'School-level recognition and First/Second Quarter transition.',
    isPlaceholder: true,
  },
  {
    period: 'November – December',
    activity: 'Caloocan Schools Press Conference (CSPC) & Second Quarter',
    notes: 'Campus journalists represent ERES in SDO Caloocan press competitions.',
    isPlaceholder: false,
  },
  {
    period: 'March – April',
    activity: 'End-of-School-Year Rites & Moving-Up / Grade 6 Graduation',
    notes: 'Clearance, distribution of SF 9, and Recognition Day.',
    isPlaceholder: true,
  },
];

export const GRADE_LEVELS = [
  {
    stage: 'Early Childhood',
    grades: 'Kindergarten',
    focus: 'Foundational socio-emotional development, alphabet knowledge, basic numeracy, motor skills, and Mother Tongue / Filipino readiness.',
    notes: 'Minimum age requirement follows DepEd Kindergarten cut-off policy.',
  },
  {
    stage: 'Key Stage 1 (MATATAG)',
    grades: 'Grades 1 to 3',
    focus: 'Decongested foundational curriculum emphasizing Language, Reading & Literacy, Mathematics, Makabansa, and Good Manners and Right Conduct (GMRC).',
    notes: 'Science is integrated in early grades and introduced formally in Grade 3.',
  },
  {
    stage: 'Key Stage 2 (MATATAG)',
    grades: 'Grades 4 to 6',
    focus: 'Core subjects: Filipino, English, Mathematics, Science, Araling Panlipunan, EPP / TLE, MAPEH, and GMRC / Values Education.',
    notes: 'Includes campus journalism clubs, science investigatory projects, and school sports.',
  },
];

export const SBM_TRANSPARENCY = [
  {
    item: 'SBM Level of Practice',
    value: '[PLACEHOLDER — Verify current SDO Caloocan SBM Validation Level]',
  },
  {
    item: 'MOOE Liquidation & Transparency Board',
    value: '[PLACEHOLDER — Monthly MOOE utilization posted on the School Transparency Board near the Main Gate]',
  },
  {
    item: 'School Governing Council (SGC) & PTA',
    value: '[PLACEHOLDER — Active General PTA Officers & SGC Representatives for SY 2026–2027]',
  },
  {
    item: 'Brigada Eskwela Accomplishment Report',
    value: '[PLACEHOLDER — Annual narrative and resource-generation summary submitted to SDO Caloocan]',
  },
];
