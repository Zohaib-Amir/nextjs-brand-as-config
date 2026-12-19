// Sample brand. The name, copy, colours and offers are fictional.
import type { BrandConfig } from '../lib/brand';

export default {
  id: 'brand-b',
  name: 'Copperline',
  hosts: ['brand-b.localhost'],
  logo: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
  tokens: {
    color: {
      background: '#15120f',
      surface: '#241f1a',
      text: '#f4eee8',
      muted: '#c3b8ad',
      accent: '#f08c4a',
      onAccent: '#1a0f06',
    },
    font: 'ui-sans-serif, system-ui, sans-serif',
    radius: '14px',
  },
  routes: { home: '', offers: 'promotions', help: 'support' },
  copy: {
    home: {
      nav: 'Start',
      title: 'Tune-ups after dark',
      body: 'Copperline is a fictional late-night bike workshop. Everything on this site is sample content.',
    },
    offers: {
      nav: 'Promotions',
      title: 'Promotions',
      body: 'Sample promotions for a workshop that does not exist.',
    },
    help: {
      nav: 'Support',
      title: 'Support',
      body: 'Need a hand? A real site would put its support centre here.',
    },
  },
  offers: [
    { title: 'Half-price first service', detail: 'Your first tune-up with us costs half the usual price.' },
    { title: 'Free lights check', detail: 'We check and adjust your lights while you wait.' },
    { title: 'Night pickup', detail: 'Drop your bike in the overnight locker and collect it by 7am.' },
  ],
} satisfies BrandConfig;
