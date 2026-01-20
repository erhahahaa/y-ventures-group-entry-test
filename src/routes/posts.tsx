import { createFileRoute } from "@tanstack/react-router";
import {
	AlertCircle,
	Loader2,
	MessageSquare,
	Search,
	User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useComments, usePost, usePosts } from "@/hooks/use-posts";
import type { Post } from "@/types";

export const Route = createFileRoute("/posts")({
	component: PostsPage,
});

function PostsPage() {
	const [activeTab, setActiveTab] = useState("browse");

	return (
		<div className="container mx-auto max-w-4xl py-8 px-4">
			<Card>
				<CardHeader>
					<CardTitle className="text-2xl">Posts</CardTitle>
					<CardDescription>
						Browse all posts or search by ID to view details and comments
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Tabs value={activeTab} onValueChange={setActiveTab}>
						<TabsList className="mb-6">
							<TabsTrigger value="browse">
								<MessageSquare className="size-4 mr-1.5" />
								Browse
							</TabsTrigger>
							<TabsTrigger value="search">
								<Search className="size-4 mr-1.5" />
								Search by ID
							</TabsTrigger>
						</TabsList>

						<TabsContent value="browse">
							<BrowsePostsTab />
						</TabsContent>

						<TabsContent value="search">
							<SearchPostTab />
						</TabsContent>
					</Tabs>
				</CardContent>
			</Card>
		</div>
	);
}

function BrowsePostsTab() {
	const loadMoreRef = useRef<HTMLDivElement>(null);

	const {
		data,
		isLoading,
		isError,
		error,
		refetch,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	} = usePosts();

	const posts = data?.pages.flatMap((page) => page.posts) ?? [];

	// Infinite scroll with Intersection Observer
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
					fetchNextPage();
				}
			},
			{ threshold: 0.1 },
		);

		const currentRef = loadMoreRef.current;
		if (currentRef) {
			observer.observe(currentRef);
		}

		return () => {
			if (currentRef) {
				observer.unobserve(currentRef);
			}
		};
	}, [hasNextPage, isFetchingNextPage, fetchNextPage]);

	// Loading State
	if (isLoading) {
		return (
			<div className="space-y-3">
				{[1, 2, 3, 4, 5].map((i) => (
					<PostCardSkeleton key={i} />
				))}
			</div>
		);
	}

	// Error State
	if (isError) {
		return (
			<Alert variant="destructive">
				<AlertCircle className="size-4" />
				<AlertTitle>Error loading posts</AlertTitle>
				<AlertDescription className="flex items-center justify-between">
					<span>{error?.message || "Failed to fetch posts"}</span>
					<Button variant="outline" size="sm" onClick={() => refetch()}>
						Retry
					</Button>
				</AlertDescription>
			</Alert>
		);
	}

	// Empty State
	if (posts.length === 0) {
		return (
			<Empty className="border">
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<MessageSquare />
					</EmptyMedia>
					<EmptyTitle>No posts found</EmptyTitle>
					<EmptyDescription>
						There are no posts available at the moment.
					</EmptyDescription>
				</EmptyHeader>
			</Empty>
		);
	}

	// Posts List
	return (
		<div className="space-y-3">
			{posts.map((post) => (
				<PostCard key={post.id} post={post} />
			))}

			{/* Load More Trigger */}
			<div ref={loadMoreRef} className="py-4 flex justify-center">
				{isFetchingNextPage && (
					<div className="flex items-center gap-2 text-muted-foreground">
						<Loader2 className="size-4 animate-spin" />
						<span className="text-sm">Loading more posts...</span>
					</div>
				)}
				{!hasNextPage && posts.length > 0 && (
					<p className="text-sm text-muted-foreground">No more posts to load</p>
				)}
			</div>
		</div>
	);
}

function SearchPostTab() {
	const [searchId, setSearchId] = useState("");
	const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

	const {
		data: post,
		isLoading: isLoadingPost,
		isError: isErrorPost,
		error: postError,
	} = usePost(selectedPostId);

	const {
		data: comments,
		isLoading: isLoadingComments,
		isError: isErrorComments,
	} = useComments(selectedPostId);

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		const id = Number.parseInt(searchId, 10);
		if (!Number.isNaN(id) && id > 0) {
			setSelectedPostId(id);
		}
	};

	const handleClear = () => {
		setSearchId("");
		setSelectedPostId(null);
	};

	return (
		<div className="space-y-6">
			{/* Search Form */}
			<form onSubmit={handleSearch} className="flex gap-2">
				<Input
					type="number"
					placeholder="Enter Post ID (1-100)..."
					value={searchId}
					onChange={(e) => setSearchId(e.target.value)}
					min={1}
					className="flex-1"
				/>
				<Button type="submit" disabled={!searchId || isLoadingPost}>
					<Search className="size-4" />
					Search
				</Button>
				{selectedPostId && (
					<Button type="button" variant="outline" onClick={handleClear}>
						Clear
					</Button>
				)}
			</form>

			{/* Initial State - No Search Yet */}
			{!selectedPostId && (
				<Empty className="border">
					<EmptyHeader>
						<EmptyMedia variant="icon">
							<Search />
						</EmptyMedia>
						<EmptyTitle>Search for a post</EmptyTitle>
						<EmptyDescription>
							Enter a post ID above to view its details and comments.
						</EmptyDescription>
					</EmptyHeader>
				</Empty>
			)}

			{/* Loading State */}
			{selectedPostId && isLoadingPost && (
				<div className="space-y-4">
					<PostCardSkeleton />
					<div className="space-y-2">
						<Skeleton className="h-5 w-24" />
						{[1, 2, 3].map((i) => (
							<CommentSkeleton key={i} />
						))}
					</div>
				</div>
			)}

			{/* Error State */}
			{selectedPostId && isErrorPost && (
				<Alert variant="destructive">
					<AlertCircle className="size-4" />
					<AlertTitle>Error</AlertTitle>
					<AlertDescription>
						{postError?.message || "Failed to fetch post"}
					</AlertDescription>
				</Alert>
			)}

			{/* Post Result */}
			{post && (
				<div className="space-y-6">
					<PostCard post={post} />

					{/* Comments Section */}
					<div className="space-y-3">
						<h4 className="font-medium flex items-center gap-2">
							<MessageSquare className="size-4" />
							Comments
						</h4>

						{/* Loading Comments */}
						{isLoadingComments && (
							<div className="space-y-2">
								{[1, 2, 3].map((i) => (
									<CommentSkeleton key={i} />
								))}
							</div>
						)}

						{/* Error Loading Comments */}
						{isErrorComments && (
							<Alert variant="destructive">
								<AlertCircle className="size-4" />
								<AlertTitle>Error</AlertTitle>
								<AlertDescription>Failed to load comments</AlertDescription>
							</Alert>
						)}

						{/* Comments List */}
						{comments && comments.length > 0 && (
							<div className="space-y-2">
								{comments.map((comment) => (
									<Card key={comment.id} size="sm">
										<CardContent className="pt-4">
											<div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
												<User className="size-3" />
												{comment.email}
											</div>
											<p className="font-medium text-sm">{comment.name}</p>
											<p className="text-sm text-muted-foreground mt-1">
												{comment.body}
											</p>
										</CardContent>
									</Card>
								))}
							</div>
						)}

						{/* Empty Comments */}
						{comments && comments.length === 0 && (
							<p className="text-sm text-muted-foreground">
								No comments for this post.
							</p>
						)}
					</div>
				</div>
			)}
		</div>
	);
}

function PostCard({ post }: { post: Post }) {
	return (
		<Card size="sm">
			<CardHeader className="pb-2">
				<CardTitle className="text-base">
					#{post.id} - {post.title}
				</CardTitle>
				<CardDescription className="text-xs">
					User ID: {post.userId}
				</CardDescription>
			</CardHeader>
			<CardContent>
				<p className="text-sm text-muted-foreground">{post.body}</p>
			</CardContent>
		</Card>
	);
}

function PostCardSkeleton() {
	return (
		<Card size="sm">
			<CardHeader className="pb-2">
				<Skeleton className="h-5 w-3/4" />
				<Skeleton className="h-3 w-20" />
			</CardHeader>
			<CardContent>
				<Skeleton className="h-4 w-full mb-1" />
				<Skeleton className="h-4 w-2/3" />
			</CardContent>
		</Card>
	);
}

function CommentSkeleton() {
	return (
		<Card size="sm">
			<CardContent className="pt-4">
				<Skeleton className="h-3 w-32 mb-2" />
				<Skeleton className="h-4 w-3/4 mb-1" />
				<Skeleton className="h-4 w-full" />
			</CardContent>
		</Card>
	);
}
