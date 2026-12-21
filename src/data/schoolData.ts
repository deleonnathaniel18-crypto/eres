export interface Advisory {
  id: string;
  title: string;
  date: string;
  category: 'DepEd Memo' | 'Weather / Suspension' | 'School Event' | 'Enrollment';
  referenceNo: string;
  summary: string;
  isPlaceholder?: boolean;
}

export type DirectoryGroup =
  | 'Administration'
  | 'Master Teachers'
  | 'Kinder'
  | 'Grade 1'
  | 'Grade 2'
  | 'Grade 3'
  | 'Grade 4'
  | 'Grade 5'
  | 'Grade 6'
  | 'ALS & Coordinators'
  | 'Non-Teaching';

export interface DirectoryEntry {
  name: string;
  rank: string;
  group: DirectoryGroup;
  assignment: string;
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
  phone: '(02) 8352-3165',
  phoneHref: 'tel:+63283523165',
  email: '136622@deped.gov.ph',
  altEmail: 'e.rodriguezelem2019@gmail.com',
  facebookUrl: 'https://www.facebook.com/DepEd136622ERES',
  messengerUrl: 'https://m.me/DepEd136622ERES',
  history: [
    {
      year: '1958',
      event:
        'Established as the Tandang Sora Elementary School Annex at 10th Street corner 11th Avenue with 2 rooms, 2 teachers, and 4 classrooms under first school head Mr. Julio Pangilinan.',
    },
    {
      year: 'Early 1960s',
      event:
        'Granted full administrative independence and renamed Eulogio Rodriguez Elementary School after Barrio Rodriguez.',
    },
    {
      year: '1983 – 1985',
      event:
        'Relocated to its present campus site along Biglang-Awa Street corner 11th Avenue under the administration of then-Principal Mr. Juanito Dela Cruz.',
    },
    {
      year: '2018 – Present',
      event:
        'Expanded under past leadership including Mrs. Domitilla Gutierrez (starting May 22, 2018); serves South Caloocan (Grace Park / Barangay 100) under SDO Caloocan with ~45 permanent teaching personnel.',
    },
  ],
};

export const DEPED_MISSION_VISION = {
  mission:
    'To protect and promote the right of every Filipino to quality, equitable, culture-based, and complete basic education where: Students learn in a child-friendly, gender-sensitive, safe, and motivating environment; Teachers facilitate learning and constantly nurture every learner; Administrators and staff, as stewards of the institution, ensure an enabling and supportive environment for effective learning to happen; Family, community, and other stakeholders are actively engaged and share responsibility for developing life-long learners.',
  vision:
    'We dream of Filipinos who passionately love their country and whose values and competencies enable them to realize their full potential and contribute meaningfully to building the nation. As a learner-centered public institution, the Department of Education continuously improves itself to better serve its stakeholders.',
  coreValues: ['Maka-Diyos', 'Maka-tao', 'Makakalikasan', 'Makabansa'],
};

export const CLUBS_ORGANIZATIONS = [
  {
    name: 'Supreme Pupil Government (SPG)',
    description: 'Official student governance body representing ERES learners in school activities and civic projects.',
  },
  {
    name: 'Kalipay Drum & Lyre',
    description: 'School marching band and musical ensemble performing at campus and division events.',
  },
  {
    name: 'Boy Scouts of the Philippines (BSP)',
    description: 'Scouting program building leadership, outdoor readiness, and community service.',
  },
  {
    name: 'Girl Scouts of the Philippines (GSP)',
    description: 'Girl scouting movement fostering civic responsibility, teamwork, and life skills.',
  },
];

export const SLM_FOLDERS = [
  { label: 'SLMs — Kindergarten', url: 'https://drive.google.com/drive/folders/1uedYNtEKajgUOA1BO6DP_2iaBQBg-3CK?usp=sharing' },
  { label: 'SLMs — Grade 1', url: 'https://drive.google.com/drive/folders/1xQgLGF--R10QX1j5GE2tZ7seDfPNwDFt?usp=sharing' },
  { label: 'SLMs — Grade 2', url: 'https://drive.google.com/drive/folders/1utqIbRDXb30QleFuTFTVGtb_-ZXVSkN4?usp=sharing' },
  { label: 'SLMs — Grade 3', url: 'https://drive.google.com/drive/folders/1md0bg8wzxykl55qmoW2BtdwgeIzL0hZH?usp=sharing' },
  { label: 'SLMs — Grade 4', url: 'https://drive.google.com/drive/folders/13FmSVCZ-hyJHlqHgJdHj-bnnFwCJl1km?usp=sharing' },
  { label: 'SLMs — Grade 5', url: 'https://drive.google.com/drive/folders/1tJcLW-6FYIwd9xz21ROOV-H3wffZBAeb?usp=sharing' },
  { label: 'SLMs — Grade 6', url: 'https://drive.google.com/drive/folders/1Cd4X6_jh5QUBw3BAIf9bkQi_hYltzPDH?usp=sharing' },
  { label: 'SLMs — Homeroom Guidance', url: 'https://drive.google.com/drive/folders/1aYKfEkOTeND8gba7JTEOyKq5z7tlJWyd?usp=sharing' },
  { label: 'SLM — PIVOT', url: 'https://drive.google.com/drive/folders/1Cdl8CFa4JOKyzLLhI-6PM9RNF0i221LQ?usp=sharing' },
  { label: 'Learning Activity Sheets', url: 'https://drive.google.com/drive/folders/1arPaq0Q5TSKOZO8GrQreMcmynfZ4rdj4?usp=sharing' },
];

export const TEACHING_AND_LIBRARY_RESOURCES = [
  {
    title: 'ERES Library OPAC',
    description: 'Online Public Access Catalog for school library books and references.',
    url: 'https://eres2018.librarika.com/',
  },
  {
    title: 'Storybooks Collection',
    description: 'Digitized reading storybooks for primary and intermediate learners.',
    url: 'https://drive.google.com/drive/folders/1HKqdude9q_pSFXJxDMHqacbU71ksevhr?usp=sharing',
  },
  {
    title: 'Downloadable Forms (Drive)',
    description: 'Official school and teacher downloadable forms repository.',
    url: 'https://drive.google.com/drive/folders/1u-twNgFjaa2MO8Lz9K3tQ2755wDuJZaq?usp=sharing',
  },
  {
    title: 'FLDP / WHLP',
    description: 'Weekly Home Learning Plans and teacher instructional guides.',
    url: 'https://drive.google.com/drive/folders/1l8OaHg3fnG3yQILlTs2Xsz0TGj1pA_am?usp=sharing',
  },
  {
    title: 'Wellness Campus',
    description: 'Student health, nutrition, and wellness program materials.',
    url: 'https://drive.google.com/drive/folders/1TyPKdrkno_OPSLzfhZkMBnR1tjG_ZUtL?usp=sharing',
  },
  {
    title: 'Ang Mabuhay (Drive Archive)',
    description: 'School publication archive folder linked from the ERES LRMDS portal.',
    url: 'https://drive.google.com/drive/folders/1S0EOhRY1gmsO44sDxtaH_lwodf2T9jb2?usp=sharing',
  },
];

export const DEPED_PORTALS = [
  { label: 'DepEd LRMDS', url: 'https://lrmds.deped.gov.ph/' },
  { label: 'DepEd LMS (NCR)', url: 'https://ncr1.lms.deped.gov.ph/moodle/index.php' },
  { label: 'DepEd PD-LMS', url: 'https://training.deped.gov.ph/' },
  { label: 'DepEd Commons', url: 'https://commons.deped.gov.ph/' },
  { label: 'DepEd LIS', url: 'https://lis.deped.gov.ph/' },
  { label: 'DepEd Caloocan', url: 'https://depedcaloocan.com/' },
  { label: 'LR Caloocan', url: 'https://lrcaloocan.wixsite.com/portal' },
];

export const DEPED_TV_PLAYLISTS = [
  { label: 'Kinder', url: 'https://www.youtube.com/watch?v=x5WEpnJgfM0&list=PLt4fcXk5_zMxeg_rES85uk4FS_ttwJx3L' },
  { label: 'Grade 1', url: 'https://www.youtube.com/watch?v=6aaNLHo0VZM&list=PLt4fcXk5_zMyQpJsQo2nJW4C_qUxRXFP8' },
  { label: 'Grade 2', url: 'https://www.youtube.com/watch?v=aQODbYX4bhQ&list=PLt4fcXk5_zMxDWJM1gQIgZRmkm9ErPfTK' },
  { label: 'Grade 3', url: 'https://www.youtube.com/watch?v=PMjEgJw8Mgw&list=PLt4fcXk5_zMy6CnsmiN4eUnj0YHnOIOa2' },
  { label: 'Grade 4', url: 'https://www.youtube.com/watch?v=cWExc9Y6sLA&list=PLt4fcXk5_zMynrycsZTOGVaUrQR1_qKNU' },
  { label: 'Grade 5', url: 'https://www.youtube.com/watch?v=uzAbzn8wSlg&list=PLt4fcXk5_zMxgow25gb_c_dzIfGDBBmNq' },
  { label: 'Grade 6', url: 'https://www.youtube.com/watch?v=3jbteqRLwZU&list=PLt4fcXk5_zMyWkugn1Lju8r9H4AgrTwBX' },
  { label: 'ALS', url: 'https://www.youtube.com/watch?v=AfyrOFHliJ4&list=PLt4fcXk5_zMxlmB9LVIk1bD8d9fOuVGw7' },
];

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
  // Administration
  {
    name: 'Ma. Luisa B. Dela Cruz',
    rank: 'Principal I',
    group: 'Administration',
    assignment: 'School Head / Office of the Principal',
  },
  {
    name: 'Dr. Jelma N. Ramirez',
    rank: 'Head Teacher I',
    group: 'Administration',
    assignment: 'Assistant to the Principal',
  },

  // Master Teachers
  {
    name: 'Chery Pie M. Lee',
    rank: 'Master Teacher I',
    group: 'Master Teachers',
    assignment: 'Grade 4 - Humility (Chairman); District & School Filipino, Phil-IRI (Fil), Journalism (Fil) Coordinator; CIP Focal Person',
  },
  {
    name: 'Jomar A. Pangilinan',
    rank: 'Master Teacher I',
    group: 'Master Teachers',
    assignment: 'Grade 6 - Faith (Chairman); SBM In-Charge; Planning Officer',
  },
  {
    name: 'Dr. Rhea G. Bueno',
    rank: 'Master Teacher I',
    group: 'Master Teachers',
    assignment: 'Grade 5 - Charity; WINS Coordinator; L&D & IPBT Focal Person',
  },
  {
    name: 'Mayumi D. Brillantes',
    rank: 'Master Teacher I',
    group: 'Master Teachers',
    assignment: 'Grade 6 - Love; Reading Intervention Program (Eng) Focal Person; FOI Receiving Officer; SELG Adviser',
  },
  {
    name: 'Alfonso S. Custodio Jr.',
    rank: 'Master Teacher I',
    group: 'Master Teachers',
    assignment: 'Grade 4 - Kindness; School MAPEH Coordinator',
  },

  // Kinder
  {
    name: 'Shane Gabrielle Anne R. Gutierrez',
    rank: 'Teacher I',
    group: 'Kinder',
    assignment: 'Kinder - Eagle & Dove (Chairman); CSE Focal Person',
  },
  {
    name: 'Raquel M. Caliboso',
    rank: 'Teacher II',
    group: 'Kinder',
    assignment: 'Kinder - Hornbill & Pelican; Kindergarten & Kid Scout Coordinator',
  },
  {
    name: 'Ruby Carla A. Clemente',
    rank: 'Teacher I',
    group: 'Kinder',
    assignment: 'Kinder - Hawk & Falcon; Twinkler Coordinator',
  },
  {
    name: 'Mary Grace C. Dalisay',
    rank: 'Teacher II',
    group: 'Kinder',
    assignment: 'Kinder - Seagull & Pigeon; School Buildings & Facilities Maintenance In-Charge',
  },

  // Grade 1
  {
    name: 'Maria Lorena S. Villareal',
    rank: 'Teacher II',
    group: 'Grade 1',
    assignment: 'Grade 1 - Dahlia (Grade Chairman)',
  },
  {
    name: 'Jhonna V. Amar',
    rank: 'Teacher II',
    group: 'Grade 1',
    assignment: 'Grade 1 - Orchid; Clinic Teacher (PM); Health Coordinator',
  },
  {
    name: 'Marilou N. Antipolo',
    rank: 'Teacher II',
    group: 'Grade 1',
    assignment: 'Grade 1 - Lily; SRC Focal Person',
  },
  {
    name: 'Lilian C. Argente',
    rank: 'Teacher II',
    group: 'Grade 1',
    assignment: 'Grade 1 - Ivy; Art Coordinator',
  },
  {
    name: 'Pearl Joy A. Baynas',
    rank: 'Teacher III',
    group: 'Grade 1',
    assignment: 'Grade 1 - Rose; Kab Scout Adviser; Librarian; MFAT Coordinator',
  },
  {
    name: 'Melanie C. Palma',
    rank: 'Teacher III',
    group: 'Grade 1',
    assignment: 'Grade 1 - Daisy; ESP Coordinator; CACHET Focal Person',
  },

  // Grade 2
  {
    name: 'Norlyn S. Crespo',
    rank: 'Teacher II',
    group: 'Grade 2',
    assignment: 'Grade 2 - Zinnia (Grade Chairman); Brigada Eskwela Coordinator',
  },
  {
    name: 'Evangeline A. Baylon',
    rank: 'Teacher II',
    group: 'Grade 2',
    assignment: 'Grade 2 - Lilac; Discipline Officer (AM)',
  },
  {
    name: 'Aquilina G. Deleña',
    rank: 'Teacher II',
    group: 'Grade 2',
    assignment: 'Grade 2 - Carnation; AP Coordinator; SELG Co-Adviser',
  },
  {
    name: 'Nicole B. Gaerlan',
    rank: 'Teacher I',
    group: 'Grade 2',
    assignment: 'Grade 2 - Dandelion; BERT & LRMDS Coordinator',
  },
  {
    name: 'Regina F. Mallo',
    rank: 'Teacher I',
    group: 'Grade 2',
    assignment: 'Grade 2 - Marigold; School Wellness Focal Person',
  },
  {
    name: 'Tricia G. Relucio',
    rank: 'Teacher III',
    group: 'Grade 2',
    assignment: 'Grade 2 - Primrose; Star Scout Coordinator; Clinician (AM)',
  },

  // Grade 3
  {
    name: 'Rachelle Anne G. Mararac',
    rank: 'Teacher I',
    group: 'Grade 3',
    assignment: 'Grade 3 - Hyacinth (Grade Chairman)',
  },
  {
    name: 'Helen S. Bañada',
    rank: 'Teacher III',
    group: 'Grade 3',
    assignment: 'Grade 3 - Lavender; SDRRM & RCY Coordinator',
  },
  {
    name: 'Librada B. Espiritu',
    rank: 'Teacher III',
    group: 'Grade 3',
    assignment: 'Grade 3 - Sunflower; Discipline Officer (PM)',
  },
  {
    name: 'Michelle R. Flores',
    rank: 'Teacher III',
    group: 'Grade 3',
    assignment: 'Grade 3 - Daffodil; In-Charge of MRF; YES-O Adviser',
  },
  {
    name: 'Genoveva C. Tamayo',
    rank: 'Teacher III',
    group: 'Grade 3',
    assignment: 'Grade 3 - Jasmine; NDEP & Adolescent Reproductive Health Coordinator',
  },
  {
    name: 'Remylyn C. Tulagan',
    rank: 'Teacher III',
    group: 'Grade 3',
    assignment: 'Grade 3 - Tulip; ELLN & Reading Coordinator (English)',
  },

  // Grade 4
  {
    name: 'Nerissa D. Aquino',
    rank: 'Teacher II',
    group: 'Grade 4',
    assignment: 'Grade 4 - Reverence; Numeracy Intervention Program Focal Person',
  },
  {
    name: 'Ophelia C. Sola',
    rank: 'Teacher III',
    group: 'Grade 4',
    assignment: 'Grade 4 - Honesty; EPP/TLE Adviser; School Garden & Gulayan sa Paaralan Focal Person',
  },

  // Grade 5
  {
    name: 'Sarah Jane D. Bojador',
    rank: 'Teacher I',
    group: 'Grade 5',
    assignment: 'Grade 5 - Wisdom (Grade Chairman); School Mental Health Coordinator',
  },
  {
    name: 'Rizalina C. Astorga',
    rank: 'Teacher III',
    group: 'Grade 5',
    assignment: 'Grade 5 - Compassion; Math & School Testing Coordinator; DPDS Focal Person',
  },
  {
    name: 'Mayveline G. Jose',
    rank: 'Teacher III',
    group: 'Grade 5',
    assignment: 'Grade 5 - Integrity; District & School Reading & Sports Coordinator',
  },

  // Grade 6
  {
    name: 'Kristine Joy A. Belangel',
    rank: 'Teacher III',
    group: 'Grade 6',
    assignment: 'Grade 6 - Hope; Science & ICT Coordinator; GAD Focal Person',
  },
  {
    name: 'Juliet R. Hidalgo',
    rank: 'Master Teacher III',
    group: 'Grade 6',
    assignment: 'Grade 6 - Peace; 4Ps Focal Person',
  },
  {
    name: 'Aileen C. Salvosa',
    rank: 'Teacher III',
    group: 'Grade 6',
    assignment: 'Grade 6 - Joy; Canteen Manager; GSP Adviser',
  },

  // ALS & Key Coordinators
  {
    name: 'Flora B. San Miguel',
    rank: 'Teacher I',
    group: 'ALS & Coordinators',
    assignment: 'ALS Teacher; Guidance Teacher; Records In-Charge',
  },
  {
    name: 'Marvin A. Aquino',
    rank: 'Teacher III',
    group: 'ALS & Coordinators',
    assignment: 'SBFP Coordinator; Drum & Lyre Band Co-Coordinator; Science Club Adviser',
  },
  {
    name: 'Harly Joseph S. Ignacio',
    rank: 'Teacher II',
    group: 'ALS & Coordinators',
    assignment: 'BSP Adviser (Grade 6 Faculty)',
  },
  {
    name: 'Eddie M. Jose',
    rank: 'Teacher III',
    group: 'ALS & Coordinators',
    assignment: 'School Property Custodian; Creative Design Adviser (Grade 3 Faculty)',
  },
  {
    name: 'Edmundo Ocampo',
    rank: 'Teacher II',
    group: 'ALS & Coordinators',
    assignment: 'English, Phil-IRI (Eng) & Journalism (Eng) Coordinator; Inclusive Education Focal Person',
  },
  {
    name: 'Michelle S. Dayag',
    rank: 'Teacher I',
    group: 'ALS & Coordinators',
    assignment: 'GAD Vice-Focal Person (Grade 3 Faculty)',
  },
  {
    name: 'Regine A. Grospe',
    rank: 'Teacher I',
    group: 'ALS & Coordinators',
    assignment: 'Reading Intervention Program (Fil) Focal Person (Grade 2 Faculty)',
  },
  {
    name: 'Ma. Ireen P. Lejano',
    rank: 'Teacher III',
    group: 'ALS & Coordinators',
    assignment: 'District & School MTB Coordinator; Drum & Lyre Band Coordinator; LIS & EBEIS In-Charge',
  },
  {
    name: 'Brenda R. Tadeja',
    rank: 'Teacher III',
    group: 'ALS & Coordinators',
    assignment: 'Finance Officer (Grade 6 Faculty)',
  },
  {
    name: 'Wilma S. Santos',
    rank: 'Teacher III',
    group: 'ALS & Coordinators',
    assignment: 'School Partnership Coordinator (Grade 4 Faculty)',
  },

  // Non-Teaching Personnel
  {
    name: 'Kym Shaira P. Ramos',
    rank: 'Administrative Officer II',
    group: 'Non-Teaching',
    assignment: 'School Administrative Office',
  },
  {
    name: 'Niña D. Ano-os',
    rank: 'Utility',
    group: 'Non-Teaching',
    assignment: 'Campus Maintenance & Support',
  },
  {
    name: 'Jayson V. Lapid',
    rank: 'Utility',
    group: 'Non-Teaching',
    assignment: 'Campus Maintenance & Support',
  },
  {
    name: 'Jetulio P. De Guzman',
    rank: 'Security Guard',
    group: 'Non-Teaching',
    assignment: 'Campus Security',
  },
  {
    name: 'Ernesto B. Torres',
    rank: 'Security Guard',
    group: 'Non-Teaching',
    assignment: 'Campus Security',
  },
  {
    name: 'Julieta I. Silvestre',
    rank: 'Security Guard',
    group: 'Non-Teaching',
    assignment: 'Campus Security',
  },
  {
    name: 'Cristina R. Amado',
    rank: 'Ex-Bataan Night Guard',
    group: 'Non-Teaching',
    assignment: 'Night Campus Security',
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
