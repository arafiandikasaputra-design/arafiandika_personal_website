import { getCollection, type CollectionEntry } from 'astro:content';

/** Artikel non-draft, terbaru lebih dulu. */
export async function getPublishedPosts(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Semua proyek, urut berdasarkan `order` naik. */
export async function getSortedWork(): Promise<CollectionEntry<'work'>[]> {
  const items = await getCollection('work');
  return items.sort((a, b) => a.data.order - b.data.order);
}

/** Proyek `featured: true` untuk bagian Selected Work di Home. */
export async function getFeaturedWork(limit = 3): Promise<CollectionEntry<'work'>[]> {
  const items = await getSortedWork();
  return items.filter((item) => item.data.featured).slice(0, limit);
}

/** Daftar tag unik, terurut abjad. */
export function getUniqueTags(posts: CollectionEntry<'blog'>[]): string[] {
  const tags = new Set(posts.flatMap((post) => post.data.tags));
  return [...tags].sort((a, b) => a.localeCompare(b, 'id'));
}