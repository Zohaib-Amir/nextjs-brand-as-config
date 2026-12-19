import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { brandStyle } from '../lib/brand';
import { contrastRatio } from '../lib/contrast';
import { brandById } from '../lib/registry';
import { contrastProblems, validateBrand } from '../lib/validate';
import { checkBrands, findBrandImports } from '../scripts/brand-checks';

const brandA = brandById('brand-a')!;

describe('config validation', () => {
  it('passes a complete brand', () => {
    expect(validateBrand(brandA, 'brand-a')).toEqual([]);
  });

  it('names the route whose copy is missing', () => {
    const { help: _, ...copy } = brandA.copy;
    expect(validateBrand({ ...brandA, copy } as never, 'brand-a')).toEqual([
      'copy.help is missing, so the /help route has no text',
    ]);
  });

  it('rejects duplicate slugs and an id that does not match the file name', () => {
    const routes = { ...brandA.routes, help: 'offers' };
    expect(validateBrand({ ...brandA, routes }, 'brand-x')).toEqual([
      'id is "brand-a" but the file is named brand-x.ts',
      'routes.help reuses the slug "offers"',
    ]);
  });
});

describe('contrast', () => {
  it('matches known WCAG ratios', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });

  it('flags any text pair below 4.5:1', () => {
    const color = { ...brandA.tokens.color, muted: '#949494' };
    expect(contrastProblems({ ...brandA, tokens: { ...brandA.tokens, color } })).toEqual([
      'muted on background is 2.9:1 (#949494 on #fbfaf6), below WCAG AA 4.5:1',
      'muted on surface is 2.53:1 (#949494 on #ecebe3), below WCAG AA 4.5:1',
    ]);
  });
});

describe('check:brands', () => {
  it('passes on this project, including the import-boundary scan', async () => {
    const { brands, problems } = await checkBrands('.');
    expect(brands.length).toBeGreaterThanOrEqual(2);
    expect(problems).toEqual([]);
  });

  it('reports one file-specific problem per broken fixture brand', async () => {
    const { problems } = await checkBrands('fixtures/bad-brands');
    expect(problems.map((p) => `${p.file}: ${p.message}`)).toEqual([
      'brands/low-contrast.ts: onAccent on accent is 3.1:1 (#ffffff on #dc782c), below WCAG AA 4.5:1',
      'brands/missing-copy.ts: copy.help is missing, so the /faq route has no text',
      expect.stringMatching(/^components\/promo-banner\.tsx: imports brands\/imported \('\.\.\/brands\/imported'\)/),
    ]);
  });

  it('allows only the registry to import brand files', () => {
    expect(findBrandImports('.')).toEqual([]);
    expect(findBrandImports('fixtures/bad-brands').map((p) => p.file)).toEqual(['components/promo-banner.tsx']);
  });
});

describe('server-rendered theme', () => {
  it('serialises brand tokens as CSS variables on <html>', () => {
    const brandB = brandById('brand-b')!;
    const html = renderToStaticMarkup(createElement('html', { 'data-brand': brandB.id, style: brandStyle(brandB) }));
    expect(html).toContain('data-brand="brand-b"');
    expect(html).toContain('--color-background:#15120f');
    expect(html).toContain('--color-on-accent:#1a0f06');
    expect(html).toContain('color-scheme:dark');
  });
});
