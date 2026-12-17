import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { articlePath, formatDate, readingMinutes, type Article } from '../data/articles';
import { workItem } from '../data/caseStudies';
import { serviceGroups, servicePages, servicePath } from '../data/servicePages';

type Level = 'h2' | 'h3';

/** One project: image, text, and links to its case study and source code. */
export function WorkCard({
  name,
  text,
  as: H = 'h3',
}: {
  name: string;
  text?: string;
  as?: Level;
}) {
  const w = workItem(name);
  return (
    <article className="agent-card work-card" aria-label={name}>
      <div className="agent-card-media">
        <img
          src={w.image.src}
          alt={w.image.alt}
          width={w.image.width}
          height={w.image.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="agent-card-body">
        <p className="project-kind">{w.kind}</p>
        <H>
          <a href={w.path}>{name}</a>
        </H>
        <p>{text ?? w.summary}</p>
        <p className="links">
          <a href={w.path}>
            Case study<span className="sr-only">: {name}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
          <a href={w.repo}>
            Source code<span className="sr-only"> for {name}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
    </article>
  );
}

export function ArticleCard({ article, as: H = 'h3' }: { article: Article; as?: Level }) {
  return (
    <article className="card article-card">
      <p className="project-kind">{article.topic}</p>
      <H>
        <a href={articlePath(article.slug)}>{article.headline}</a>
      </H>
      <p>{article.description}</p>
      <p className="meta">
        <time dateTime={article.published}>{formatDate(article.published)}</time> ·{' '}
        {readingMinutes(article)} min read
      </p>
    </article>
  );
}

/** All services in their three groups. */
export function ServiceGroups() {
  return (
    <div className="service-groups">
      {serviceGroups.map((g) => (
        <section key={g.id} aria-labelledby={`group-${g.id}`}>
          <h3 id={`group-${g.id}`} className="group-title">
            {g.name}
          </h3>
          <div className="card-grid service-cards">
            {servicePages
              .filter((s) => s.group === g.id)
              .map((s) => (
                <article key={s.slug} className="card service-card">
                  <h4>
                    <a href={servicePath(s.slug)}>{s.name}</a>
                  </h4>
                  <p>{s.summary}</p>
                  <ArrowRight size={18} aria-hidden="true" />
                </article>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
