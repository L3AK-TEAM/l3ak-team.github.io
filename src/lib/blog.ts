import { getCollection } from "astro:content";

export interface Post {
  /** The post's directory name. */
  slug: string;
  authors: string[];
  /** `YYYY-MM-DD`. */
  date: string;
  title: string;
  event: string;
  /** Path on this site, derived from the slug. The year shard is not in it. */
  url: string;
  blurb: string;
}

/** Every blog post, newest first. */
export async function listPosts(): Promise<Post[]> {
  const entries = await getCollection("blogs");
  return entries
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((entry) => ({
      ...entry.data,
      slug: entry.id,
      date: entry.data.date.toISOString().slice(0, 10),
      url: `/blog/${entry.id}/`,
    }));
}
