// The mark lives in ONE file, public/logo-mark.svg. Swap that file to change the logo here,
// in the favicon and in og.png (`npm run images` regenerates the raster versions).
import mark from '../../public/logo-mark.svg?raw';
import { site } from '../data/site';

interface Props {
  className?: string;
}

export function Logo({ className }: Props) {
  const [first, ...rest] = site.brand.split(' ');
  return (
    <span className={className ? `logo ${className}` : 'logo'}>
      <span className="logo-mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mark }} />
      <span className="logo-text">
        <span className="logo-light">{first}</span> {rest.join(' ')}
      </span>
    </span>
  );
}
