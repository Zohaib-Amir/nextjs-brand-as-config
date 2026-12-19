// Deliberately broken sample brand: the "help" route has a slug but no copy.
// tsc flags this too (fixtures/ is excluded from tsconfig); check:brands also covers configs that skip tsc.
import type { BrandConfig } from '../../../lib/brand';

export default {
  id: 'missing-copy',
  name: 'Fernhollow',
  hosts: ['missing-copy.localhost'],
  logo: 'M4 4h16v16H4Z',
  tokens: {
    color: {
      background: '#ffffff',
      surface: '#f1f1f1',
      text: '#1a1a1a',
      muted: '#4a4a4a',
      accent: '#3b4fb8',
      onAccent: '#ffffff',
    },
    font: 'system-ui, sans-serif',
    radius: '6px',
  },
  routes: { home: '', offers: 'offers', help: 'faq' },
  copy: {
    home: { nav: 'Home', title: 'Sample home', body: 'Fictional sample copy.' },
    offers: { nav: 'Offers', title: 'Sample offers', body: 'Fictional sample copy.' },
  },
  offers: [{ title: 'Sample offer', detail: 'Simulated.' }],
} satisfies BrandConfig;
