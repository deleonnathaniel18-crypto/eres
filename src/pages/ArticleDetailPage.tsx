import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PhotoPlaceholder } from '../components/PhotoPlaceholder';
import { ENGLISH_ARTICLES, FILIPINO_ARTICLES, MASTHEAD_INFO } from '../data/paperData';
import './SchoolPaperPage.css';

export function ArticleDetailPage() {
  const { edition, slug } = useParams<{ edition: string; slug: string }>();
  const isFilipino = edition === 'fil';
  const articles = isFilipino ? FILIPINO_ARTICLES : ENGLISH_ARTICLES;
  const masthead = isFilipino ? MASTHEAD_INFO.fil : MASTHEAD_INFO.en;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="paper-shell">
        <div className="container" style={{ padding: '3rem 1rem' }}>
          <h1 className="serif" style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
            {isFilipino ? 'Hindi nakita ang artikulo' : 'Article not found'}
          </h1>
          <Link to={isFilipino ? '/paper/fil' : '/paper/en'} className="btn btn-primary">
            <ArrowLeft size={16} />
            {isFilipino ? 'Bumalik sa Pahayagan' : 'Back to School Paper'}
          </Link>
        </div>
      </div>
    );
  }

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <div className={`paper-shell ${isFilipino ? 'paper-shell--fil' : 'paper-shell--en'}`}>
      <div className="edition-switcher">
        <div className="container edition-switcher__inner">
          <Link
            to={isFilipino ? '/paper/fil' : '/paper/en'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              fontWeight: 600,
              fontSize: '0.875rem',
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={16} />
            {isFilipino
              ? `Bumalik sa ${masthead.publicationName}`
              : `Back to ${masthead.publicationName}`}
          </Link>

          <Link
            to={isFilipino ? '/paper/en' : '/paper/fil'}
            style={{ fontSize: '0.8125rem', fontWeight: 600 }}
          >
            {isFilipino ? 'Switch to English Edition →' : 'Lumipat sa Edisyong Filipino →'}
          </Link>
        </div>
      </div>

      <article className="container" style={{ maxWidth: '820px', paddingTop: '2rem' }}>
        <div className="broadsheet-kicker">{article.category}</div>
        <h1
          className="serif"
          style={{
            fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: '0.75rem',
          }}
        >
          {article.title}
        </h1>
        <p
          className="serif"
          style={{
            fontSize: '1.125rem',
            color: 'var(--ink-secondary)',
            marginBottom: '1rem',
          }}
        >
          {article.deck}
        </p>

        <div className="broadsheet-byline" style={{ marginBottom: '1.5rem' }}>
          <span>
            {isFilipino ? 'Ni' : 'By'} <strong>{article.author}</strong> ({article.gradeLevel}) •{' '}
            {article.adviserPlaceholder}
          </span>
          <span className="mono">
            {article.date} • {article.readTime}
          </span>
        </div>

        <div style={{ marginBottom: '1.75rem' }}>
          <PhotoPlaceholder
            variant="broadsheet"
            label={article.photoLabel}
            imageSrc={article.photoSrc}
            caption={article.photoCaption}
          />
        </div>

        <div className="article-body" style={{ fontSize: '1.0625rem', lineHeight: 1.75 }}>
          {article.body.map((paragraph, idx) => (
            <p key={idx} style={{ marginBottom: '1.25rem' }}>
              {paragraph}
            </p>
          ))}
        </div>

        <section
          style={{
            marginTop: '2.5rem',
            paddingTop: '1.5rem',
            borderTop: '2px solid var(--border-strong)',
          }}
        >
          <h2 className="serif" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
            {isFilipino ? 'Iba Pang Artikulo sa Isyung Ito' : 'More From This Issue'}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
            }}
          >
            {related.map((item) => (
              <div
                key={item.slug}
                style={{
                  border: '1px solid var(--border)',
                  backgroundColor: '#ffffff',
                  padding: '0.875rem',
                }}
              >
                <div className="broadsheet-kicker">{item.category}</div>
                <h3 className="serif" style={{ fontSize: '1rem', marginBottom: '0.375rem' }}>
                  <Link
                    to={`/paper/${edition}/article/${item.slug}`}
                    style={{ color: 'var(--ink-primary)', textDecoration: 'none' }}
                  >
                    {item.title}
                  </Link>
                </h3>
                <div style={{ fontSize: '0.78125rem', color: 'var(--ink-secondary)' }}>
                  {item.author} ({item.gradeLevel})
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
