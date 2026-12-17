import { PageHero } from '../components/PageHero';
import { navItems } from '../data/site';
import { notFoundPage } from '../data/pages';

export function NotFoundPage() {
  return (
    <PageHero
      page={notFoundPage}
      title="We could not find that page."
      intro="It may have moved, or the address may have a typing error. These pages are a good place to continue."
    >
      <div className="actions">
        <a className="button button-primary" href="/">
          Go to the home page
        </a>
        {navItems.map((n) => (
          <a key={n.path} className="button button-ghost" href={n.path}>
            {n.label}
          </a>
        ))}
      </div>
    </PageHero>
  );
}
