import { Link } from 'react-router-dom';
import { SCHOOL_PROFILE } from '../data/schoolData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <img
              src="/eres-logo.png"
              alt="Eulogio Rodriguez Elementary School Seal"
              width={44}
              height={44}
              style={{
                borderRadius: '50%',
                objectFit: 'cover',
                flexShrink: 0,
                backgroundColor: 'transparent',
              }}
            />
            <h2 className="site-footer__heading" style={{ marginBottom: 0 }}>
              {SCHOOL_PROFILE.name}
            </h2>
          </div>
          <p className="site-footer__meta">
            DepEd School ID: <strong className="mono">{SCHOOL_PROFILE.schoolId}</strong>
            <br />
            {SCHOOL_PROFILE.division}
          </p>
          <p className="site-footer__text">
            <strong>Address:</strong> {SCHOOL_PROFILE.address}
          </p>
          <p className="site-footer__text">
            <strong>Office Hours:</strong> {SCHOOL_PROFILE.officeHours}
          </p>
        </div>

        <div>
          <h3 className="site-footer__subheading">Portal Navigation</h3>
          <ul className="site-footer__list">
            <li><Link to="/">Main School Portal</Link></li>
            <li><Link to="/bulletin">All Bulletins &amp; Advisories</Link></li>
            <li><Link to="/admissions">Enrollment Guide &amp; Forms</Link></li>
            <li><Link to="/academics">Academics (K–6 &amp; MATATAG)</Link></li>
            <li><Link to="/about">History, Directory &amp; SBM</Link></li>
            <li><Link to="/paper/en">Campus Paper — English Edition</Link></li>
            <li><Link to="/paper/fil">Pahayagang Pangkampus — Filipino</Link></li>
            <li><Link to="/contact">Contact &amp; Location Reference</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__subheading">Official Contact &amp; DepEd Links</h3>
          <ul className="site-footer__list">
            <li>
              <strong>Phone:</strong>{' '}
              <a href={SCHOOL_PROFILE.phoneHref} className="mono">
                {SCHOOL_PROFILE.phone}
              </a>
            </li>
            <li>
              <strong>DepEd Email:</strong>{' '}
              <a href={`mailto:${SCHOOL_PROFILE.email}`} className="mono">
                {SCHOOL_PROFILE.email}
              </a>
            </li>
            <li>
              <strong>School Email:</strong>{' '}
              <a href={`mailto:${SCHOOL_PROFILE.altEmail}`}>{SCHOOL_PROFILE.altEmail}</a>
            </li>
            <li>
              <strong>Facebook:</strong>{' '}
              <a href={SCHOOL_PROFILE.facebookUrl} target="_blank" rel="noreferrer">
                DepEd136622ERES
              </a>{' '}
              •{' '}
              <a href={SCHOOL_PROFILE.messengerUrl} target="_blank" rel="noreferrer">
                Messenger
              </a>
            </li>
            <li>
              <a href={SCHOOL_PROFILE.sdoWebsite} target="_blank" rel="noreferrer">
                DepEd SDO Caloocan (depedcaloocan.com)
              </a>
            </li>
            <li>
              SDO Email:{' '}
              <a href={`mailto:${SCHOOL_PROFILE.sdoEmail}`}>{SCHOOL_PROFILE.sdoEmail}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <span>
            Eulogio Rodriguez Elementary School (School ID: {SCHOOL_PROFILE.schoolId}) — Public
            School Information &amp; Campus Journalism Portal
          </span>
          <span>
            Items marked [PLACEHOLDER] require verification with the School Administration.
          </span>
        </div>
      </div>
    </footer>
  );
}
