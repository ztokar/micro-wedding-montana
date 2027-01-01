import SitePage, { sitePageMetadata } from "@/components/SitePage";

export const metadata = sitePageMetadata("about");

export default function Page() {
  return <SitePage slug="about" />;
}
