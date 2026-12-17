import { PageHero } from '../components/PageHero';
import { formatDate } from '../data/articles';
import type { Page } from '../data/pages';
import { privacySections, privacyUpdated } from '../data/privacy';

export function PrivacyPage({ page }: { page: Page }) {
  return (
    <>
      <PageHero page={page} title="Privacy policy">
        <p className="byline">Last updated: {formatDate(privacyUpdated)}</p>
      </PageHero>
      <div className="section section-white">
        <div className="container article-body">
          {privacySections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
