import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Comment, Post } from "@/types";
import { useComments, usePost, usePosts } from "./use-posts";

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

// Create a wrapper with QueryClientProvider
function createWrapper() {
	const queryClient = new QueryClient({
		defaultOptions: {
			queries: {
				retry: false,
			},
		},
	});
	return ({ children }: { children: ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	);
}

describe("use-posts", () => {
	beforeEach(() => {
		mockFetch.mockClear();
	});

	afterEach(() => {
		vi.clearAllMocks();
	});

	describe("usePosts", () => {
		it("should fetch initial page of posts", async () => {
			const mockPosts: Post[] = Array.from({ length: 10 }, (_, i) => ({
				userId: 1,
				id: i + 1,
				title: `Post ${i + 1}`,
				body: `Body ${i + 1}`,
			}));

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: async () => mockPosts,
			});

			const { result } = renderHook(() => usePosts(), {
				wrapper: createWrapper(),
			});

			await waitFor(() => {
				expect(result.current.isSuccess).toBe(true);
			});

			expect(result.current.data?.pages[0].posts).toEqual(mockPosts);
			expect(result.current.data?.pages[0].nextPage).toBe(1);
			expect(mockFetch).toHaveBeenCalledWith(
				"https://jsonplaceholder.typicode.com/posts?_start=0&_limit=10",
			);
		});

		it("should return null nextPage when fewer than 10 posts returned", async () => {
			const mockPosts: Post[] = Array.from({ length: 5 }, (_, i) => ({
				userId: 1,
				id: i + 1,
				title: `Post ${i + 1}`,
				body: `Body ${i + 1}`,
			}));

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: async () => mockPosts,
			});

			const { result } = renderHook(() => usePosts(), {
				wrapper: createWrapper(),
			});

			await waitFor(() => {
				expect(result.current.isSuccess).toBe(true);
			});

			expect(result.current.data?.pages[0].nextPage).toBeNull();
		});

		it("should handle fetch error", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
			});

			const { result } = renderHook(() => usePosts(), {
				wrapper: createWrapper(),
			});

			await waitFor(() => {
				expect(result.current.isError).toBe(true);
			});

			expect(result.current.error?.message).toBe("Failed to fetch posts");
		});
	});

	describe("usePost", () => {
		it("should fetch a single post by ID", async () => {
			const mockPost: Post = {
				userId: 1,
				id: 1,
				title: "Test Post",
				body: "Test body",
			};

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: async () => mockPost,
			});

			const { result } = renderHook(() => usePost(1), {
				wrapper: createWrapper(),
			});

			await waitFor(() => {
				expect(result.current.isSuccess).toBe(true);
			});

			expect(result.current.data).toEqual(mockPost);
			expect(mockFetch).toHaveBeenCalledWith(
				"https://jsonplaceholder.typicode.com/posts/1",
			);
		});

		it("should not fetch when id is null", async () => {
			const { result } = renderHook(() => usePost(null), {
				wrapper: createWrapper(),
			});

			expect(result.current.fetchStatus).toBe("idle");
			expect(mockFetch).not.toHaveBeenCalled();
		});

		it("should not fetch when id is 0 or negative", async () => {
			const { result: result0 } = renderHook(() => usePost(0), {
				wrapper: createWrapper(),
			});
			const { result: resultNeg } = renderHook(() => usePost(-1), {
				wrapper: createWrapper(),
			});

			expect(result0.current.fetchStatus).toBe("idle");
			expect(resultNeg.current.fetchStatus).toBe("idle");
			expect(mockFetch).not.toHaveBeenCalled();
		});

		it("should handle fetch error for single post", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
			});

			const { result } = renderHook(() => usePost(999), {
				wrapper: createWrapper(),
			});

			await waitFor(() => {
				expect(result.current.isError).toBe(true);
			});

			expect(result.current.error?.message).toBe(
				"Failed to fetch post with ID 999",
			);
		});
	});

	describe("useComments", () => {
		it("should fetch comments for a post", async () => {
			const mockComments: Comment[] = [
				{
					postId: 1,
					id: 1,
					name: "Comment 1",
					email: "test@example.com",
					body: "Comment body",
				},
				{
					postId: 1,
					id: 2,
					name: "Comment 2",
					email: "test2@example.com",
					body: "Comment body 2",
				},
			];

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: async () => mockComments,
			});

			const { result } = renderHook(() => useComments(1), {
				wrapper: createWrapper(),
			});

			await waitFor(() => {
				expect(result.current.isSuccess).toBe(true);
			});

			expect(result.current.data).toEqual(mockComments);
			expect(mockFetch).toHaveBeenCalledWith(
				"https://jsonplaceholder.typicode.com/comments?postId=1",
			);
		});

		it("should not fetch when postId is null", async () => {
			const { result } = renderHook(() => useComments(null), {
				wrapper: createWrapper(),
			});

			expect(result.current.fetchStatus).toBe("idle");
			expect(mockFetch).not.toHaveBeenCalled();
		});

		it("should not fetch when postId is 0 or negative", async () => {
			const { result: result0 } = renderHook(() => useComments(0), {
				wrapper: createWrapper(),
			});
			const { result: resultNeg } = renderHook(() => useComments(-1), {
				wrapper: createWrapper(),
			});

			expect(result0.current.fetchStatus).toBe("idle");
			expect(resultNeg.current.fetchStatus).toBe("idle");
			expect(mockFetch).not.toHaveBeenCalled();
		});

		it("should handle fetch error for comments", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
			});

			const { result } = renderHook(() => useComments(1), {
				wrapper: createWrapper(),
			});

			await waitFor(() => {
				expect(result.current.isError).toBe(true);
			});

			expect(result.current.error?.message).toBe(
				"Failed to fetch comments for post 1",
			);
		});
	});
});
