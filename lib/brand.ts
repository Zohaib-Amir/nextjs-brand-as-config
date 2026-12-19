// The contract every brands/<id>.ts file satisfies. Shared code depends on this file, never on brands/.
import type { CSSProperties } from 'react';
import { luminance } from './contrast';

export const ROUTE_KEYS = ['home', 'offers', 'help'] as const;
export type RouteKey = (typeof ROUTE_KEYS)[number];

export const COLOR_TOKENS = ['background', 'surface', 'text', 'muted', 'accent', 'onAccent'] as const;
export type ColorToken = (typeof COLOR_TOKENS)[number];

/** Foreground/background pairs the shared CSS puts text on. Each must reach WCAG AA, 4.5:1. */
export const TEXT_PAIRS: [fg: ColorToken, bg: ColorToken][] = [
  ['text', 'background'], // body copy
  ['text', 'surface'], // header nav, card titles
  ['muted', 'background'], // lead paragraph, footer
  ['muted', 'surface'], // card details
  ['accent', 'background'], // links, focus ring
  ['onAccent', 'accent'], // primary button
];

export interface PageCopy {
  nav: string;
  title: string;
  body: string;
}

export interface BrandConfig {
  /** Must match the file name: brands/<id>.ts */
  id: string;
  name: string;
  /** Request hosts (without port) that serve this brand. */
  hosts: string[];
  /** SVG path data drawn in a 24x24 box. */
  logo: string;
  tokens: { color: Record<ColorToken, string>; font: string; radius: string };
  /** Public URL slug per route. Home is always ''. */
  routes: Record<RouteKey, string>;
  copy: Record<RouteKey, PageCopy>;
  offers: { title: string; detail: string }[];
}

export function hrefFor(brand: BrandConfig, key: RouteKey): string {
  return `/${brand.routes[key]}`;
}

export function routeKeyForSlug(brand: BrandConfig, slug: string): RouteKey | undefined {
  return ROUTE_KEYS.find((key) => brand.routes[key] === slug);
}

/** Tokens as CSS custom properties, rendered on <html> by the server so there is no client-side theme switch. */
export function brandStyle({ tokens }: BrandConfig): CSSProperties {
  const vars: Record<string, string> = { '--font': tokens.font, '--radius': tokens.radius };
  for (const token of COLOR_TOKENS) {
    vars[`--color-${token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`] = tokens.color[token];
  }
  return { ...vars, colorScheme: luminance(tokens.color.background) < 0.2 ? 'dark' : 'light' };
}
