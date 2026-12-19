// The one shared file allowed to import from brands/ (see scripts/brand-checks.ts).
// import.meta.glob is resolved at build time by both Turbopack and Vitest, so a new
// brands/<id>.ts file is picked up with no edit here.
import type { BrandConfig } from './brand';

declare global {
  interface ImportMeta {
    glob<T>(pattern: string, options: { eager: true; import: 'default' }): Record<string, T>;
  }
}

export const brands: BrandConfig[] = Object.values(
  import.meta.glob<BrandConfig>('../brands/*.ts', { eager: true, import: 'default' }),
);

export function brandById(id: string | undefined): BrandConfig | undefined {
  return brands.find((brand) => brand.id === id);
}

export function brandForHost(host: string): BrandConfig | undefined {
  const hostname = host.split(':')[0].toLowerCase();
  return brands.find((brand) => brand.hosts.includes(hostname));
}
