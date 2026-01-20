import type z from "zod";
import type { FileRoutesByTo } from "./routeTree.gen";
import type { TodoSchema } from "./schemas/todo-schema";

export interface ChallengeRoute {
	title: string;
	path: keyof FileRoutesByTo;
}

export type Todo = z.infer<typeof TodoSchema>;
