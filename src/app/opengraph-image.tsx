import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { site } from "@/site.config";

export const alt = site.name;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: site.hero.join("\n"), note: "A field guide to outdoor ping pong" });
}
