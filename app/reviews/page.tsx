import SitePage, { sitePageMetadata } from "@/components/SitePage";

export const metadata = sitePageMetadata("reviews");

export default function Page() {
  return <SitePage slug="reviews" />;
}
