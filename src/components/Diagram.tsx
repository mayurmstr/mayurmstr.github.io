import { useId } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { edgeGeometry, stackLayout, type DiagramNode, type DiagramSpec } from '../lib/diagram';

interface Props {
  spec: DiagramSpec;
  caption?: string;
}

/** Static, accessible line diagram. Colours come from CSS custom properties (light/dark). */
export function Diagram({ spec: source, caption }: Props) {
  const narrow = useMediaQuery('(max-width: 560px)');
  const spec = narrow ? stackLayout(source) : source;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const byId = new Map<string, DiagramNode>(spec.nodes.map((n) => [n.id, n]));
  const titleId = `${uid}-t`;
  const descId = `${uid}-d`;

  return (
    <figure className="diagram">
      <svg
        viewBox={`0 0 ${spec.width} ${spec.height}`}
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
      >
        <title id={titleId}>{spec.title}</title>
        <desc id={descId}>{spec.description}</desc>
        <defs>
          <marker
            id={`${uid}-arrow`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" className="diagram-arrow" />
          </marker>
        </defs>
        {spec.edges.map((e) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          const geo = edgeGeometry(a, b, e.curve);
          return (
            <g key={`${e.from}-${e.to}`}>
              <path
                d={geo.d}
                className={`diagram-edge${e.dashed ? ' is-dashed' : ''}`}
                markerEnd={`url(#${uid}-arrow)`}
                markerStart={e.both ? `url(#${uid}-arrow)` : undefined}
              />
              {e.label && (
                <g transform={`translate(${geo.labelAt.x} ${geo.labelAt.y})`}>
                  {!geo.horizontal && (
                    <rect
                      x={-(e.label.length * 3 + 5)}
                      y={-8}
                      width={e.label.length * 6 + 10}
                      height={16}
                      rx={4}
                      className="diagram-label-bg"
                    />
                  )}
                  <text className="diagram-label" textAnchor="middle" dy="3.5">
                    {e.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {spec.nodes.map((n) => (
          <g
            key={n.id}
            transform={`translate(${n.x} ${n.y})`}
            className={`diagram-node${n.tone === 'accent' ? ' is-accent' : ''}`}
          >
            <rect width={n.w} height={n.h} rx={8} />
            <text
              x={n.w / 2}
              y={n.sub ? n.h / 2 - 3 : n.h / 2 + 5}
              textAnchor="middle"
              className="diagram-node-label"
            >
              {n.label}
            </text>
            {n.sub && (
              <text x={n.w / 2} y={n.h / 2 + 14} textAnchor="middle" className="diagram-node-sub">
                {n.sub}
              </text>
            )}
          </g>
        ))}
      </svg>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
