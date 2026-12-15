import { useEffect } from 'react';
import { Nav } from './components/Nav';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { CtaBand } from './sections/CtaBand';
import { Faq } from './sections/Faq';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Process } from './sections/Process';
import { Services } from './sections/Services';
import { Work } from './sections/Work';

export function App() {
  // Re-apply a #hash deep link once the app is interactive (layout can shift while fonts load).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <span id="top" />
        <Hero />
        <Services />
        <Work />
        <Process />
        <About />
        <Faq />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
