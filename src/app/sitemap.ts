import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { lessonPath, lessons, vf } from "@/data/voidforge";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/lessons", "/how-it-works", "/install", "/upgrade", "/changelog", ...lessons.map((l) => lessonPath(l.id))];
  return pages.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: vf.releases[0].date }));
}
