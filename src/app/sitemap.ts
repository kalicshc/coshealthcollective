import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy-policy", "/hipaa-notice", "/terms-of-service"].map((path) => ({
    url: `https://coshealthcollective.com${path}`,
  }));
}
