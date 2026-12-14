import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { isPublishedBlog, sortByDateDesc } from "../utils/content";

export const GET: APIRoute = async (context) => {
  const blogs = sortByDateDesc(
    (await getCollection("blogs")).filter((b) => isPublishedBlog(b)),
  );
  return rss({
    title: "AMOGH",
    description: "Essays, technical notes, and things I've learned.",
    site: context.site!,
    items: blogs.map((b) => ({
      title: b.data.title,
      description: b.data.dek ?? b.data.description,
      pubDate: b.data.date,
      link: `/blogs/${b.id}/`,
    })),
  });
};
