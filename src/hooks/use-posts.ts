import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import type { Comment, Post } from "@/types";

const BASE_URL = "https://jsonplaceholder.typicode.com";
const POSTS_PER_PAGE = 10;

interface PostsPage {
	posts: Post[];
	nextPage: number | null;
}

async function fetchPosts(page: number): Promise<PostsPage> {
	const start = page * POSTS_PER_PAGE;
	const response = await fetch(
		`${BASE_URL}/posts?_start=${start}&_limit=${POSTS_PER_PAGE}`,
	);
	if (!response.ok) {
		throw new Error("Failed to fetch posts");
	}
	const posts: Post[] = await response.json();
	return {
		posts,
		nextPage: posts.length === POSTS_PER_PAGE ? page + 1 : null,
	};
}

async function fetchPostById(id: number): Promise<Post> {
	const response = await fetch(`${BASE_URL}/posts/${id}`);
	if (!response.ok) {
		throw new Error(`Failed to fetch post with ID ${id}`);
	}
	return response.json();
}

async function fetchCommentsByPostId(postId: number): Promise<Comment[]> {
	const response = await fetch(`${BASE_URL}/comments?postId=${postId}`);
	if (!response.ok) {
		throw new Error(`Failed to fetch comments for post ${postId}`);
	}
	return response.json();
}

export function usePosts() {
	return useInfiniteQuery({
		queryKey: ["posts"],
		queryFn: ({ pageParam }) => fetchPosts(pageParam),
		initialPageParam: 0,
		getNextPageParam: (lastPage) => lastPage.nextPage,
	});
}

export function usePost(id: number | null) {
	return useQuery({
		queryKey: ["post", id],
		queryFn: () => fetchPostById(id as number),
		enabled: id !== null && id > 0,
	});
}

export function useComments(postId: number | null) {
	return useQuery({
		queryKey: ["comments", postId],
		queryFn: () => fetchCommentsByPostId(postId as number),
		enabled: postId !== null && postId > 0,
	});
}
