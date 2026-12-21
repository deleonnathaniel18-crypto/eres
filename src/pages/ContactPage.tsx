import { AlertCircle, MapPin } from 'lucide-react';
import { SCHOOL_PROFILE } from '../data/schoolData';

export function ContactPage() {
  return (
    <div>
      <section className="section section--surface">
        <div className="container">
          <div className="section__header">
            <div className="section__eyebrow">School Office &amp; Directions</div>
            <h1 className="section__title">Contact &amp; Location Reference</h1>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '1.5rem',
            }}
          >
            <div
              style={{
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                backgroundColor: '#ffffff',
                padding: '1.25rem',
              }}
            >
              <h2 className="serif" style={{ fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
                Campus Address &amp; Office Hours
              </h2>
              <p>
                <strong>School Name:</strong> {SCHOOL_PROFILE.name}
                <br />
                <strong>DepEd School ID:</strong> <span className="mono">{SCHOOL_PROFILE.schoolId}</span>
                <br />
                <strong>Address:</strong> {SCHOOL_PROFILE.address}
                <br />
                <strong>Office Hours:</strong> {SCHOOL_PROFILE.officeHours}
              </p>

              <div className="verify-banner" style={{ marginTop: '1rem' }}>
                <AlertCircle size={18} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Contact Verification Note:</strong> Legacy directory records list phone{' '}
                  <span className="mono">352-35-66</span> and email{' '}
                  <span className="mono">eres.lrmdsportal@gmail.com</span>. Because Metro Manila
                  landlines transitioned to 8-digit numbers and school emails may change, please
                  confirm current direct lines in person or via SDO Caloocan.
                </div>
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                backgroundColor: '#ffffff',
                padding: '1.25rem',
              }}
            >
              <h2 className="serif" style={{ fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
                <MapPin size={18} strokeWidth={1.75} style={{ verticalAlign: 'text-bottom', marginRight: '0.375rem' }} />
                Location &amp; Landmark Reference
              </h2>
              <p style={{ fontSize: '0.9375rem' }}>
                The campus is situated at the corner of <strong>Biglang-Awa Street</strong> and{' '}
                <strong>11th Avenue</strong> in Barangay 100, Grace Park, South Caloocan.
              </p>
              <ul style={{ paddingLeft: '1.125rem', fontSize: '0.9375rem', marginBottom: '1rem' }}>
                <li>
                  <strong>Corridor Access:</strong> Accessible via 10th/11th Avenue and Rizal
                  Avenue Extension (Grace Park).
                </li>
                <li>
                  <strong>Nearest Rail Stations:</strong> LRT-1 5th Avenue Station and LRT-1
                  Monumento Station.
                </li>
                <li>
                  <strong>Division Office:</strong>{' '}
                  <a href={SCHOOL_PROFILE.sdoWebsite} target="_blank" rel="noreferrer">
                    {SCHOOL_PROFILE.sdoWebsite}
                  </a>{' '}
                  ({SCHOOL_PROFILE.sdoEmail})
                </li>
              </ul>

              <div
                style={{
                  border: '1px dashed var(--border)',
                  backgroundColor: 'var(--bg-surface)',
                  padding: '1rem',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.875rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--navy)', fontWeight: 600 }}>
                  [MAP REFERENCE PLACEHOLDER]
                </div>
                Corner Biglang-Awa St., 11th Ave., Barangay 100, Zone 9, District II, Grace Park,
                Caloocan City, Metro Manila. Embed verified OpenStreetMap / Google Maps iframe upon
                deployment.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
