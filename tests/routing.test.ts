import { readdirSync } from 'node:fs';
import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { routeKeyForSlug } from '../lib/brand';
import { brandById, brands } from '../lib/registry';
import { proxy } from '../proxy';

function run(url: string, host: string) {
  const response = proxy(new NextRequest(url, { headers: { host } }));
  const rewrite = response.headers.get('x-middleware-rewrite');
  return { response, target: rewrite && new URL(rewrite).pathname };
}

describe('proxy', () => {
  it('rewrites each brand host to its /<brand-id> tree', () => {
    expect(run('http://localhost:3000/offers', 'brand-a.localhost:3000').target).toBe('/brand-a/offers');
    expect(run('http://localhost:3000/promotions', 'brand-b.localhost:3000').target).toBe('/brand-b/promotions');
    expect(run('http://localhost/', 'brand-b.localhost').target).toBe('/brand-b');
  });

  it('passes the resolved brand to the app as an x-brand request header', () => {
    const { response } = run('http://localhost/no-such-page', 'brand-b.localhost');
    expect(response.headers.get('x-middleware-request-x-brand')).toBe('brand-b');
  });

  it('keeps the query string on the rewrite', () => {
    const { response } = run('http://localhost/support?ref=nav', 'brand-b.localhost');
    expect(response.headers.get('x-middleware-rewrite')).toMatch(/\/brand-b\/support\?ref=nav$/);
  });

  it('accepts ?brand= outside production and remembers it in a cookie', () => {
    const { response, target } = run('http://localhost:3000/?brand=brand-b', 'localhost:3000');
    expect(target).toBe('/brand-b');
    expect(response.cookies.get('brand')?.value).toBe('brand-b');
  });

  it('returns 404 for a host with no brand', () => {
    const { response, target } = run('http://localhost:3000/', 'unknown.example');
    expect(response.status).toBe(404);
    expect(target).toBeNull();
  });
});

describe('registry and per-brand slugs', () => {
  it('picks up every file in brands/ with no registration step', () => {
    const files = readdirSync('brands').map((name) => name.replace(/\.ts$/, ''));
    expect(brands.map((brand) => brand.id).sort()).toEqual(files.sort());
  });

  it('maps public slugs to route keys per brand', () => {
    const a = brandById('brand-a')!;
    const b = brandById('brand-b')!;
    expect(routeKeyForSlug(a, 'offers')).toBe('offers');
    expect(routeKeyForSlug(b, 'promotions')).toBe('offers');
    expect(routeKeyForSlug(b, 'offers')).toBeUndefined();
    expect(routeKeyForSlug(b, '')).toBe('home');
  });
});
