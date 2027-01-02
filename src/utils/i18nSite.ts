import { getCollection, type CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { stripBase, stripLocale } from "@/utils/withBase";

export type AnyPost = CollectionEntry<"posts">;

export function isEnglish(locale?: string): boolean {
  return locale === "en";
}

export function getSiteMeta(locale?: string) {
  if (isEnglish(locale)) {
    return {
      title: "Between Med & AI",
      description:
        "From hospital IT and medical regulations to modern LLMs, AI agents, and computer vision — complex technologies explained clearly through visuals and field experience.",
      ogLocale: "en_US",
    };
  }
  return {
    title: config.site.title,
    description: config.site.description,
    ogLocale: "ko_KR",
  };
}

export async function getLocalePosts(
  locale?: string
): Promise<CollectionEntry<"posts">[]> {
  if (isEnglish(locale)) {
    const enPosts = await getCollection("postsEn");
    if (enPosts.length > 0) {
      return getSortedPosts(enPosts as unknown as CollectionEntry<"posts">[]);
    }
  }
  const koPosts = await getCollection("posts");
  return getSortedPosts(koPosts);
}

/**
 * Computes the counterpart URL in the target locale ("ko" or "en")
 * for the given current pathname.
 */
export function getSwitchLocaleUrl(
  pathname: string,
  currentLocale: string,
  targetLocale: "ko" | "en"
): string {
  const rel = stripBase(pathname);
  const stripped = stripLocale(rel, currentLocale).replace(/^\/+/, "");
  return getRelativeLocaleUrl(targetLocale, stripped);
}
