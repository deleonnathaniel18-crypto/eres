import { AlertCircle } from 'lucide-react';
import { GRADE_LEVELS, SCHOOL_CALENDAR, SCHOOL_PROFILE } from '../data/schoolData';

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

      <section id="calendar" className="section">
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
