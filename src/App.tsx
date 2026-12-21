import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BulletinPage } from './pages/BulletinPage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { SchoolPaperPage } from './pages/SchoolPaperPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Eulogio Rodriguez Elementary School | DepEd School ID 136622',
    description:
      'Official public school portal of Eulogio Rodriguez Elementary School (School ID: 136622), Corner Biglang-Awa St., 11th Ave., Caloocan City.',
  },
  '/bulletin': {
    title: 'Bulletins & Advisories | Eulogio Rodriguez Elementary School',
    description:
      'Official school bulletins, DepEd memoranda, enrollment schedules, and weather advisories for Eulogio Rodriguez Elementary School.',
  },
  '/about': {
    title: 'About, History & Directory | Eulogio Rodriguez Elementary School',
    description:
      'School history since 1958, DepEd Mission and Vision, official Teacher & Admin Directory, clubs, and SBM transparency updates.',
  },
  '/academics': {
    title: 'Academics, MATATAG & LRMDS | Eulogio Rodriguez Elementary School',
    description:
      'Kindergarten to Grade 6 MATATAG Curriculum, Self-Learning Modules (SLMs), Library OPAC, DepEd TV, and school calendar.',
  },
  '/admissions': {
    title: 'Enrollment Guide & Forms | Eulogio Rodriguez Elementary School',
    description:
      'Enrollment checklist, documentary requirements (PSA, SF 9, SF 10), and downloadable school forms for Kindergarten to Grade 6.',
  },
  '/contact': {
    title: 'Contact & Location | Eulogio Rodriguez Elementary School',
    description:
      'Contact Eulogio Rodriguez Elementary School at (02) 8352-3165, 136622@deped.gov.ph, or Corner Biglang-Awa St., 11th Ave., Caloocan City.',
  },
  '/paper/en': {
    title: 'Campus Paper (English Edition) | Eulogio Rodriguez Elementary School',
    description:
      'Official English campus publication of Eulogio Rodriguez Elementary School featuring student news, features, opinions, science, sports, and literary works.',
  },
  '/paper/fil': {
    title: 'Pahayagang Pangkampus (Filipino) | Eulogio Rodriguez Elementary School',
    description:
      'Opisyal na pahayagang pangkampus sa Filipino ng Mababang Paaralan ng Eulogio Rodriguez, Lungsod ng Caloocan.',
  },
};

function ScrollAndMetaHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? {
      title: 'Eulogio Rodriguez Elementary School | DepEd School ID 136622',
      description:
        'Official public school portal and campus paper of Eulogio Rodriguez Elementary School (School ID: 136622), Caloocan City.',
    };
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollAndMetaHandler />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bulletin" element={<BulletinPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/paper" element={<Navigate to="/paper/en" replace />} />
            <Route path="/paper/en" element={<SchoolPaperPage edition="en" />} />
            <Route path="/paper/fil" element={<SchoolPaperPage edition="fil" />} />
            <Route path="/paper/:edition/article/:slug" element={<ArticleDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
