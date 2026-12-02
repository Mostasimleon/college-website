import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Add each route here as its page is built in later phases. */
const routes = [{ path: "/", priority: 1 }];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
