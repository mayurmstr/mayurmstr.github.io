import type { ReactNode } from 'react';

interface Props {
  id: string;
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
}

/** Small navy kicker label, a short heavy statement heading and an optional lead paragraph. */
export function SectionHead({ id, kicker, title, children }: Props) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      {children && <div className="lead">{children}</div>}
    </div>
  );
}
