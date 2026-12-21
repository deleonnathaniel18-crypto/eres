import { AlertCircle } from 'lucide-react';
import { PhotoPlaceholder } from '../components/PhotoPlaceholder';
import {
  DIRECTORY_ENTRIES,
  SBM_TRANSPARENCY,
  SCHOOL_PROFILE,
} from '../data/schoolData';

export function AboutPage() {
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
              alignItems: 'start',
            }}
          >
            <div>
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
              <div className="civic-table-wrap">
                <table className="civic-table">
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

            <PhotoPlaceholder
              label="PHOTO: CAMPUS GROUNDS"
              imageSrc="/eres-facade.jpg"
              imageAlt="Eulogio Rodriguez Elementary School facade and covered court at Biglang-Awa St., 11th Ave., Caloocan City"
              caption="Eulogio Rodriguez Elementary School facade, covered court, and entrance gate — Biglang-Awa St., 11th Ave., Caloocan City."
            />
          </div>
        </div>
      </section>

      {/* Teacher & Admin Directory */}
      <section id="directory" className="section">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">School Administration &amp; Faculty</div>
            <h2 className="section__title">Teacher &amp; Admin Directory</h2>
          </div>

          <div className="verify-banner" style={{ marginBottom: '1.25rem' }}>
            <AlertCircle size={18} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Verification Notice:</strong> Current school head, faculty roster, and
              grade-level assignments change per school year. Entries below are structured
              placeholders to be updated directly by the ERES School Administration.
            </div>
          </div>

          <div className="civic-table-wrap">
            <table className="civic-table">
              <thead>
                <tr>
                  <th>Designation / Role</th>
                  <th>Assigned Official / Teacher</th>
                  <th>Office / Wing</th>
                  <th>Record Status</th>
                </tr>
              </thead>
              <tbody>
                {DIRECTORY_ENTRIES.map((entry) => (
                  <tr key={entry.role}>
                    <td style={{ fontWeight: 600 }}>{entry.role}</td>
                    <td>{entry.name}</td>
                    <td>{entry.officeOrGrade}</td>
                    <td>
                      <span className="tag tag--placeholder">{entry.status}</span>
                    </td>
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
