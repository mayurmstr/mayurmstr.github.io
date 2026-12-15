/** Declarative diagram model shared by the agent flows and architecture diagrams. */
/** 'accent' highlights the one node that matters most in a diagram. */
export type Tone = 'default' | 'accent';

export interface DiagramNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: Tone;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** Draw arrowheads on both ends. */
  both?: boolean;
  /** Bend the edge sideways by this many units (positive = clockwise). */
  curve?: number;
}

export interface DiagramSpec {
  title: string;
  /** Plain-language description for screen readers. */
  description: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const PAD = 12;
const ROW = 92;
const H = 56;
const COL2 = { w: 164, xs: [PAD, PAD + 164 + 60] } as const;
const COL3 = { w: 120, xs: [PAD, PAD + 120 + 22, PAD + 2 * (120 + 22)] } as const;

export const DIAGRAM_WIDTH = PAD * 2 + 164 * 2 + 60; // 412

/** Place a node on a 2-column grid. */
export function at2(
  col: 0 | 1,
  row: number,
  node: Omit<DiagramNode, 'x' | 'y' | 'w' | 'h'>,
): DiagramNode {
  return { ...node, x: COL2.xs[col], y: PAD + row * ROW, w: COL2.w, h: H };
}

/** Place a node on a 3-column grid (narrower nodes). */
export function at3(
  col: 0 | 1 | 2,
  row: number,
  node: Omit<DiagramNode, 'x' | 'y' | 'w' | 'h'>,
): DiagramNode {
  return { ...node, x: COL3.xs[col], y: PAD + row * ROW, w: COL3.w, h: H };
}

export function heightFor(rows: number) {
  return PAD * 2 + (rows - 1) * ROW + H;
}

interface Point {
  x: number;
  y: number;
}

/** Where the ray from the node centre towards `toward` leaves the node's rectangle. */
export function exitPoint(n: DiagramNode, toward: Point, gap = 5): Point {
  const cx = n.x + n.w / 2;
  const cy = n.y + n.h / 2;
  const dx = toward.x - cx;
  const dy = toward.y - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const sx = dx === 0 ? Infinity : (n.w / 2 + gap) / Math.abs(dx);
  const sy = dy === 0 ? Infinity : (n.h / 2 + gap) / Math.abs(dy);
  const s = Math.min(sx, sy);
  return { x: cx + dx * s, y: cy + dy * s };
}

export interface EdgeGeometry {
  d: string;
  labelAt: Point;
  /** Straight, mostly horizontal edge: its label sits above the line instead of on it. */
  horizontal: boolean;
}

export function edgeGeometry(a: DiagramNode, b: DiagramNode, curve = 0): EdgeGeometry {
  const ca = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
  const cb = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  if (!curve) {
    const p1 = exitPoint(a, cb);
    const p2 = exitPoint(b, ca);
    const horizontal = Math.abs(p2.y - p1.y) < Math.abs(p2.x - p1.x) * 0.3;
    return {
      d: `M${r(p1.x)} ${r(p1.y)} L${r(p2.x)} ${r(p2.y)}`,
      labelAt: { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 - (horizontal ? 9 : 0) },
      horizontal,
    };
  }
  const mx = (ca.x + cb.x) / 2;
  const my = (ca.y + cb.y) / 2;
  const len = Math.hypot(cb.x - ca.x, cb.y - ca.y) || 1;
  const ctrl = { x: mx + (-(cb.y - ca.y) / len) * curve, y: my + ((cb.x - ca.x) / len) * curve };
  const p1 = exitPoint(a, ctrl);
  const p2 = exitPoint(b, ctrl);
  return {
    d: `M${r(p1.x)} ${r(p1.y)} Q${r(ctrl.x)} ${r(ctrl.y)} ${r(p2.x)} ${r(p2.y)}`,
    labelAt: { x: (p1.x + 2 * ctrl.x + p2.x) / 4, y: (p1.y + 2 * ctrl.y + p2.y) / 4 },
    horizontal: false,
  };
}

const r = (n: number) => Math.round(n * 10) / 10;

const STACK = { x: 66, w: 184, width: 336, gap: 30 } as const;

/**
 * Single-column layout for narrow screens: nodes keep their declared order top to bottom.
 * Edges between neighbours stay straight; longer jumps arc around the side
 * (forward jumps on the right, backward jumps on the left) so they never cross a node.
 */
export function stackLayout(spec: DiagramSpec): DiagramSpec {
  const index = new Map(spec.nodes.map((n, i) => [n.id, i]));
  const nodes = spec.nodes.map((n, i) => ({
    ...n,
    x: STACK.x,
    y: PAD + i * (H + STACK.gap),
    w: STACK.w,
    h: H,
  }));
  const edges = spec.edges.map((e) => {
    const a = index.get(e.from) ?? 0;
    const b = index.get(e.to) ?? 0;
    const span = Math.abs(b - a);
    if (span <= 1) return { ...e, curve: 0 };
    // Keeps the arc's apex inside the side margins (see STACK).
    return { ...e, curve: -(150 + Math.min(span, 4) * 10) };
  });
  return {
    ...spec,
    width: STACK.width,
    height: PAD * 2 + nodes.length * H + (nodes.length - 1) * STACK.gap,
    nodes,
    edges,
  };
}
