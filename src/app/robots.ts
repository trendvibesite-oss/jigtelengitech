import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://littletots-lq4ww23.public.builtwithrocket.new/sitemap.xml",
  };
}
