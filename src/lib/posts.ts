import { getCollection } from 'astro:content';

// Em produção, rascunhos ficam fora de listas, páginas e feed.
export async function getPublishedPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
