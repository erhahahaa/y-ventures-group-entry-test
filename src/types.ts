import type { FileRoutesByTo } from "./routeTree.gen";

export interface ChallengeRoute {
	title: string;
	path: keyof FileRoutesByTo;
}
