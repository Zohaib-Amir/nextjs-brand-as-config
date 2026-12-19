// Sample brand. The name, copy, colours and offers are fictional.
import type { BrandConfig } from '../lib/brand';

export default {
  id: 'brand-a',
  name: 'Larkspur',
  hosts: ['brand-a.localhost'],
  logo: 'M12 2 22 12 12 22 2 12Z',
  tokens: {
    color: {
      background: '#fbfaf6',
      surface: '#ecebe3',
      text: '#1c2421',
      muted: '#4d5a54',
      accent: '#1d6a4b',
      onAccent: '#ffffff',
    },
    font: 'Georgia, "Times New Roman", serif',
    radius: '2px',
  },
  routes: { home: '', offers: 'offers', help: 'help' },
  copy: {
    home: {
      nav: 'Home',
      title: 'Plants for small spaces',
      body: 'Larkspur is a fictional garden shop. Everything on this site is sample content.',
    },
    offers: {
      nav: 'Offers',
      title: "This week's offers",
      body: 'Sample offers for a shop that does not exist.',
    },
    help: {
      nav: 'Help',
      title: 'Help',
      body: 'Questions about an order or plant care? A real site would link to support here.',
    },
  },
  offers: [
    { title: 'Herb starter set', detail: 'Basil, thyme and mint, three pots for the price of two.' },
    { title: 'Free repotting', detail: 'Bring a plant in on a Saturday morning and we repot it at no charge.' },
  ],
} satisfies BrandConfig;
