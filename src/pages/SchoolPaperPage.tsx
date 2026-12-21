import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PhotoPlaceholder } from '../components/PhotoPlaceholder';
import {
  ENGLISH_ARTICLES,
  FILIPINO_ARTICLES,
  MASTHEAD_INFO,
  type EnglishCategory,
  type FilipinoCategory,
  type PaperArticle,
} from '../data/paperData';
import './SchoolPaperPage.css';

interface SchoolPaperPageProps {
  edition: 'en' | 'fil';
}

const EN_CATEGORIES: Array<'All' | EnglishCategory> = [
  'All',
  'News',
  'Feature',
  'Opinion',
  'Science',
  'Sports',
  'Literary',
];

const FIL_CATEGORIES: Array<'Lahat' | FilipinoCategory> = [
  'Lahat',
  'Pangunahing Balita',
  'Balitang Pampaaralan',
  'Lathalain',
  'Editoryal / Opinyon',
  'Agham at Teknolohiya',
  'Pampalakasan',
  'Panitikan',
];

export function SchoolPaperPage({ edition }: SchoolPaperPageProps) {
  const navigate = useNavigate();
  const isFilipino = edition === 'fil';
  const allLabel = isFilipino ? 'Lahat' : 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(allLabel);

  useEffect(() => {
    setSelectedCategory(isFilipino ? 'Lahat' : 'All');
  }, [isFilipino]);

  const articles = isFilipino ? FILIPINO_ARTICLES : ENGLISH_ARTICLES;
  const masthead = isFilipino ? MASTHEAD_INFO.fil : MASTHEAD_INFO.en;
  const categories = isFilipino ? FIL_CATEGORIES : EN_CATEGORIES;

  const filteredArticles =
    selectedCategory === allLabel
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  // Broadsheet sections when showing All / Lahat
  const leadStory = articles.find((a) => a.isFeatured) ?? articles[0];
  const newsAndFeature = articles.filter(
    (a) =>
      a.slug !== leadStory.slug &&
      (a.category === 'News' ||
        a.category === 'Feature' ||
        a.category === 'Balitang Pampaaralan' ||
        a.category === 'Lathalain')
  );
  const opinionStory = articles.find(
    (a) => a.category === 'Opinion' || a.category === 'Editoryal / Opinyon'
  );
  const sidebarStories = articles.filter(
    (a) =>
      a.category === 'Science' ||
      a.category === 'Sports' ||
      a.category === 'Literary' ||
      a.category === 'Agham at Teknolohiya' ||
      a.category === 'Pampalakasan' ||
      a.category === 'Panitikan'
  );

  const renderByline = (article: PaperArticle) => (
    <div className="broadsheet-byline">
      <span>
        {isFilipino ? 'Ni' : 'By'} <strong>{article.author}</strong>, {article.gradeLevel}
      </span>
      <span className="mono">{article.readTime}</span>
    </div>
  );

  return (
    <div className={`paper-shell ${isFilipino ? 'paper-shell--fil' : 'paper-shell--en'}`}>
      {/* Top Edition Switcher */}
      <div className="edition-switcher">
        <div className="container edition-switcher__inner">
          <span className="edition-switcher__label">
            {isFilipino ? 'Pahayagang Pangkampus:' : 'Campus Journalism Edition:'}
          </span>
          <div className="edition-switcher__tabs" role="tablist" aria-label="School Paper Edition">
            <button
              type="button"
              role="tab"
              aria-selected={!isFilipino}
              className={`edition-tab ${!isFilipino ? 'edition-tab--active' : ''}`}
              onClick={() => navigate('/paper/en')}
            >
              English Edition
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isFilipino}
              className={`edition-tab ${isFilipino ? 'edition-tab--active-fil' : ''}`}
              onClick={() => navigate('/paper/fil')}
            >
              Edisyong Filipino
            </button>
          </div>
        </div>
      </div>

      {/* Broadsheet Masthead */}
      <header className="masthead">
        <div className="container">
          <div className="masthead__top-rule" />
          <div className="masthead__inner">
            <div className="masthead__kicker">{masthead.subtitle}</div>
            <h1 className="masthead__title">{masthead.publicationName}</h1>
            <div className="masthead__meta-bar">
              <span>{masthead.issueLine}</span>
              <span>{masthead.adviserNote}</span>
            </div>
          </div>
          <div className="masthead__bottom-rule" />
        </div>
      </header>

      {/* Category Filter Bar */}
      <div className="paper-filters">
        <div className="container paper-filters__inner">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`paper-filter-btn ${
                selectedCategory === cat ? 'paper-filter-btn--active' : ''
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Broadsheet Content */}
      <main className="container broadsheet-main">
        {selectedCategory === allLabel ? (
          <div className="broadsheet-grid">
            {/* Main Left + Center Columns */}
            <div className="broadsheet-primary">
              {/* Featured Headline Story */}
              <article className="lead-story">
                <div className="broadsheet-kicker">{leadStory.category}</div>
                <h2 className="lead-story__headline">
                  <Link to={`/paper/${edition}/article/${leadStory.slug}`}>
                    {leadStory.title}
                  </Link>
                </h2>
                <p className="lead-story__deck">{leadStory.deck}</p>
                {renderByline(leadStory)}

                <div className="lead-story__body-grid">
                  <PhotoPlaceholder
                    variant="broadsheet"
                    label={leadStory.photoLabel}
                    imageSrc={leadStory.photoSrc}
                    caption={leadStory.photoCaption}
                  />
                  <div>
                    <p className="lead-story__excerpt">{leadStory.body[0]}</p>
                    <p className="lead-story__excerpt">{leadStory.body[1]}</p>
                    <Link
                      to={`/paper/${edition}/article/${leadStory.slug}`}
                      className="broadsheet-readmore"
                    >
                      {isFilipino ? 'Basahin ang buong balita →' : 'Read full article →'}
                    </Link>
                  </div>
                </div>
              </article>

              {/* 2-Column News & Feature Section */}
              <section className="broadsheet-two-col" aria-label="News and Features">
                {newsAndFeature.map((article) => (
                  <article key={article.slug} className="broadsheet-article-card">
                    <div className="broadsheet-kicker">{article.category}</div>
                    <h3 className="broadsheet-article-card__title">
                      <Link to={`/paper/${edition}/article/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    {renderByline(article)}
                    <p className="broadsheet-article-card__deck">{article.deck}</p>
                    <p className="broadsheet-article-card__excerpt">{article.body[0]}</p>
                    <Link
                      to={`/paper/${edition}/article/${article.slug}`}
                      className="broadsheet-readmore"
                    >
                      {isFilipino ? 'Magpatuloy sa pagbasa →' : 'Continue reading →'}
                    </Link>
                  </article>
                ))}
              </section>
            </div>

            {/* Right Sidebar: Opinion / Editorial + Sports / Sci-Tech / Literary */}
            <aside className="broadsheet-sidebar">
              {opinionStory && (
                <section className="sidebar-box sidebar-box--opinion">
                  <div className="sidebar-box__header">
                    {isFilipino ? 'Editoryal at Opinyon' : 'Opinion / Editorial'}
                  </div>
                  <h3 className="sidebar-box__title">
                    <Link to={`/paper/${edition}/article/${opinionStory.slug}`}>
                      {opinionStory.title}
                    </Link>
                  </h3>
                  {renderByline(opinionStory)}
                  <p className="sidebar-box__excerpt">{opinionStory.body[0]}</p>
                  <Link
                    to={`/paper/${edition}/article/${opinionStory.slug}`}
                    className="broadsheet-readmore"
                  >
                    {isFilipino ? 'Basahin ang editoryal →' : 'Read editorial →'}
                  </Link>
                </section>
              )}

              <section className="sidebar-box">
                <div className="sidebar-box__header">
                  {isFilipino
                    ? 'Agham, Pampalakasan at Panitikan'
                    : 'Sci-Tech, Sports & Literary'}
                </div>
                <div className="sidebar-list">
                  {sidebarStories.map((story) => (
                    <article key={story.slug} className="sidebar-list__item">
                      <div className="broadsheet-kicker">{story.category}</div>
                      <h4 className="sidebar-list__title">
                        <Link to={`/paper/${edition}/article/${story.slug}`}>{story.title}</Link>
                      </h4>
                      {renderByline(story)}
                      <p className="sidebar-list__deck">{story.deck}</p>
                    </article>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        ) : (
          /* Filtered Category View */
          <section className="filtered-paper-grid" aria-label={`Category: ${selectedCategory}`}>
            {filteredArticles.map((article) => (
              <article key={article.slug} className="broadsheet-article-card broadsheet-article-card--boxed">
                <div className="broadsheet-kicker">{article.category}</div>
                <h2 className="broadsheet-article-card__title">
                  <Link to={`/paper/${edition}/article/${article.slug}`}>{article.title}</Link>
                </h2>
                {renderByline(article)}
                <p className="broadsheet-article-card__deck">{article.deck}</p>
                <p className="broadsheet-article-card__excerpt">{article.body[0]}</p>
                <Link
                  to={`/paper/${edition}/article/${article.slug}`}
                  className="broadsheet-readmore"
                >
                  {isFilipino ? 'Basahin ang buong artikulo →' : 'Read full article →'}
                </Link>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
