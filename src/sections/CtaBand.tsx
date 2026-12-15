import { ArrowRight } from 'lucide-react';
import { enquiryHref } from '../data/site';

export function CtaBand() {
  return (
    <aside className="cta-band" aria-labelledby="cta-band-title">
      <div className="container cta-band-inner">
        <p id="cta-band-title" className="cta-band-title">
          Have a product to build or test?
        </p>
        <a className="button button-navy" href={enquiryHref}>
          Discuss your project <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
