import { notFound } from "next/navigation";
import { ZonePage, zoneMetadata } from "@/components/sites/seritene/pages/ZonePage";
import { findZone, zonePages } from "@/components/sites/seritene/pages/zonePages";

type Props = { params: Promise<{ zona: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return zonePages.map((zone) => ({ zona: zone.slug }));
}

export async function generateMetadata({ params }: Props) {
  const zone = findZone((await params).zona);
  return zone ? zoneMetadata(zone) : {};
}

export default async function Page({ params }: Props) {
  const zone = findZone((await params).zona);
  if (!zone) notFound();
  return <ZonePage zone={zone} />;
}
