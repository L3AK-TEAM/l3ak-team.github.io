import { defineCollection } from "astro:content";
import {z} from "astro/zod";
import { glob } from "astro/loaders";

/** `<year>/<slug>/index.md`, relative to the collection base. */
const SHARDED = /^(\d{4})\/([^/]+)\/index\.md$/;

/**
 * `<year>/<slug>/index.md` under `base`, with the slug as the entry id.
 * Matched wider than `SHARDED` on purpose: a post filed in the wrong shape
 * should fail the build rather than be silently left out of the site.
 */
function sharded(base: string) {
  return glob({
    pattern: "**/*.md",
    base,
    generateId: ({ entry }) => {
      const match = SHARDED.exec(entry);
      if (!match) {
        throw new Error(
          `'${entry}' is not in a year shard. Move it to ` +
            `${base.replace(/^\.\//, "")}/<year>/<slug>/index.md, and put its images ` +
            `in that same directory.`,
        );
      }
      return match[2]!;
    },
  });
}

const writeups = defineCollection({
  loader: sharded("./src/content/writeups"),
  schema: z.object({
    /** Handle of the member who wrote it, the owner column in `ls`. */
    author: z.string(),
    cat: z.string(),
    date: z.coerce.date(),
    title: z.string(),
    event: z.string(),
    chal: z.string(),
    blurb: z.string(),
  }),
});

const blogs = defineCollection({
  loader: sharded("./src/content/blogs"),
  schema: z.object({
    /** Handles of the members who wrote it, comma-separated in the front matter. */
    authors: z.string().transform((s) => s.split(",").map((a) => a.trim()).filter(Boolean)),
    date: z.coerce.date(),
    title: z.string(),
    /** What it came out of: a CTF, an investigation, a talk. */
    event: z.string(),
    blurb: z.string(),
  }),
});

export const collections = { writeups, blogs };
