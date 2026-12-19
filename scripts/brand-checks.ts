// Node-side checks behind `npm run check:brands` and the test suite.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { BrandConfig } from '../lib/brand';
import { contrastProblems, validateBrand } from '../lib/validate';

export interface Problem {
  file: string;
  message: string;
}

/** Shared code: everything that serves every brand. None of it may import from brands/... */
const SHARED = ['app', 'components', 'lib', 'proxy.ts'];
/** ...except the registry, the one deliberate bridge. */
const ALLOWED = new Set(['lib/registry.ts']);
const SPECIFIER = /(?:\bfrom|\bimport\s*\(?|\brequire\s*\(|\bglob\s*(?:<[^>]*>)?\s*\()\s*['"]([^'"]+)['"]/g;

const posix = (p: string) => p.split(path.sep).join('/');

function sourceFiles(root: string, entry: string): string[] {
  const full = path.join(root, entry);
  if (!existsSync(full)) return [];
  if (statSync(full).isFile()) return [entry];
  return readdirSync(full, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(tsx?|jsx?|mjs)$/.test(file))
    .map((file) => posix(path.join(entry, file)));
}

/** Regex scan of import specifiers (static, dynamic, require, import.meta.glob) in shared code. */
export function findBrandImports(root: string): Problem[] {
  return SHARED.flatMap((entry) => sourceFiles(root, entry))
    .filter((file) => !ALLOWED.has(file))
    .flatMap((file) =>
      [...readFileSync(path.join(root, file), 'utf8').matchAll(SPECIFIER)].flatMap(([, specifier]) => {
        const resolved = specifier.startsWith('.')
          ? path.join(path.dirname(file), specifier)
          : specifier.startsWith('@/') ? specifier.slice(2) : null;
        const target = resolved && posix(path.normalize(resolved));
        if (!target || (target !== 'brands' && !target.startsWith('brands/'))) return [];
        return [{
          file,
          message: `imports ${target} ('${specifier}'). Shared code must get brand data from props or CSS variables, not from brands/.`,
        }];
      }),
    );
}

/** Loads every <root>/brands/*.ts file and runs all checks. */
export async function checkBrands(root: string) {
  const names = readdirSync(path.join(root, 'brands')).filter((name) => name.endsWith('.ts')).sort();
  const brands: { file: string; brand: BrandConfig }[] = [];
  const problems: Problem[] = [];
  const hostOwner = new Map<string, string>();
  for (const name of names) {
    const file = `brands/${name}`;
    const brand: BrandConfig = (await import(pathToFileURL(path.resolve(root, file)).href)).default;
    brands.push({ file, brand });
    for (const message of [...validateBrand(brand, name.slice(0, -3)), ...contrastProblems(brand ?? {})]) {
      problems.push({ file, message });
    }
    for (const host of brand?.hosts ?? []) {
      if (hostOwner.has(host)) problems.push({ file, message: `host ${host} is already used by ${hostOwner.get(host)}` });
      hostOwner.set(host, file);
    }
  }
  problems.push(...findBrandImports(root));
  return { brands, problems };
}
