// Sample brand whose config is fine; the problem is components/promo-banner.tsx importing it.
import type { BrandConfig } from '../../../lib/brand';

export default {
  id: 'imported',
  name: 'Quillmoor',
  hosts: ['imported.localhost'],
  logo: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
  tokens: {
    color: {
      background: '#fdfcfb',
      surface: '#f0ede8',
      text: '#22201c',
      muted: '#57524a',
      accent: '#7a3e9d',
      onAccent: '#ffffff',
    },
    font: 'system-ui, sans-serif',
    radius: '6px',
  },
  routes: { home: '', offers: 'offers', help: 'help' },
  copy: {
    home: { nav: 'Home', title: 'Sample home', body: 'Fictional sample copy.' },
    offers: { nav: 'Offers', title: 'Sample offers', body: 'Fictional sample copy.' },
    help: { nav: 'Help', title: 'Sample help', body: 'Fictional sample copy.' },
  },
  offers: [{ title: 'Sample offer', detail: 'Simulated.' }],
} satisfies BrandConfig;
