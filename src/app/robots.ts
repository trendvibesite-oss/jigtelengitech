import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://kumarphotoframing-q00b553.public.builtwithrocket.new/sitemap.xml",
  };
}
