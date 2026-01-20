import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Todo } from "@/types";

export type TodoFilter = "all" | "completed" | "pending";

interface TodoState {
	todos: Todo[];
	filter: TodoFilter;
	addTodo: (name: string) => void;
	toggleTodo: (id: string) => void;
	deleteTodo: (id: string) => void;
	setFilter: (filter: TodoFilter) => void;
}

export const useTodoStore = create<TodoState>()(
	persist(
		(set) => ({
			todos: [],
			filter: "all" as TodoFilter,

			addTodo: (name: string) =>
				set((state) => {
					const now = new Date();
					const newTodo: Todo = {
						id: crypto.randomUUID(),
						name,
						status: "PENDING",
						createdAt: now,
						updatedAt: now,
					};
					return { todos: [...state.todos, newTodo] };
				}),

			toggleTodo: (id: string) =>
				set((state) => ({
					todos: state.todos.map((todo) =>
						todo.id === id
							? {
									...todo,
									status: todo.status === "COMPLETED" ? "PENDING" : "COMPLETED",
									updatedAt: new Date(),
								}
							: todo,
					),
				})),

			deleteTodo: (id: string) =>
				set((state) => ({
					todos: state.todos.filter((todo) => todo.id !== id),
				})),

			setFilter: (filter: TodoFilter) => set({ filter }),
		}),
		{
			name: "todo-storage",
			storage: createJSONStorage(() => localStorage, {
				reviver: (_key, value) => {
					if (
						typeof value === "string" &&
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/.test(value)
					) {
						return new Date(value);
					}
					return value;
				},
			}),
			partialize: (state) => ({ todos: state.todos }),
		},
	),
);
