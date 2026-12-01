import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/portfolio";
import { site } from "@/content/site";
import { filled } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

// Built from the same nav data as the header/footer, so new pages are picked up automatically.
const sitemap = (): MetadataRoute.Sitemap => {
  const staticPaths = [
    ...filled(site.nav).map((link) => link.href),
    ...filled(site.footerLinks).map((link) => link.href),
  ];
  const portfolioPaths = caseStudies.map((study) => `/portfolio/${study.slug}`);
  const paths = [...new Set([...staticPaths, ...portfolioPaths])];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/portfolio/") ? 0.6 : 0.8,
  }));
};

export default sitemap;
