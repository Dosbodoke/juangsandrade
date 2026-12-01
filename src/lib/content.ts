import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/ui";

// Entries live under src/content/<collection>/<locale>/<slug>.md
export const slugOf = (entry: { id: string }) => entry.id.split("/").slice(1).join("/");
const inLocale = (locale: Locale) => (entry: { id: string }) => entry.id.startsWith(`${locale}/`);

export async function getProjects(locale: Locale) {
  const projects = await getCollection("projects", inLocale(locale));
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Published posts, newest first. Drafts are visible only in dev. */
export async function getPosts(locale: Locale) {
  const posts = await getCollection(
    "writing",
    (post: CollectionEntry<"writing">) => inLocale(locale)(post) && (import.meta.env.DEV || !post.data.draft),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
