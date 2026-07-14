import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://uniqueconstruction.in";

  // Public paths with corresponding search engine weights
  const paths = [
    { url: "", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/services", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/gallery", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return paths.map((path) => ({
    url: `${baseUrl}${path.url}`,
    lastModified: new Date(),
    changeFrequency: path.changeFrequency,
    priority: path.priority,
  }));
}
