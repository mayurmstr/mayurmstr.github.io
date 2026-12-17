import { WorkCard } from '../components/Cards';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { SectionHead } from '../components/SectionHead';
import { caseStudies, workItem } from '../data/caseStudies';
import type { Page } from '../data/pages';

const groups = [
  {
    id: 'agents',
    kicker: 'AI agents',
    title: 'Agents you can run today.',
    items: caseStudies.filter((c) => workItem(c.name).isAgent),
  },
  {
    id: 'testing',
    kicker: 'Testing',
    title: 'Tools that prove software works.',
    items: caseStudies.filter((c) => !workItem(c.name).isAgent),
  },
];

export function WorkPage({ page }: { page: Page }) {
  return (
    <>
      <PageHero
        page={page}
        title="Our work, open for inspection."
        intro="These are products we designed, built and published ourselves. Each one is open source, so you can read the code, run it and judge the quality before you hire us."
      />
      {groups.map((g, i) => (
        <section
          key={g.id}
          id={g.id}
          className={i === 1 ? 'section section-white' : 'section'}
          aria-labelledby={`${g.id}-title`}
        >
          <div className="container">
            <SectionHead id={g.id} kicker={g.kicker} title={g.title} />
            <div className="evidence-grid">
              {g.items.map((c) => (
                <WorkCard key={c.slug} name={c.name} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="Want something like this for your team?" />
    </>
  );
}
