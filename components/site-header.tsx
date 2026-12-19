import Link from 'next/link';
import { ROUTE_KEYS, hrefFor, type BrandConfig } from '@/lib/brand';
import { NavLink } from './nav-link';

export function SiteHeader({ brand }: { brand: BrandConfig }) {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d={brand.logo} fillRule="evenodd" fill="currentColor" />
        </svg>
        {brand.name}
      </Link>
      <nav aria-label="Main">
        <ul>
          {ROUTE_KEYS.map((key) => (
            <li key={key}>
              <NavLink href={hrefFor(brand, key)} prefix={`/${brand.id}`}>
                {brand.copy[key].nav}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
