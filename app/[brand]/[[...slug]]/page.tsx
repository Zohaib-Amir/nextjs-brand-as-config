import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { OfferList } from '@/components/offer-list';
import { ROUTE_KEYS, hrefFor, routeKeyForSlug } from '@/lib/brand';
import { brandById, brands } from '@/lib/registry';

type Props = { params: Promise<{ brand: string; slug?: string[] }> };

// Every brand x route pair, under that brand's own slug. Nothing else is built (see dynamicParams in the layout).
export const generateStaticParams = () =>
  brands.flatMap((brand) =>
    ROUTE_KEYS.map((key) => ({ brand: brand.id, slug: brand.routes[key] ? [brand.routes[key]] : [] })),
  );

async function resolve(params: Props['params']) {
  const { brand: id, slug = [] } = await params;
  const brand = brandById(id);
  const key = brand && routeKeyForSlug(brand, slug.join('/'));
  if (!brand || !key) notFound();
  return { brand, key };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand, key } = await resolve(params);
  return { title: key === 'home' ? { absolute: brand.name } : brand.copy[key].title };
}

export default async function BrandPage({ params }: Props) {
  const { brand, key } = await resolve(params);
  const copy = brand.copy[key];
  return (
    <>
      <h1>{copy.title}</h1>
      <p className="lead">{copy.body}</p>
      {key === 'home' && (
        <Link className="button" href={hrefFor(brand, 'offers')}>
          {brand.copy.offers.nav}
        </Link>
      )}
      {key === 'offers' && <OfferList offers={brand.offers} />}
    </>
  );
}
