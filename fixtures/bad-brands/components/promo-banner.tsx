// Deliberately broken: a shared component reaching into one brand's config.
// It would render Quillmoor's offer on every brand's site.
import quillmoor from '../brands/imported';

export function PromoBanner() {
  return <p>{quillmoor.offers[0].title}</p>;
}
