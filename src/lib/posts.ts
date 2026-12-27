import { getCollection, type CollectionEntry } from 'astro:content';
import type { Category } from '../consts';

export type Post = CollectionEntry<'blog'>;

/**
 * 초안을 포함한 모든 글. 글 페이지를 만들 때만 쓴다.
 * 초안은 어디에도 나열하지 않지만 주소를 알면 열린다.
 */
export async function getAllPosts(): Promise<Post[]> {
	return getCollection('blog');
}

/**
 * 목록(홈·카테고리·RSS)에 나열할 글을 최신순으로 반환한다.
 * 초안은 프로덕션 빌드에서만 제외한다 — dev 서버에서는 쓰는 중인 글이 보여야 한다.
 */
export async function getPublishedPosts(category?: Category): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => {
		if (import.meta.env.PROD && data.draft) return false;
		return category ? data.category === category : true;
	});

	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 글의 정식 경로. 카테고리가 곧 첫 경로 조각이다. */
export function postPath(post: Post): string {
	return `/${post.data.category}/${post.id}/`;
}
