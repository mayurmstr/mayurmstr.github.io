import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { Root } from './Root';

/** Used at build time by scripts/prerender.ts to produce static HTML for crawlers. */
export function render(pathname = '/'): string {
  return renderToString(
    <StrictMode>
      <Root pathname={pathname} />
    </StrictMode>,
  );
}
