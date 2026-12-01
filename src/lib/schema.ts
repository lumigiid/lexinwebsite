// Shared helpers for schema.org JSON-LD, so every page points at the same entities.
import { url } from './i18n';

const SITE = 'https://lexin.cs.ui.ac.id';
export const abs = (p: string) => new URL(p, SITE).href;
export const ORG_ID = abs('/#organization');

/** One Person @id per member, always from the Indonesian URL, so the id and en pages describe one person. */
export const personId = (slug: string) => abs(url('id', `anggota/${slug}/`)) + '#person';

/** "Dr. · S.H., M.Kn." gives prefix "Dr." and suffix "S.H., M.Kn."; "S.Kom., Ph.D." is a suffix only. Same rule as fullName(). */
export function parseTitles(titles = ''): { honorificPrefix?: string; honorificSuffix?: string } {
  const t = titles.trim();
  if (!t) return {};
  if (t.includes('·')) {
    const [pre, post] = t.split('·').map((x) => x.trim());
    return { honorificPrefix: pre || undefined, honorificSuffix: post || undefined };
  }
  return { honorificSuffix: t };
}

export const breadcrumbList = (items: { name: string; href: string }[], pageUrl: string) => ({
  '@type': 'BreadcrumbList',
  '@id': pageUrl + '#breadcrumb',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
});
