import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { BrandShell } from '@/components/brand-shell';
import { brandById, brands } from '@/lib/registry';
import '../globals.css';

type Props = { children: ReactNode; params: Promise<{ brand: string }> };

// Only configured brands and their own slugs exist (this also applies to the page below). Any other
// path, e.g. /offers on a brand that uses /promotions, is unmatched and served by app/global-not-found.tsx.
export const dynamicParams = false;
export const generateStaticParams = () => brands.map((brand) => ({ brand: brand.id }));

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const brand = brandById((await params).brand);
  if (!brand) return {};
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill-rule="evenodd" fill="${brand.tokens.color.accent}" d="${brand.logo}"/></svg>`;
  return {
    title: { template: `%s | ${brand.name}`, default: brand.name },
    icons: { icon: `data:image/svg+xml,${encodeURIComponent(icon)}` },
  };
}

export default async function BrandLayout({ children, params }: Props) {
  const brand = brandById((await params).brand);
  if (!brand) notFound();
  return <BrandShell brand={brand}>{children}</BrandShell>;
}
