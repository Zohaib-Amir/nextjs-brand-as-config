import type { BrandConfig } from '@/lib/brand';

export function OfferList({ offers }: { offers: BrandConfig['offers'] }) {
  return (
    <ul className="offers">
      {offers.map((offer) => (
        <li key={offer.title} className="card">
          <h2>{offer.title}</h2>
          <p>{offer.detail}</p>
        </li>
      ))}
    </ul>
  );
}
