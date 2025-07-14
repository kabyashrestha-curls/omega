// app/properties/[slug]/page.tsx

import PropertyDetail from '../../../components/PropertyDetail';

export default function PropertyPage({ params }: { params: { slug: string } }) {
  return <PropertyDetail slug={params.slug} />;
}
