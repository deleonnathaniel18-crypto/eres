import { useState } from 'react';
import { PhotoPlaceholder } from '../components/PhotoPlaceholder';
import {
  CLUBS_ORGANIZATIONS,
  DEPED_MISSION_VISION,
  DIRECTORY_ENTRIES,
  SBM_TRANSPARENCY,
  SCHOOL_PROFILE,
  type DirectoryGroup,
} from '../data/schoolData';

const DIRECTORY_GROUPS: Array<'All' | DirectoryGroup> = [
  'All',
  'Administration',
  'Master Teachers',
  'Kinder',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'ALS & Coordinators',
  'Non-Teaching',
];

export function AboutPage() {
  const [selectedGroup, setSelectedGroup] = useState<'All' | DirectoryGroup>('All');
  const [directorySearch, setDirectorySearch] = useState('');

  const filteredDirectory = DIRECTORY_ENTRIES.filter((entry) => {
    const matchesGroup = selectedGroup === 'All' || entry.group === selectedGroup;
    const q = directorySearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      entry.name.toLowerCase().includes(q) ||
      entry.rank.toLowerCase().includes(q) ||
      entry.assignment.toLowerCase().includes(q);
    return matchesGroup && matchesQuery;
  });
  return (
    <div>
      <section className="section section--surface">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">School Profile &amp; Governance</div>
            <h1 className="section__title">About {SCHOOL_PROFILE.name}</h1>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '1.5rem',
              alignItems: 'stretch',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <p>
                <strong>{SCHOOL_PROFILE.name}</strong> (DepEd School ID:{' '}
                <span className="mono">{SCHOOL_PROFILE.schoolId}</span>) is a public elementary
                school under the <strong>{SCHOOL_PROFILE.division}</strong>, National Capital
                Region (NCR).
              </p>
              <p>
                Located at <strong>{SCHOOL_PROFILE.address}</strong>, the school serves
                Kindergarten to Grade 6 learners from Barangay 100 and nearby Grace Park
                communities.
              </p>

              <h2 className="serif" style={{ fontSize: '1.25rem', color: 'var(--navy)', margin: '1.25rem 0 0.75rem' }}>
                Historical Timeline
              </h2>
              <div className="civic-table-wrap" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <table className="civic-table" style={{ height: '100%' }}>
                  <thead>
                    <tr>
                      <th>Period</th>
                      <th>Milestone</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SCHOOL_PROFILE.history.map((item) => (
                      <tr key={item.year}>
                        <td className="mono" style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>
                          {item.year}
                        </td>
                        <td>{item.event}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <PhotoPlaceholder
                label="PHOTO: CAMPUS GROUNDS"
                imageSrc="/eres-facade.jpg"
                imageAlt="Eulogio Rodriguez Elementary School facade and covered court at Biglang-Awa St., 11th Ave., Caloocan City"
                caption="Eulogio Rodriguez Elementary School facade, covered court, and entrance gate — Biglang-Awa St., 11th Ave., Caloocan City."
              />

              <div
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: '#ffffff',
                  padding: '1.125rem',
                  flex: 1,
                }}
              >
                <h2 className="serif" style={{ fontSize: '1.15rem', color: 'var(--navy)', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-light)' }}>
                  School Profile at a Glance
                </h2>
                <dl
                  style={{
                    margin: 0,
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr',
                    gap: '0.5rem 1rem',
                    fontSize: '0.875rem',
                  }}
                >
                  <dt style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>School ID:</dt>
                  <dd className="mono" style={{ margin: 0, fontWeight: 600 }}>{SCHOOL_PROFILE.schoolId}</dd>

                  <dt style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>Division:</dt>
                  <dd style={{ margin: 0 }}>{SCHOOL_PROFILE.division}</dd>

                  <dt style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>Grade Levels:</dt>
                  <dd style={{ margin: 0 }}>{SCHOOL_PROFILE.gradeLevels}</dd>

                  <dt style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>Founded:</dt>
                  <dd style={{ margin: 0 }}>1958 (Tandang Sora ES Annex)</dd>

                  <dt style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>Faculty Size:</dt>
                  <dd style={{ margin: 0 }}>~45 permanent teaching personnel</dd>

                  <dt style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>Campus Motto:</dt>
                  <dd className="mono" style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--navy)' }}>
                    #ERESWalangKapares • #SimplyERESistible
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DepEd Mission, Vision & Core Values */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">Department of Education Mandate</div>
            <h2 className="section__title">Mission, Vision &amp; Core Values</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: '1rem',
            }}
          >
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem', backgroundColor: '#ffffff' }}>
              <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
                DepEd Mission
              </h3>
              <p style={{ fontSize: '0.9375rem', marginBottom: 0 }}>{DEPED_MISSION_VISION.mission}</p>
            </div>

            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem', backgroundColor: '#ffffff' }}>
              <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
                DepEd Vision
              </h3>
              <p style={{ fontSize: '0.9375rem', marginBottom: 0 }}>{DEPED_MISSION_VISION.vision}</p>
            </div>

            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem', backgroundColor: '#ffffff' }}>
              <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
                Core Values
              </h3>
              <ul style={{ paddingLeft: '1.25rem', margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--navy)' }}>
                {DEPED_MISSION_VISION.coreValues.map((val) => (
                  <li key={val} style={{ marginBottom: '0.4rem' }}>{val}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Student Clubs & Organizations */}
      <section className="section section--surface">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">Co-Curricular Activities</div>
            <h2 className="section__title">Student Clubs &amp; Organizations</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1rem',
            }}
          >
            {CLUBS_ORGANIZATIONS.map((club) => (
              <div
                key={club.name}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '1.125rem',
                  backgroundColor: '#ffffff',
                }}
              >
                <h3 className="serif" style={{ fontSize: '1.125rem', color: 'var(--navy)', marginBottom: '0.375rem' }}>
                  {club.name}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: 0 }}>
                  {club.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher & Admin Directory */}
      <section id="directory" className="section">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <div className="section__eyebrow">School Administration, Faculty &amp; Staff</div>
              <h2 className="section__title">Teacher &amp; Admin Directory</h2>
            </div>

            <input
              type="search"
              placeholder="Search name, rank, or assignment..."
              value={directorySearch}
              onChange={(e) => setDirectorySearch(e.target.value)}
              aria-label="Search teacher and admin directory"
              style={{
                width: '100%',
                maxWidth: '300px',
                padding: '0.45rem 0.75rem',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                backgroundColor: '#ffffff',
              }}
            />
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
            Official roster from the Eulogio Rodriguez Elementary School LRMDS Organizational Chart
            and Faculty Directory ({DIRECTORY_ENTRIES.length} personnel).
          </p>

          <div className="filter-bar" role="group" aria-label="Filter directory by group" style={{ marginBottom: '1.25rem' }}>
            {DIRECTORY_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                className={`filter-btn ${selectedGroup === group ? 'filter-btn--active' : ''}`}
                onClick={() => setSelectedGroup(group)}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="civic-table-wrap">
            <table className="civic-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Position / Rank</th>
                  <th>Department</th>
                  <th>Grade, Section &amp; Assignments</th>
                </tr>
              </thead>
              <tbody>
                {filteredDirectory.map((entry) => (
                  <tr key={`${entry.group}-${entry.name}`}>
                    <td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{entry.name}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{entry.rank}</td>
                    <td>
                      <span className="tag tag--memo">{entry.group}</span>
                    </td>
                    <td>{entry.assignment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Transparency & SBM Corner */}
      <section id="transparency" className="section section--surface">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">Public Accountability</div>
            <h2 className="section__title">Transparency &amp; SBM Corner</h2>
          </div>

          <div className="civic-table-wrap">
            <table className="civic-table">
              <thead>
                <tr>
                  <th>Governance / Transparency Area</th>
                  <th>Current Status / Reference</th>
                </tr>
              </thead>
              <tbody>
                {SBM_TRANSPARENCY.map((row) => (
                  <tr key={row.item}>
                    <td style={{ fontWeight: 600, width: '32%' }}>{row.item}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
