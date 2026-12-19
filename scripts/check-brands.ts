// Usage: npm run check:brands [-- <root>]   <root> defaults to this project and must contain brands/.
import path from 'node:path';
import { TEXT_PAIRS } from '../lib/brand';
import { contrastRatio, formatRatio } from '../lib/contrast';
import { checkBrands } from './brand-checks';

const root = process.argv[2] ?? '.';
const where = (file: string) => path.join(root, file).split(path.sep).join('/');
const { brands, problems } = await checkBrands(root);
console.log(`${brands.length} brand files in ${where('brands')}\n`);

if (problems.length) {
  for (const { file, message } of problems) console.log(`FAIL ${where(file)}: ${message}`);
  console.log(`\n${problems.length} problem${problems.length === 1 ? '' : 's'} found.`);
  process.exitCode = 1;
} else {
  for (const { file, brand } of brands) {
    const pairs = TEXT_PAIRS.map(([fg, bg]) => ({ fg, bg, ratio: contrastRatio(brand.tokens.color[fg], brand.tokens.color[bg]) }));
    const low = pairs.reduce((a, b) => (b.ratio < a.ratio ? b : a));
    console.log(`ok   ${where(file)}: config complete, lowest text contrast ${formatRatio(low.ratio)} (${low.fg} on ${low.bg})`);
  }
  console.log('ok   no shared file imports from brands/');
}
