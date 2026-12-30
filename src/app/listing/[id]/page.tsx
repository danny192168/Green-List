import type { Metadata } from 'next';
import { ListingDetail } from '@/components/ListingDetail';
import { SEED_LISTINGS } from '@/lib/mock-data';
import { formatPeso } from '@/lib/display';

/** This route reads the listing id from the URL before rendering. */
export const instant = false;

interface ListingPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return SEED_LISTINGS.map((listing) => ({ id: listing.id }));
}

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const { id } = await params;
  const listing = SEED_LISTINGS.find((item) => item.id === id);
  return {
    title: listing ? listing.title : 'Listing not found',
    description: listing
      ? `${listing.dealType === 'free' ? 'Free' : listing.dealType === 'sale' ? formatPeso(listing.price ?? 0) : 'Swap'} · ${listing.area}, ${listing.city}. ${listing.description.slice(0, 120)}…`
      : undefined,
  };
}

export default async function ListingPage({ params }: ListingPageProps) {
  const { id } = await params;
  return <ListingDetail listingId={id} />;
}
