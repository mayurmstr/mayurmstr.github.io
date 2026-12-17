import { ArrowRight } from 'lucide-react';

export function CtaBand({ title = 'Have a product to build or test?' }: { title?: string }) {
  return (
    <aside className="cta-band" aria-labelledby="cta-band-title">
      <div className="container cta-band-inner">
        <p id="cta-band-title" className="cta-band-title">
          {title}
        </p>
        <a className="button button-navy" href="/contact/">
          Discuss your project <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
