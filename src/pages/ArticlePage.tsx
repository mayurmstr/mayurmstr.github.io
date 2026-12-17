import { ArrowRight } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { formatDate, readingMinutes, type Article, type Block } from '../data/articles';
import { workItem } from '../data/caseStudies';
import type { Page } from '../data/pages';
import { servicePages, servicePath } from '../data/servicePages';
import { site } from '../data/site';

/** Shows `backticked` parts of a text as code. */
function Rich({ text }: { text: string }) {
  return text
    .split('`')
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <span key={i}>{part}</span>));
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === 'string') {
    return (
      <p>
        <Rich text={block} />
      </p>
    );
  }
  if ('code' in block) {
    return (
      <pre tabIndex={0}>
        <code>{block.code}</code>
      </pre>
    );
  }
  return (
    <ul className="plain-list">
      {block.list.map((l) => (
        <li key={l}>
          <Rich text={l} />
        </li>
      ))}
    </ul>
  );
}

export function ArticlePage({ page, article }: { page: Page; article: Article }) {
  const service = servicePages.find((s) => s.slug === article.service);
  return (
    <>
      <PageHero page={page} title={article.headline}>
        <p className="byline">
          By <a href="/about/">{site.founder}</a> ·{' '}
          <time dateTime={article.published}>{formatDate(article.published)}</time> ·{' '}
          {readingMinutes(article)} min read
        </p>
      </PageHero>
      <article className="section section-white">
        <div className="container article-body">
          <p className="article-intro">{article.intro}</p>
          {article.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </section>
          ))}
          {article.sources && (
            <section>
              <h2>Sources</h2>
              <ul className="plain-list">
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="card article-next">
            <h2>Keep going</h2>
            <ul className="related">
              {service && (
                <li>
                  <a href={servicePath(service.slug)}>
                    Our service: {service.name} <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </li>
              )}
              <li>
                <a href={workItem(article.work).path}>
                  Case study: {article.work} <ArrowRight size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
