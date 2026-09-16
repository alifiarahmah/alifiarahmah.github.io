import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Entries whose filename starts with `!` (e.g. `!my-draft.md`) are treated as
 * unpublished drafts: they can live in the repo and be committed, but are
 * excluded from the build so they never show up on the site.
 */
const DRAFT_PREFIX = '!';

/** Returns published blog entries only (drafts excluded). */
export async function getPublishedPosts(): Promise<CollectionEntry<'blog'>[]> {
	const posts = await getCollection('blog');
	return posts.filter((post) => !post.id.startsWith(DRAFT_PREFIX));
}
