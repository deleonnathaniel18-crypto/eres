import { AlertCircle } from 'lucide-react';
import { DOWNLOADABLE_FORMS, SCHOOL_PROFILE } from '../data/schoolData';

export function AdmissionsPage() {
  return (
    <div>
      <section className="section section--surface">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">Parent &amp; Guardian Guide</div>
            <h1 className="section__title">Enrollment Guide &amp; Requirements</h1>
          </div>

          <p style={{ maxWidth: '68ch' }}>
            Enrollment at <strong>{SCHOOL_PROFILE.name}</strong> (School ID:{' '}
            <span className="mono">{SCHOOL_PROFILE.schoolId}</span>) is free of tuition and
            follows Department of Education (DepEd) public school admission policies.
          </p>

          <div className="verify-banner" style={{ marginTop: '1rem' }}>
            <AlertCircle size={18} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Schedule Notice:</strong> Exact enrollment dates, sectioning lists, and
              online pre-registration links for SY 2026–2027 are posted by the School Registrar and
              SDO Caloocan prior to Early Registration and Oplan Balik Eskwela.
            </div>
          </div>
        </div>
      </section>

      <section id="checklist" className="section">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">Step-by-Step</div>
            <h2 className="section__title">Enrollment Checklist by Learner Type</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
            }}
          >
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem' }}>
              <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.625rem' }}>
                1. Incoming Kindergarten
              </h3>
              <ul style={{ paddingLeft: '1.125rem', margin: 0, fontSize: '0.9375rem' }}>
                <li>Accomplished Basic Education Enrollment Form (BEEF).</li>
                <li>Photocopy of PSA Birth Certificate (bring original for verification).</li>
                <li>Age eligibility per DepEd Kindergarten cut-off guidelines.</li>
                <li>If PSA is unavailable: Barangay Certificate or Baptismal Certificate (subject to late registration follow-up).</li>
              </ul>
            </div>

            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem' }}>
              <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.625rem' }}>
                2. Incoming Grade 1
              </h3>
              <ul style={{ paddingLeft: '1.125rem', margin: 0, fontSize: '0.9375rem' }}>
                <li>Kindergarten Certificate of Completion / ECCD Checklist.</li>
                <li>Photocopy of PSA Birth Certificate.</li>
                <li>Accomplished Basic Education Enrollment Form (BEEF).</li>
                <li>Learner Reference Number (LRN) if previously enrolled in a DepEd-recognized Kindergarten.</li>
              </ul>
            </div>

            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem' }}>
              <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.625rem' }}>
                3. Continuing Pupils (Grades 2–6)
              </h3>
              <ul style={{ paddingLeft: '1.125rem', margin: 0, fontSize: '0.9375rem' }}>
                <li>Confirm enrollment status with previous class adviser during Brigada Eskwela / Enrollment Week.</li>
                <li>Present School Form 9 (SF 9 / Report Card) from the previous grade level.</li>
                <li>Update parent/guardian contact number and Barangay 100 / Caloocan address for LIS records.</li>
              </ul>
            </div>

            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem' }}>
              <h3 className="serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.625rem' }}>
                4. Transferees (From Other Schools)
              </h3>
              <ul style={{ paddingLeft: '1.125rem', margin: 0, fontSize: '0.9375rem' }}>
                <li>Original SF 9 (Form 138 / Report Card) with Learner Reference Number (LRN).</li>
                <li>Photocopy of PSA Birth Certificate.</li>
                <li>Accomplished BEEF submitted to the ERES Registrar Desk.</li>
                <li>SF 10 (Form 137) will be requested school-to-school by the Registrar.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="forms" className="section section--surface">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <div className="section__eyebrow">School Records &amp; Templates</div>
              <h2 className="section__title">Downloadable &amp; Office Forms</h2>
            </div>
            <a
              href="https://drive.google.com/drive/folders/1u-twNgFjaa2MO8Lz9K3tQ2755wDuJZaq?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Open ERES Forms Folder (Google Drive) →
            </a>
          </div>

          <div className="civic-table-wrap">
            <table className="civic-table">
              <thead>
                <tr>
                  <th>Form Code</th>
                  <th>Document Title</th>
                  <th>Purpose</th>
                  <th>Format / Availability</th>
                </tr>
              </thead>
              <tbody>
                {DOWNLOADABLE_FORMS.map((form) => (
                  <tr key={form.code}>
                    <td className="mono" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {form.code}
                    </td>
                    <td style={{ fontWeight: 600 }}>{form.title}</td>
                    <td>{form.purpose}</td>
                    <td>
                      <div>{form.format}</div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--ink-secondary)' }}>
                        {form.availability}
                      </div>
                    </td>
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
