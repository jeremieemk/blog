# Jérémie K

My personal blog. Built with [Astro](https://astro.build). Dark theme, styled after [blog.jim-nielsen.com](https://blog.jim-nielsen.com/).

## Publish a new post

1. Create a markdown file in `src/content/posts/`, e.g. `src/content/posts/my-post.md`
2. Add frontmatter:

   ```md
   ---
   title: "My post title"
   date: 2026-07-09
   description: "Optional one-line summary for SEO."
   ---

   Your post, in markdown.
   ```

3. Commit and push. The filename (minus `.md`) becomes the URL: `/posts/my-post/`.

That's it.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site into dist/
```
