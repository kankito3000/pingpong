import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getCity, getSpot, getSpots } from "@/lib/content";
import { plural } from "@/lib/format";

export const alt = "Ping pong spot";
export const size = ogSize;
export const contentType = ogContentType;

export const dynamicParams = false;

export function generateStaticParams() {
  return getSpots().map((s) => ({ city: s.city, slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ city: string; slug: string }> }) {
  const { city, slug } = await params;
  const spot = getSpot(city, slug);
  const place = getCity(city)?.name ?? "";
  return ogImage({
    title: spot?.name ?? "Spot",
    note: [spot?.tables ? plural(spot.tables, "table") : "Public tables", place].filter(Boolean).join(", "),
  });
}
