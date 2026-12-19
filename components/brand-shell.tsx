import type { ReactNode } from 'react';
import { brandStyle, type BrandConfig } from '@/lib/brand';
import { SiteHeader } from './site-header';

/** The whole document for one brand. Tokens go on <html> as CSS variables during server rendering. */
export function BrandShell({ brand, children }: { brand: BrandConfig; children: ReactNode }) {
  return (
    <html lang="en" data-brand={brand.id} style={brandStyle(brand)}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader brand={brand} />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <p>{brand.name} is a fictional sample brand. All copy and offers are simulated.</p>
        </footer>
      </body>
    </html>
  );
}
