import { ArticleCard } from '../components/Cards';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { articles } from '../data/articles';
import type { Page } from '../data/pages';

export function InsightsPage({ page }: { page: Page }) {
  return (
    <>
      <PageHero
        page={page}
        title="Insights on testing and AI."
        intro="Practical articles from our own work. No buzzwords, and nothing we would not do ourselves."
      />
      <section className="section" aria-label="Articles">
        <div className="container card-grid article-grid">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} as="h2" />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
