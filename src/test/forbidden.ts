/** Strings that must never appear anywhere on the site (privacy and positioning). */
export const FORBIDDEN = [
  'Krista',
  'Qualys',
  'UFO Moviez',
  'Agentic Browser',
  '8657904701',
  'enterprise customers',
  '70%',
  'resume.pdf',
  'Resume.pdf',
];

export function findForbidden(text: string): string[] {
  const lower = text.toLowerCase();
  return FORBIDDEN.filter((f) => lower.includes(f.toLowerCase()));
}
