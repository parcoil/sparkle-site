import type { LayoutServerLoad } from './$types';
import { getAllPosts } from '#lib/server/blog.js';
import { getReleaseInfo } from '#lib/server/releases.js';

export const load: LayoutServerLoad = async ({ fetch, setHeaders }) => {
	setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=3600' });

	const [releaseInfo, posts] = await Promise.all([
		getReleaseInfo(fetch),
		Promise.resolve(getAllPosts())
	]);

	const latestPost = posts[0];

	return {
		releaseInfo,
		latestPost: latestPost ? { slug: latestPost.slug, title: latestPost.title } : null
	};
};
