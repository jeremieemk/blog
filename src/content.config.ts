import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Posts live as markdown files in src/content/posts/.
// To publish: drop a new .md file in there with `title` and `date`, then push.
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    // Shown above the list on the home page.
    pinned: z.boolean().optional(),
  }),
});

export const collections = { posts };
