export type EnglishCategory = 'News' | 'Feature' | 'Opinion' | 'Science' | 'Sports' | 'Literary';
export type FilipinoCategory =
  | 'Pangunahing Balita'
  | 'Balitang Pampaaralan'
  | 'Lathalain'
  | 'Editoryal / Opinyon'
  | 'Agham at Teknolohiya'
  | 'Pampalakasan'
  | 'Panitikan';

export interface PaperArticle {
  slug: string;
  edition: 'en' | 'fil';
  category: EnglishCategory | FilipinoCategory;
  title: string;
  deck: string;
  author: string;
  gradeLevel: string;
  adviserPlaceholder: string;
  date: string;
  readTime: string;
  isFeatured?: boolean;
  photoSrc?: string;
  photoCaption: string;
  photoLabel: string;
  body: string[];
}

export const MASTHEAD_INFO = {
  en: {
    publicationName: '[PLACEHOLDER MASTHEAD] The Rodriguez Chronicle',
    subtitle: 'Official English Campus Publication of Eulogio Rodriguez Elementary School',
    issueLine: 'Vol. XII, No. 1 • School Year 2026–2027 • Corner Biglang-Awa St., 11th Ave., Caloocan City',
    adviserNote: 'School Paper Adviser: [Placeholder — Verify with ERES Faculty]',
  },
  fil: {
    publicationName: '[PLACEHOLDER MASTHEAD] Ang Tinig ng Rodriguez',
    subtitle: 'Opisyal na Pahayagang Pangkampus sa Filipino ng Mababang Paaralan ng Eulogio Rodriguez',
    issueLine: 'Taon XII, Blg. 1 • Taong Panuruan 2026–2027 • Panulukan ng Kalye Biglang-Awa, 11th Ave., Lungsod ng Caloocan',
    adviserNote: 'Tagapayo ng Pahayagan: [Placeholder — Makipag-ugnayan sa Guro ng Filipino]',
  },
};

export const ENGLISH_ARTICLES: PaperArticle[] = [
  {
    slug: 'eres-prepares-matatag-classrooms-brigada',
    edition: 'en',
    category: 'News',
    title: 'ERES Community Readies Classrooms for MATATAG Rollout Through Brigada Eskwela',
    deck: 'Parents, teachers, and Barangay 100 volunteers team up along Biglang-Awa Street to repaint desks, check electrical lines, and organize reading corners.',
    author: '[Student Writer A]',
    gradeLevel: 'Grade 6',
    adviserPlaceholder: '[Placeholder: English Paper Adviser]',
    date: 'SY 2026–2027 Issue',
    readTime: '4 min read',
    isFeatured: true,
    photoLabel: 'PHOTO PLACEHOLDER: BRIGADA ESKWELA',
    photoCaption:
      '[PHOTO: Parents and teachers cleaning and repainting Grade 1–3 classrooms at Eulogio Rodriguez Elementary School prior to the opening of classes.]',
    body: [
      'Days before pupils return to their classrooms at Eulogio Rodriguez Elementary School (School ID: 136622), parents, guardians, teachers, and neighborhood volunteers from Barangay 100 gathered early in the morning along Biglang-Awa Street and 11th Avenue for the annual Brigada Eskwela.',
      'Armed with brooms, paintbrushes, and cleaning supplies, volunteers focused on preparing primary and intermediate classrooms to support the ongoing implementation of the Department of Education (DepEd) MATATAG Curriculum.',
      'According to the school’s Brigada Eskwela organizing committee, priority tasks included repairing wooden armchairs, clearing drainage canals before the monsoon rains, checking ceiling fans and lighting, and setting up designated reading corners for Kindergarten to Grade 3 learners.',
      '“When parents and teachers work side by side, our children walk into a safer and cleaner classroom on the first day,” shared one parent volunteer during the morning assembly. [Note: Direct quotes and exact volunteer headcount are placeholders to be updated with actual school event records.]',
      'School officials reminded families that enrollment verification and Learner Information System (LIS) updating continue at the Registrar Desk during regular office hours, Monday to Friday.',
    ],
  },
  {
    slug: 'campus-journalists-gear-up-caloocan-press-con',
    edition: 'en',
    category: 'News',
    title: 'Young Writers Train for Annual Caloocan Schools Press Conference',
    deck: 'Grade 4 to Grade 6 pupils sharpen news writing, feature, and photojournalism skills in weekly after-class workshops.',
    author: '[Student Writer B]',
    gradeLevel: 'Grade 6',
    adviserPlaceholder: '[Placeholder: English Paper Adviser]',
    date: 'SY 2026–2027 Issue',
    readTime: '3 min read',
    photoLabel: 'PHOTO PLACEHOLDER: JOURNALISM WORKSHOP',
    photoCaption:
      '[PHOTO: Student writers reviewing sample broadsheets during an afternoon campus journalism practice session.]',
    body: [
      'Selected Grade 4, Grade 5, and Grade 6 pupils at Eulogio Rodriguez Elementary School have begun weekly training sessions in preparation for the Schools Division Office (SDO) of Caloocan’s annual Caloocan Schools Press Conference (CSPC).',
      'Guided by their English and Filipino school paper advisers, the young journalists practice writing straight news leads, conducting respectful interviews with teachers, and verifying facts before drafting their articles.',
      'Participants are divided into individual writing categories—News Writing, Feature Writing, Editorial Writing, Science and Technology Writing, and Sports Writing—as well as collaborative desktop publishing.',
      '“Our goal is not only to compete at the division level, but to report everyday school activities accurately for our fellow pupils and parents,” a Grade 6 editor noted. [Placeholder for verified student name.]',
    ],
  },
  {
    slug: 'from-1958-annex-to-biglang-awa-campus',
    edition: 'en',
    category: 'Feature',
    title: 'From a 1958 Annex to Biglang-Awa: Remembering Our School’s Roots',
    deck: 'Tracing nearly seven decades of public elementary education in Grace Park, Caloocan City.',
    author: '[Student Writer C]',
    gradeLevel: 'Grade 5',
    adviserPlaceholder: '[Placeholder: English Paper Adviser]',
    date: 'SY 2026–2027 Issue',
    readTime: '5 min read',
    photoLabel: 'PHOTO: SCHOOL FACADE',
    photoSrc: '/eres-facade.jpg',
    photoCaption:
      'Main entrance, mural wall, and covered court of Eulogio Rodriguez Elementary School at Corner Biglang-Awa St., 11th Ave., Grace Park, Caloocan City.',
    body: [
      'Every morning, hundreds of pupils pass through the gates at the corner of Biglang-Awa Street and 11th Avenue. Yet many young learners may not know that Eulogio Rodriguez Elementary School began in 1958 as an annex of Tandang Sora Elementary School.',
      'Back then, classes were held at 10th Street corner 11th Avenue. By the early 1960s, the growing school community earned its independence and was renamed Eulogio Rodriguez Elementary School, honoring Barrio Rodriguez.',
      'Between 1983 and 1985, under the leadership of then-Principal Juanito Dela Cruz, the school transferred to its present site along Biglang-Awa Street and 11th Avenue, where generations of Grace Park families have since completed their elementary education.',
      'Today, as the campus adapts to modern DepEd standards and the MATATAG Curriculum, its core purpose remains unchanged: providing accessible, neighborhood-rooted public education for children in South Caloocan.',
    ],
  },
  {
    slug: 'editorial-reading-corners-matter',
    edition: 'en',
    category: 'Opinion',
    title: 'Editorial: Why Quiet Reading Corners Matter in Every Classroom',
    deck: 'Building daily reading habits starts with accessible books and 15 minutes of uninterrupted focus.',
    author: 'Editorial Board (Student Staff)',
    gradeLevel: 'Grades 5–6',
    adviserPlaceholder: '[Placeholder: English Paper Adviser]',
    date: 'SY 2026–2027 Issue',
    readTime: '3 min read',
    photoLabel: 'PHOTO PLACEHOLDER: CLASSROOM READING CORNER',
    photoCaption:
      '[PHOTO: Organized bookshelf with Filipino and English storybooks inside a primary classroom.]',
    body: [
      'With the DepEd MATATAG Curriculum placing renewed emphasis on foundational literacy, one simple classroom fixture deserves more attention from everyone in our school community: the classroom reading corner.',
      'Not every pupil has a quiet desk or a shelf of storybooks at home. For many elementary learners, the 15 minutes before morning flag ceremony or after finishing seatwork is the best time to discover a new story, practice reading aloud, or look up unfamiliar words.',
      'Keeping a reading corner alive does not require expensive equipment. Gently used storybooks donated by alumni, well-labeled folders of short articles, and a tidy mat or bench can turn an empty corner into a shared space for curiosity.',
      'As pupils, we can do our part by returning books neatly and keeping pages clean. Good readers are built one page—and one cared-for book—at a time.',
    ],
  },
  {
    slug: 'urban-school-garden-composting-science',
    edition: 'en',
    category: 'Science',
    title: 'Gulayan sa Paaralan: How Kitchen Scraps and Dry Leaves Enrich School Soil',
    deck: 'Grade 5 science pupils observe decomposition and water retention in raised vegetable beds.',
    author: '[Student Writer D]',
    gradeLevel: 'Grade 5',
    adviserPlaceholder: '[Placeholder: Science Writing Adviser]',
    date: 'SY 2026–2027 Issue',
    readTime: '3 min read',
    photoLabel: 'PHOTO PLACEHOLDER: SCHOOL GARDEN',
    photoCaption:
      '[PHOTO: Raised vegetable beds and compost bin maintained under the Gulayan sa Paaralan program.]',
    body: [
      'In a busy urban neighborhood like Grace Park, open soil is rare. Inside the campus, however, the Gulayan sa Paaralan beds give pupils a close-up look at how plants grow and how organic waste can be recycled.',
      'During Science observation periods, Grade 5 pupils track how fallen leaves from campus trees and vegetable trimmings break down inside a covered compost bin over several weeks.',
      'By mixing finished compost with garden soil, the raised beds hold moisture better during warm afternoons and support fast-growing leafy vegetables such as pechay and kangkong.',
      'The project reminds learners that even small urban schoolyards can practice practical waste reduction and basic agricultural science.',
    ],
  },
  {
    slug: 'intramurals-teamwork-over-trophies',
    edition: 'en',
    category: 'Sports',
    title: 'Intramurals Spotlight: Grade 6 Volleyball and Track Runners Stress Teamwork',
    deck: 'Afternoon practices at the school quadrangle focus on footwork, passing accuracy, and sportsmanship.',
    author: '[Student Writer E]',
    gradeLevel: 'Grade 6',
    adviserPlaceholder: '[Placeholder: Sports Writing Adviser]',
    date: 'SY 2026–2027 Issue',
    readTime: '3 min read',
    photoLabel: 'PHOTO PLACEHOLDER: SCHOOL QUADRANGLE',
    photoCaption:
      '[PHOTO: Pupils warming up at the ERES covered court / quadrangle during afternoon intramural practice.]',
    body: [
      'Cheers echoed across the Eulogio Rodriguez Elementary School quadrangle as Grade 5 and Grade 6 sections held friendly tune-up matches in volleyball, badminton, and relay races ahead of the school intramurals.',
      'Coaches emphasized basic fundamentals—proper warm-ups, steady passing, and clear communication on court—before keeping score.',
      '“Even when a team drops a set, shaking hands with opponents and encouraging teammates is what makes school sports meaningful,” said a Grade 6 team captain. [Placeholder for verified student name.]',
    ],
  },
  {
    slug: 'poem-morning-bell-on-11th-avenue',
    edition: 'en',
    category: 'Literary',
    title: 'Poem: The Morning Bell on 11th Avenue',
    deck: 'A short verse on walking to school past early-morning neighborhood storefronts.',
    author: '[Student Poet F]',
    gradeLevel: 'Grade 4',
    adviserPlaceholder: '[Placeholder: Literary Adviser]',
    date: 'SY 2026–2027 Issue',
    readTime: '2 min read',
    photoLabel: 'PHOTO PLACEHOLDER: MORNING ARRIVAL',
    photoCaption:
      '[PHOTO: Pupils arriving along 11th Avenue before the 7:00 AM flag ceremony.]',
    body: [
      'Jeepneys hum along the avenue grey, / Streetlights blink as night gives way. / Chalkboard dust and sharpened lead, / New words waiting to be read.',
      'Past the corner of Biglang-Awa, / Shoes tap steady on the pavement floor. / Friends wave near the painted gate, / Bags are heavy, smiles are straight.',
      'When the morning bell begins to ring, / Notebooks open, voices sing— / Six short years of steady climb, / One small lesson at a time.',
    ],
  },
];

export const FILIPINO_ARTICLES: PaperArticle[] = [
  {
    slug: 'paghahanda-ng-silid-aralan-matatag-brigada',
    edition: 'fil',
    category: 'Pangunahing Balita',
    title: 'Pamayanan ng ERES, Nagtulungan sa Brigada Eskwela Para sa Kurikulum na MATATAG',
    deck: 'Mga magulang, guro, at boluntaryo ng Barangay 100, naglinis at nagkumpuni ng mga silid-aralan sa kanto ng Biglang-Awa at 11th Avenue.',
    author: '[Manunulat na Mag-aaral A]',
    gradeLevel: 'Baitang 6',
    adviserPlaceholder: '[Placeholder: Tagapayo sa Filipino]',
    date: 'Isyu TP 2026–2027',
    readTime: '4 min basahin',
    isFeatured: true,
    photoLabel: 'LARAWAN: BRIGADA ESKWELA',
    photoCaption:
      '[LARAWAN: Sama-samang pagpipintura at paglilinis ng mga magulang at guro sa Mababang Paaralan ng Eulogio Rodriguez.]',
    body: [
      'Maagang nagtipon ang mga magulang, tagapangalaga, guro, at katuwang mula sa Barangay 100 sa Mababang Paaralan ng Eulogio Rodriguez (School ID: 136622) upang isagawa ang taunang Brigada Eskwela bago magsimula ang pasukan.',
      'Pinagtuunan ng pansin ng mga boluntaryo ang paglilinis ng mga silid-aralan mula Kindergarten hanggang Baitang 6, pagkukumpuni ng mga silya, at pagsusuri ng mga linya ng kuryente at daluyan ng tubig bilang paghahanda sa tag-ulan.',
      'Kasabay ng paglilinis ang pag-aayos ng mga sulok-basahan (reading corners) na mahalaga sa pagpapatupad ng kurikulum na MATATAG ng Kagawaran ng Edukasyon (DepEd), na nakatuon sa matibay na kasanayan sa pagbasa at pagbilang.',
      '“Malaking tulong ang pagkakaisa ng paaralan at mga magulang upang masigurong ligtas at maayos ang pagbabalik-eskwela ng mga bata,” pahayag ng isang boluntaryong magulang. [Paalala: Ang mga sipi at tiyak na bilang ay placeholder na pupunan ng opisyal na ulat ng paaralan.]',
    ],
  },
  {
    slug: 'pagsasanay-ng-mga-batang-mamamahayag-cspc',
    edition: 'fil',
    category: 'Balitang Pampaaralan',
    title: 'Mga Batang Mamamahayag ng ERES, Nagsasanay Para sa Caloocan Schools Press Conference',
    deck: 'Lingguhang pagawaan sa pagsulat ng balita, editoryal, at pagkuha ng larawan, isinasagawa pagkatapos ng klase.',
    author: '[Manunulat na Mag-aaral B]',
    gradeLevel: 'Baitang 6',
    adviserPlaceholder: '[Placeholder: Tagapayo sa Filipino]',
    date: 'Isyu TP 2026–2027',
    readTime: '3 min basahin',
    photoLabel: 'LARAWAN: PAGSASANAY SA PAMAMAHAYAG',
    photoCaption:
      '[LARAWAN: Mga piling mag-aaral mula Baitang 4 hanggang 6 habang nagsusuri ng balitang pampaaralan.]',
    body: [
      'Masusing nagsasanay ang mga piling mag-aaral mula Baitang 4 hanggang Baitang 6 bilang paghahanda sa taunang Caloocan Schools Press Conference (CSPC) na pinangangasiwaan ng Schools Division Office (SDO) ng Caloocan.',
      'Sa gabay ng kanilang mga tagapayo, pinag-aaralan ng mga batang manunulat ang tamang pamatnubay (lead), pagbeberipika ng impormasyon, at magalang na pakikipanayam sa mga guro at kapwa mag-aaral.',
      'Kabilang sa mga kategoryang sinasanayan ang Pagsulat ng Balita, Lathalain, Editoryal, Agham at Teknolohiya, at Balitang Pampalakasan.',
    ],
  },
  {
    slug: 'kasaysayan-mula-1958-hanggang-biglang-awa',
    edition: 'fil',
    category: 'Lathalain',
    title: 'Mula 1958 Hanggang Biglang-Awa: Pagbabalik-Tanaw sa Pinagmulan ng Ating Paaralan',
    deck: 'Halos pitong dekada ng paglilingkod sa mga pamilya ng Grace Park, Lungsod ng Caloocan.',
    author: '[Manunulat na Mag-aaral C]',
    gradeLevel: 'Baitang 5',
    adviserPlaceholder: '[Placeholder: Tagapayo sa Filipino]',
    date: 'Isyu TP 2026–2027',
    readTime: '4 min basahin',
    photoLabel: 'LARAWAN: HARAPAN NG PAARALAN',
    photoSrc: '/eres-facade.jpg',
    photoCaption:
      'Harapan, covered court, at pangunahing tarangkahan ng Mababang Paaralan ng Eulogio Rodriguez sa kanto ng Biglang-Awa at 11th Ave., Lungsod ng Caloocan.',
    body: [
      'Taong 1958 nang unang itatag ang paaralan bilang Tandang Sora Elementary School Annex sa panulukan ng 10th Street at 11th Avenue sa Lungsod ng Caloocan.',
      'Noong unang bahagi ng dekada 1960, ito ay ganap na humiwalay at pinangalanang Eulogio Rodriguez Elementary School bilang pagkilala sa Barrio Rodriguez.',
      'Sa pagitan ng 1983 at 1985, sa ilalim ng pamumuno ni Punongguro Juanito Dela Cruz, lumipat ang paaralan sa kasalukuyang kinatatayuan nito sa kanto ng Kalye Biglang-Awa at 11th Avenue.',
      'Hanggang sa kasalukuyan, patuloy itong nagsisilbing kanlungan ng kaalaman para sa mga mag-aaral ng Barangay 100 at mga kalapit na pamayanan sa Timog Caloocan.',
    ],
  },
  {
    slug: 'editoryal-disiplina-sa-tamang-pagtatapon-ng-basura',
    edition: 'fil',
    category: 'Editoryal / Opinyon',
    title: 'Editoryal: Disiplina sa Pagbubukod ng Basura, Magsisimula sa Bawat Bag',
    deck: 'Ang kalinisan ng paaralan ay hindi lamang tungkulin ng dyanitor kundi pananagutan ng bawat mag-aaral.',
    author: 'Patnugutan (Mga Mag-aaral)',
    gradeLevel: 'Baitang 5–6',
    adviserPlaceholder: '[Placeholder: Tagapayo sa Filipino]',
    date: 'Isyu TP 2026–2027',
    readTime: '3 min basahin',
    photoLabel: 'LARAWAN: SEGREGATION BINS',
    photoCaption:
      '[LARAWAN: Mga basurahang may markang Nabubulok, Di-Nabubulok, at Nareresiklo sa pasilyo ng paaralan.]',
    body: [
      'Tuwing matatapos ang oras ng recess, madaling makita kung gaano kahalaga ang simpleng disiplina sa pagtatapon ng balot ng pagkain at bote ng tubig.',
      'Bagama’t may mga nakalaang basurahan para sa nabubulok at di-nabubulok sa bawat palapag, nangangailangan pa rin ng paalala upang maiwasan ang pagkakahalo ng mga basura.',
      'Hindi mahirap ang tamang pagbubukod. Kung ang bawat mag-aaral ay magdadala ng maliit na supot o babalik sa tamang basurahan bago pumasok sa klase, magiging mas malinis at ligtas ang ating buong kampus.',
    ],
  },
  {
    slug: 'agham-composting-at-gulayan-sa-paaralan',
    edition: 'fil',
    category: 'Agham at Teknolohiya',
    title: 'Pagsusuri sa Composting: Paano Nagiging Pataba ang Tuyong Dahon sa Gulayan sa Paaralan',
    deck: 'Obserbasyon ng mga mag-aaral sa Baitang 5 ukol sa pagkabulok ng organikong bagay at pagpapanatili ng halumigmig ng lupa.',
    author: '[Manunulat na Mag-aaral D]',
    gradeLevel: 'Baitang 5',
    adviserPlaceholder: '[Placeholder: Tagapayo sa Agham]',
    date: 'Isyu TP 2026–2027',
    readTime: '3 min basahin',
    photoLabel: 'LARAWAN: GULAYAN SA PAARALAN',
    photoCaption:
      '[LARAWAN: Mga tanim na pechay at kangkong sa Gulayan sa Paaralan ng ERES.]',
    body: [
      'Sa gitna ng mataong lungsod ng Caloocan, nagsisilbing buhay na laboratoryo ang Gulayan sa Paaralan para sa mga mag-aaral sa Baitang 5.',
      'Gamit ang mga tuyong dahon mula sa bakuran at tirang gulay, tinututukan ng klase kung paano nagiging masustansyang compost ang organikong basura sa loob ng ilang linggo.',
      'Nakita sa pagmamasid ng mga bata na mas matagal manatili ang tubig sa lupang may halong compost, na nakatutulong sa mas mabilis na paglaki ng mga gulay.',
    ],
  },
  {
    slug: 'pampalakasan-pagkakaisa-sa-intramurals',
    edition: 'fil',
    category: 'Pampalakasan',
    title: 'Laro ng Lahi at Volleyball, Tampok sa Pagbubukas ng Intramurals',
    deck: 'Pagiging patas at paggalang sa kalaban, pangunahing paalala ng mga gurong tagapagsanay.',
    author: '[Manunulat na Mag-aaral E]',
    gradeLevel: 'Baitang 6',
    adviserPlaceholder: '[Placeholder: Tagapayo sa Pampalakasan]',
    date: 'Isyu TP 2026–2027',
    readTime: '3 min basahin',
    photoLabel: 'LARAWAN: QUADRANGLE',
    photoCaption:
      '[LARAWAN: Mga manlalaro sa covered court ng paaralan habang nagpapainit bago ang laban.]',
    body: [
      'Masiglang hiyawan ang bumalot sa quadrangle ng paaralan sa pagsisimula ng mga laban sa volleyball, badminton, at mga tradisyonal na Laro ng Lahi.',
      'Bukod sa bilis at lakas, binigyang-diin ng mga tagapagsanay ang kahalagahan ng tamang warm-up at pagtanggap sa resulta ng laro nang may paggalang.',
    ],
  },
  {
    slug: 'panitikan-tula-sa-silid-aklatan',
    edition: 'fil',
    category: 'Panitikan',
    title: 'Tula: Sa Kanto ng Biglang-Awa',
    deck: 'Maikling tula tungkol sa umaga ng isang batang mag-aaral sa Grace Park.',
    author: '[Makata na Mag-aaral F]',
    gradeLevel: 'Baitang 4',
    adviserPlaceholder: '[Placeholder: Tagapayo sa Panitikan]',
    date: 'Isyu TP 2026–2027',
    readTime: '2 min basahin',
    photoLabel: 'LARAWAN: UMAGA SA PAARALAN',
    photoCaption:
      '[LARAWAN: Maagang pagdating ng mga mag-aaral sa kanto ng Biglang-Awa at 11th Ave.]',
    body: [
      'Sa kanto ng Biglang-Awa, maaga ang gising, / Bitbit ang kuwaderno at pangarap na bituin. / Sa bawat pagbati ng gurong nakangiti, / Bagong kaalaman ang sa isip ay sumisidhi.',
      'Tisa sa pisara, pahinang binubuklat, / Bawat titik ay gabay sa kinabukasang tapat. / Sa munting paaralang saksi sa aming paglaki, / Paggalang at sipag ang baon araw-araw lagi.',
    ],
  },
];
