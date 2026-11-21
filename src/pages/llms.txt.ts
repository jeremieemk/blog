// llms.txt: a plain-text summary of the site for AI assistants and search engines.
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { SITE } from "../site";

export async function GET(context: APIContext) {
  const posts = (await getCollection("posts")).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const site = context.site!;
  const lines = [
    `# ${SITE.fullName}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.fullName} (also "Jérémie K", and "iZem" as a music producer) is a ${SITE.jobTitle.toLowerCase()}. Topics: ${SITE.knowsAbout.join(", ")}.`,
    "",
    "## Posts",
    "",
    ...posts.map((post) => {
      const url = new URL(`/posts/${post.id}/`, site).href;
      const desc = post.data.description ? `: ${post.data.description}` : "";
      return `- [${post.data.title}](${url})${desc}`;
    }),
    "",
    "## Elsewhere",
    "",
    ...SITE.sameAs.map((url) => `- ${url}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
