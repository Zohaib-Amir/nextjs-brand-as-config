// Runtime checks for one brand config. They also cover what the type system can't see:
// empty strings, slug and colour formats, and text contrast.
import { COLOR_TOKENS, ROUTE_KEYS, TEXT_PAIRS, type BrandConfig } from './brand';
import { contrastRatio, formatRatio } from './contrast';

const HEX = /^#[0-9a-f]{6}$/i;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function validateBrand(brand: Partial<BrandConfig> | undefined, fileId: string): string[] {
  if (!brand || typeof brand !== 'object') return ['has no default export'];
  const problems: string[] = [];
  if (brand.id !== fileId) problems.push(`id is "${brand.id}" but the file is named ${fileId}.ts`);
  if (!brand.name) problems.push('name is missing');
  if (!brand.hosts?.length) problems.push('hosts is empty, so no request can reach this brand');
  if (!brand.logo) problems.push('logo is missing');
  if (!brand.tokens?.font || !brand.tokens?.radius) problems.push('tokens.font and tokens.radius are required');
  for (const token of COLOR_TOKENS) {
    if (!HEX.test(brand.tokens?.color?.[token] ?? '')) problems.push(`tokens.color.${token} must be a #rrggbb colour`);
  }
  const seen = new Set<string>();
  for (const key of ROUTE_KEYS) {
    const slug = brand.routes?.[key];
    if (key === 'home' ? slug !== '' : !SLUG.test(slug ?? '')) {
      problems.push(key === 'home' ? `routes.home must be ''` : `routes.${key} must be a lowercase slug`);
    } else if (seen.has(slug!)) problems.push(`routes.${key} reuses the slug "${slug}"`);
    seen.add(slug!);
    const copy = brand.copy?.[key];
    const empty = (['nav', 'title', 'body'] as const).filter((field) => !copy?.[field]);
    if (!copy) problems.push(`copy.${key} is missing, so the /${slug ?? key} route has no text`);
    else if (empty.length) problems.push(`copy.${key} has an empty ${empty.join(', ')}`);
  }
  if (!brand.offers?.length) problems.push('offers is empty');
  return problems;
}

export function contrastProblems(brand: Partial<BrandConfig>): string[] {
  const color = brand.tokens?.color;
  if (!color) return [];
  return TEXT_PAIRS.flatMap(([fg, bg]) => {
    if (!HEX.test(color[fg] ?? '') || !HEX.test(color[bg] ?? '')) return []; // already reported by validateBrand
    const ratio = contrastRatio(color[fg], color[bg]);
    if (ratio >= 4.5) return [];
    return [`${fg} on ${bg} is ${formatRatio(ratio)} (${color[fg]} on ${color[bg]}), below WCAG AA 4.5:1`];
  });
}
