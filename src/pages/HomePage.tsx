import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  ClipboardCheck,
  FileText,
  Landmark,
  Newspaper,
  Users,
} from 'lucide-react';
import { PhotoPlaceholder } from '../components/PhotoPlaceholder';
import { useBulletins } from '../data/bulletinStore';
import { GRADE_LEVELS, SCHOOL_PROFILE, type Advisory } from '../data/schoolData';
import { ENGLISH_ARTICLES, FILIPINO_ARTICLES, MASTHEAD_INFO } from '../data/paperData';
import './HomePage.css';

type FilterCategory = 'All' | Advisory['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Enrollment',
  'DepEd Memo',
  'Weather / Suspension',
  'School Event',
];

function getTagClass(category: Advisory['category']) {
  switch (category) {
    case 'DepEd Memo':
      return 'tag tag--memo';
    case 'Weather / Suspension':
      return 'tag tag--weather';
    case 'School Event':
      return 'tag tag--event';
    case 'Enrollment':
    default:
      return 'tag tag--memo';
  }
}

export function HomePage() {
  const { bulletins } = useBulletins();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const latestFour = bulletins.slice(0, 4);
  const filteredAdvisories =
    selectedCategory === 'All'
      ? latestFour
      : latestFour.filter((item) => item.category === selectedCategory);

  const leadEnglish = ENGLISH_ARTICLES[0];
  const leadFilipino = FILIPINO_ARTICLES[0];

  return (
    <div>
      <div className="above-the-fold">
        {/* Hero Section */}
        <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <div className="hero__id-line">
              <span className="mono">DEPED SCHOOL ID: {SCHOOL_PROFILE.schoolId}</span>
              <span>•</span>
              <span>SDO CALOOCAN</span>
            </div>
            <h1 className="hero__title">{SCHOOL_PROFILE.name}</h1>
            <p className="hero__address">{SCHOOL_PROFILE.address}</p>
            <p className="hero__tagline">
              Public elementary school serving Kindergarten to Grade 6 learners in Grace Park and
              South Caloocan under the Department of Education (DepEd) MATATAG Curriculum.
            </p>
            <div className="hero__actions">
              <Link to="/admissions" className="btn btn-primary">
                <ClipboardCheck size={18} strokeWidth={1.75} />
                Enrollment Guide
              </Link>
              <Link to="/paper/en" className="btn btn-secondary">
                <Newspaper size={18} strokeWidth={1.75} />
                Read the School Paper
              </Link>
            </div>
          </div>

          <div className="hero__media">
            <PhotoPlaceholder
              label="PHOTO: SCHOOL FACADE"
              imageSrc="/eres-facade.jpg"
              imageAlt="Eulogio Rodriguez Elementary School facade, covered court, and entrance along Biglang-Awa St., 11th Ave., Caloocan City"
              caption="Eulogio Rodriguez Elementary School facade, covered court, and main entrance — Corner Biglang-Awa St., 11th Ave., Caloocan City."
            />
          </div>
        </div>
      </section>

      {/* Quick Links / Parent Utility Bar */}
      <section className="utility-bar" aria-label="Parent and Student Quick Links">
        <div className="container">
          <div className="utility-bar__grid">
            <Link to="/admissions#checklist" className="utility-card">
              <ClipboardCheck size={18} strokeWidth={1.75} className="utility-card__icon" />
              <div>
                <div className="utility-card__title">Enrollment Checklist</div>
                <div className="utility-card__desc">K–6 &amp; transferee requirements</div>
              </div>
            </Link>

            <Link to="/academics#calendar" className="utility-card">
              <Calendar size={18} strokeWidth={1.75} className="utility-card__icon" />
              <div>
                <div className="utility-card__title">School Calendar &amp; Brigada</div>
                <div className="utility-card__desc">Key dates &amp; maintenance week</div>
              </div>
            </Link>

            <Link to="/admissions#forms" className="utility-card">
              <FileText size={18} strokeWidth={1.75} className="utility-card__icon" />
              <div>
                <div className="utility-card__title">Downloadable Forms</div>
                <div className="utility-card__desc">BEEF, SF 9, SF 10 &amp; slips</div>
              </div>
            </Link>

            <Link to="/about#directory" className="utility-card">
              <Users size={18} strokeWidth={1.75} className="utility-card__icon" />
              <div>
                <div className="utility-card__title">Teacher &amp; Admin Directory</div>
                <div className="utility-card__desc">Office &amp; grade-level desks</div>
              </div>
            </Link>

            <Link to="/about#transparency" className="utility-card">
              <Landmark size={18} strokeWidth={1.75} className="utility-card__icon" />
              <div>
                <div className="utility-card__title">Transparency &amp; SBM</div>
                <div className="utility-card__desc">SBM, MOOE &amp; SGC updates</div>
              </div>
            </Link>
          </div>
        </div>
      </section>
      </div>

      {/* Latest Announcements & Advisories */}
      <section className="section">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <div className="section__eyebrow">Official Bulletin</div>
              <h2 className="section__title">Latest Announcements &amp; Advisories</h2>
            </div>

            <div className="filter-bar" role="group" aria-label="Filter advisories by category">
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-btn ${selectedCategory === option ? 'filter-btn--active' : ''}`}
                  onClick={() => setSelectedCategory(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="advisory-grid">
            {filteredAdvisories.map((item) => (
              <article key={item.id} className="advisory-card">
                <div className="advisory-card__top">
                  <span className={getTagClass(item.category)}>{item.category}</span>
                  <span className="mono advisory-card__date">{item.date}</span>
                </div>
                <h3 className="advisory-card__title">{item.title}</h3>
                <p className="advisory-card__summary">{item.summary}</p>
                <div className="advisory-card__meta">
                  <span className="mono">{item.referenceNo}</span>
                  {item.isPlaceholder && (
                    <span className="tag tag--placeholder">Template / Verify</span>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
            <Link to="/bulletin" className="btn btn-secondary">
              View All Bulletins ({bulletins.length}) →
            </Link>
          </div>
        </div>
      </section>

      {/* About & Academics Overview */}
      <section className="section section--surface">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <div className="section__eyebrow">School Profile &amp; Instruction</div>
              <h2 className="section__title">About ERES &amp; MATATAG Curriculum</h2>
            </div>
            <div className="overview-links">
              <Link to="/about" className="btn btn-ghost">
                Full History &amp; Directory
              </Link>
              <Link to="/academics" className="btn btn-ghost">
                <BookOpen size={16} strokeWidth={1.75} />
                Academics (K–6)
              </Link>
            </div>
          </div>

          <div className="overview-grid">
            <div className="overview-box">
              <h3 className="overview-box__title">School Background (1958–Present)</h3>
              <p>
                Founded in 1958 as the Tandang Sora Elementary School Annex at 10th Street corner
                11th Avenue, the school gained independence in the early 1960s and was named
                Eulogio Rodriguez Elementary School after Barrio Rodriguez.
              </p>
              <p style={{ marginBottom: 0 }}>
                Between 1983 and 1985, under Principal Juanito Dela Cruz, the campus relocated to
                its permanent site at Corner Biglang-Awa Street and 11th Avenue in Grace Park,
                Caloocan City.
              </p>
            </div>

            <div className="overview-box">
              <h3 className="overview-box__title">Grade Levels &amp; Curriculum</h3>
              <ul className="grade-summary-list">
                {GRADE_LEVELS.map((level) => (
                  <li key={level.grades}>
                    <strong>{level.grades}</strong> ({level.stage}): {level.focus}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Journalism Section */}
      <section className="section">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <div className="section__eyebrow">Campus Journalism</div>
              <h2 className="section__title">School Paper Editions</h2>
            </div>
            <div className="overview-links">
              <Link to="/paper/en" className="btn btn-primary">
                English Edition
              </Link>
              <Link to="/paper/fil" className="btn btn-secondary">
                Edisyong Filipino
              </Link>
            </div>
          </div>

          <div className="paper-preview-grid">
            <article className="paper-preview-card">
              <div className="paper-preview-card__edition">English Edition • Broadsheet</div>
              <h3 className="paper-preview-card__masthead">{MASTHEAD_INFO.en.publicationName}</h3>
              <p className="paper-preview-card__lead-title">
                <Link to={`/paper/en/article/${leadEnglish.slug}`}>{leadEnglish.title}</Link>
              </p>
              <p className="paper-preview-card__deck">{leadEnglish.deck}</p>
              <div className="paper-preview-card__footer">
                <span>
                  By {leadEnglish.author} ({leadEnglish.gradeLevel})
                </span>
                <Link to="/paper/en">Open English Edition →</Link>
              </div>
            </article>

            <article className="paper-preview-card paper-preview-card--fil">
              <div className="paper-preview-card__edition">Pahayagang Pangkampus • Filipino</div>
              <h3 className="paper-preview-card__masthead">{MASTHEAD_INFO.fil.publicationName}</h3>
              <p className="paper-preview-card__lead-title">
                <Link to={`/paper/fil/article/${leadFilipino.slug}`}>{leadFilipino.title}</Link>
              </p>
              <p className="paper-preview-card__deck">{leadFilipino.deck}</p>
              <div className="paper-preview-card__footer">
                <span>
                  Ni {leadFilipino.author} ({leadFilipino.gradeLevel})
                </span>
                <Link to="/paper/fil">Buksan ang Edisyong Filipino →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
