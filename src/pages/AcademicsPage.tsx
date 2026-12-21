import { AlertCircle, ExternalLink } from 'lucide-react';
import {
  DEPED_PORTALS,
  DEPED_TV_PLAYLISTS,
  GRADE_LEVELS,
  SCHOOL_CALENDAR,
  SCHOOL_PROFILE,
  SLM_FOLDERS,
  TEACHING_AND_LIBRARY_RESOURCES,
} from '../data/schoolData';

export function AcademicsPage() {
  return (
    <div>
      <section className="section section--surface">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">Instruction &amp; Curriculum</div>
            <h1 className="section__title">Academics (Kindergarten to Grade 6)</h1>
          </div>

          <p style={{ maxWidth: '68ch' }}>
            {SCHOOL_PROFILE.name} delivers basic elementary education aligned with the{' '}
            <strong>{SCHOOL_PROFILE.curriculum}</strong> under the supervision of the DepEd
            Schools Division Office of Caloocan.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              marginTop: '1.5rem',
            }}
          >
            {GRADE_LEVELS.map((level) => (
              <div
                key={level.grades}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  backgroundColor: '#ffffff',
                  padding: '1.25rem',
                }}
              >
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--ochre-dark)', fontWeight: 600 }}>
                  {level.stage}
                </div>
                <h2 className="serif" style={{ fontSize: '1.375rem', color: 'var(--navy)', margin: '0.25rem 0 0.625rem' }}>
                  {level.grades}
                </h2>
                <p style={{ fontSize: '0.9375rem' }}>{level.focus}</p>
                <p style={{ fontSize: '0.8125rem', color: 'var(--ink-secondary)', marginBottom: 0 }}>
                  <strong>Note:</strong> {level.notes}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LRMDS Learning Materials & Library Resources */}
      <section id="lrmds" className="section">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">ERES LRMDS Portal Resources</div>
            <h2 className="section__title">Self-Learning Modules (SLMs) &amp; Library</h2>
          </div>

          <p style={{ maxWidth: '72ch', color: 'var(--ink-secondary)', marginBottom: '1.25rem' }}>
            Direct access to grade-level Self-Learning Modules, Learning Activity Sheets,
            the ERES Library OPAC, and DepEd digital learning portals.
          </p>

          <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
            Grade-Level SLMs &amp; Activity Sheets (Google Drive)
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.625rem',
              marginBottom: '2rem',
            }}
          >
            {SLM_FOLDERS.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
                style={{ justifyContent: 'space-between', textAlign: 'left' }}
              >
                <span>{item.label}</span>
                <ExternalLink size={14} strokeWidth={1.75} />
              </a>
            ))}
          </div>

          <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
            Library OPAC, Teaching &amp; Student Resources
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            {TEACHING_AND_LIBRARY_RESOURCES.map((res) => (
              <a
                key={res.title}
                href={res.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '1rem',
                  backgroundColor: '#ffffff',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <strong style={{ color: 'var(--navy)', fontSize: '1rem' }}>{res.title}</strong>
                  <ExternalLink size={14} strokeWidth={1.75} style={{ color: 'var(--ochre-dark)', flexShrink: 0 }} />
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-secondary)', marginBottom: 0 }}>
                  {res.description}
                </p>
              </a>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '1.5rem',
            }}
          >
            <div>
              <h3 className="serif" style={{ fontSize: '1.15rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
                DepEd TV Playlists (YouTube)
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {DEPED_TV_PLAYLISTS.map((pl) => (
                  <a
                    key={pl.label}
                    href={pl.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.8125rem' }}
                  >
                    {pl.label}
                    <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="serif" style={{ fontSize: '1.15rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
                Official DepEd &amp; SDO Caloocan Portals
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {DEPED_PORTALS.map((portal) => (
                  <a
                    key={portal.label}
                    href={portal.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.8125rem' }}
                  >
                    {portal.label}
                    <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="calendar" className="section section--surface">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">Annual Schedule</div>
            <h2 className="section__title">School Calendar &amp; Brigada Eskwela</h2>
          </div>

          <div className="verify-banner" style={{ marginBottom: '1.25rem' }}>
            <AlertCircle size={18} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Calendar Note:</strong> Exact opening, examination, and Brigada Eskwela dates
              are governed by the annual DepEd School Calendar Department Order and SDO Caloocan
              memoranda.
            </div>
          </div>

          <div className="civic-table-wrap">
            <table className="civic-table">
              <thead>
                <tr>
                  <th>Typical Period</th>
                  <th>School Activity</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {SCHOOL_CALENDAR.map((item) => (
                  <tr key={item.activity}>
                    <td className="mono" style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>
                      {item.period}
                    </td>
                    <td style={{ fontWeight: 600 }}>{item.activity}</td>
                    <td>{item.notes}</td>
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
