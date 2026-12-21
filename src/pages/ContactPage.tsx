import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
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
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <h2 className="serif" style={{ fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
                Official School Contact Channels
              </h2>
              <p style={{ marginBottom: '1rem' }}>
                <strong>School Name:</strong> {SCHOOL_PROFILE.name}
                <br />
                <strong>DepEd School ID:</strong> <span className="mono">{SCHOOL_PROFILE.schoolId}</span>
                <br />
                <strong>Address:</strong> {SCHOOL_PROFILE.address}
                <br />
                <strong>Office Hours:</strong> {SCHOOL_PROFILE.officeHours}
              </p>

              <ul
                style={{
                  listStyle: 'none',
                  padding: '0.875rem 0',
                  margin: 0,
                  borderTop: '1px solid var(--border-light)',
                  borderBottom: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  fontSize: '0.9375rem',
                }}
              >
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={16} strokeWidth={1.75} style={{ color: 'var(--navy)', flexShrink: 0 }} />
                  <span>
                    <strong>Landline:</strong>{' '}
                    <a href={SCHOOL_PROFILE.phoneHref} className="mono">
                      {SCHOOL_PROFILE.phone}
                    </a>
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={16} strokeWidth={1.75} style={{ color: 'var(--navy)', flexShrink: 0 }} />
                  <span>
                    <strong>Official DepEd Email:</strong>{' '}
                    <a href={`mailto:${SCHOOL_PROFILE.email}`} className="mono">
                      {SCHOOL_PROFILE.email}
                    </a>
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={16} strokeWidth={1.75} style={{ color: 'var(--navy)', flexShrink: 0 }} />
                  <span>
                    <strong>School Email:</strong>{' '}
                    <a href={`mailto:${SCHOOL_PROFILE.altEmail}`}>{SCHOOL_PROFILE.altEmail}</a>
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MessageCircle size={16} strokeWidth={1.75} style={{ color: 'var(--navy)', flexShrink: 0 }} />
                  <span>
                    <strong>Facebook Page:</strong>{' '}
                    <a href={SCHOOL_PROFILE.facebookUrl} target="_blank" rel="noreferrer">
                      facebook.com/DepEd136622ERES
                    </a>
                  </span>
                </li>
              </ul>

              <div
                style={{
                  marginTop: '1rem',
                  padding: '0.75rem 0.875rem',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.875rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <strong style={{ color: 'var(--navy)' }}>Walk-In &amp; Records Desk:</strong>{' '}
                For SF 9 / SF 10 requests, enrollment verification, and transferee clearances,
                please bring a valid parent/guardian ID during office hours.
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '1.125rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <a
                  href={SCHOOL_PROFILE.messengerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle size={16} strokeWidth={1.75} />
                  Message on Messenger
                </a>
                <a
                  href={SCHOOL_PROFILE.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  Visit Facebook Page
                </a>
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
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  overflow: 'hidden',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <iframe
                  title="Eulogio Rodriguez Elementary School Location Map"
                  src="https://maps.google.com/maps?q=Eulogio+Rodriguez+Elementary+School+Biglang-Awa+St+11th+Ave+Caloocan+City&t=&z=17&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="260"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
