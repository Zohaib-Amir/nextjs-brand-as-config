// Sample brand. The name, copy, colours and offers are fictional.
import type { BrandConfig } from '../lib/brand';

export default {
  id: 'brand-c',
  name: 'Tidewater',
  hosts: ['brand-c.localhost'],
  logo: 'M2 18 12 4l10 14Z',
  tokens: {
    color: {
      background: '#f5f9fc',
      surface: '#e3eef6',
      text: '#0e2233',
      muted: '#3e5568',
      accent: '#0b5fa5',
      onAccent: '#ffffff',
    },
    font: 'Verdana, Geneva, sans-serif',
    radius: '20px',
  },
  routes: { home: '', offers: 'deals', help: 'faq' },
  copy: {
    home: {
      nav: 'Home',
      title: 'Swim lessons for every age',
      body: 'Tidewater is a fictional swim school. Everything on this site is sample content.',
    },
    offers: {
      nav: 'Deals',
      title: 'Current deals',
      body: 'Sample deals for a swim school that does not exist.',
    },
    help: {
      nav: 'FAQ',
      title: 'Frequently asked questions',
      body: 'Answers about booking, levels and kit would go here on a real site.',
    },
  },
  offers: [{ title: 'Bring a friend', detail: "Your friend's first lesson is free when you book together." }],
} satisfies BrandConfig;
