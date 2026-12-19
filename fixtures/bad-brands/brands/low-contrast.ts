// Deliberately broken sample brand: white button text on a mid orange is about 3.1:1.
import type { BrandConfig } from '../../../lib/brand';

export default {
  id: 'low-contrast',
  name: 'Emberly',
  hosts: ['low-contrast.localhost'],
  logo: 'M12 2 22 22H2Z',
  tokens: {
    color: {
      background: '#101418',
      surface: '#1b2229',
      text: '#eef2f5',
      muted: '#a9b4be',
      accent: '#dc782c',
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
