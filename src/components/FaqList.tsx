import type { Faq } from '../data/faq';

interface Props {
  items: Faq[];
  openCount?: number;
}

export function FaqList({ items, openCount = 2 }: Props) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} open={i < openCount}>
          <summary>
            <h3>{f.q}</h3>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
