import type { FileRoutesByTo } from "./routeTree.gen";

export interface ChallengeRoute {
	title: string;
	path: keyof FileRoutesByTo;
}

export interface Todo {
	id: string;
	name: string;
	status: "COMPLETED" | "PENDING";
	createdAt: Date;
	updatedAt: Date;
}

export interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}

export interface Comment {
	postId: number;
	id: number;
	name: string;
	email: string;
	body: string;
}
