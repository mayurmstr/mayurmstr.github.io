import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { findPage, type Page } from './data/pages';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { CasePage } from './pages/CasePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicePage } from './pages/ServicePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';

function Content({ page }: { page: Page }) {
  switch (page.kind) {
    case 'home':
      return <HomePage />;
    case 'services':
      return <ServicesPage page={page} />;
    case 'service':
      return <ServicePage page={page} service={page.service} />;
    case 'work':
      return <WorkPage page={page} />;
    case 'case':
      return <CasePage page={page} study={page.study} />;
    case 'insights':
      return <InsightsPage page={page} />;
    case 'article':
      return <ArticlePage page={page} article={page.article} />;
    case 'about':
      return <AboutPage page={page} />;
    case 'contact':
      return <ContactPage page={page} />;
    case 'privacy':
      return <PrivacyPage page={page} />;
    case '404':
      return <NotFoundPage />;
  }
}

/** Picks the page for a path. Every page is its own static HTML file, so there is no router. */
export function Root({ pathname }: { pathname: string }) {
  const page = findPage(pathname);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav path={page.path} />
      <main id="main" tabIndex={-1}>
        <Content page={page} />
      </main>
      <Footer />
    </>
  );
}
