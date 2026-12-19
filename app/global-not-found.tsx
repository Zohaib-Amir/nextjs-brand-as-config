import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { BrandShell } from '@/components/brand-shell';
import { brandById } from '@/lib/registry';
import './globals.css';

export const metadata: Metadata = { title: 'Page not found' };

// Unmatched URLs render here, outside the [brand] layout. proxy.ts passes the brand it resolved
// in the x-brand request header, so the 404 keeps that brand's theme and nav.
export default async function GlobalNotFound() {
  const brand = brandById((await headers()).get('x-brand') ?? undefined);
  const content = (
    <>
      <h1>Page not found</h1>
      <p className="lead">There is no page at this address.</p>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </>
  );
  if (brand) return <BrandShell brand={brand}>{content}</BrandShell>;
  return (
    <html lang="en">
      <body>
        <main>{content}</main>
      </body>
    </html>
  );
}
