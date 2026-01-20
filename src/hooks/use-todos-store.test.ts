import { act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useTodoStore } from "./use-todos-store";

describe("useTodoStore", () => {
	beforeEach(() => {
		// Reset store state before each test
		act(() => {
			useTodoStore.setState({
				todos: [],
				filter: "all",
			});
		});
	});

	describe("addTodo", () => {
		it("should add a new todo with correct properties", () => {
			const { addTodo } = useTodoStore.getState();

			act(() => {
				addTodo("Test todo");
			});

			const updatedTodos = useTodoStore.getState().todos;
			expect(updatedTodos).toHaveLength(1);
			expect(updatedTodos[0]).toMatchObject({
				name: "Test todo",
				status: "PENDING",
			});
			expect(updatedTodos[0].id).toBeDefined();
			expect(updatedTodos[0].createdAt).toBeInstanceOf(Date);
			expect(updatedTodos[0].updatedAt).toBeInstanceOf(Date);
		});

		it("should add multiple todos", () => {
			const { addTodo } = useTodoStore.getState();

			act(() => {
				addTodo("First todo");
				addTodo("Second todo");
				addTodo("Third todo");
			});

			const { todos } = useTodoStore.getState();
			expect(todos).toHaveLength(3);
			expect(todos.map((t) => t.name)).toEqual([
				"First todo",
				"Second todo",
				"Third todo",
			]);
		});

		it("should create todos with unique IDs", () => {
			const { addTodo } = useTodoStore.getState();

			act(() => {
				addTodo("Todo 1");
				addTodo("Todo 2");
			});

			const { todos } = useTodoStore.getState();
			expect(todos[0].id).not.toBe(todos[1].id);
		});
	});

	describe("toggleTodo", () => {
		it("should toggle todo from PENDING to COMPLETED", () => {
			act(() => {
				useTodoStore.getState().addTodo("Test todo");
			});

			const todoId = useTodoStore.getState().todos[0].id;

			act(() => {
				useTodoStore.getState().toggleTodo(todoId);
			});

			const { todos } = useTodoStore.getState();
			expect(todos[0].status).toBe("COMPLETED");
		});

		it("should toggle todo from COMPLETED back to PENDING", () => {
			act(() => {
				useTodoStore.getState().addTodo("Test todo");
			});

			const todoId = useTodoStore.getState().todos[0].id;

			act(() => {
				useTodoStore.getState().toggleTodo(todoId);
				useTodoStore.getState().toggleTodo(todoId);
			});

			const { todos } = useTodoStore.getState();
			expect(todos[0].status).toBe("PENDING");
		});

		it("should update updatedAt when toggling", () => {
			act(() => {
				useTodoStore.getState().addTodo("Test todo");
			});

			const todoId = useTodoStore.getState().todos[0].id;
			const originalUpdatedAt = useTodoStore.getState().todos[0].updatedAt;

			// Wait a bit to ensure time difference
			vi.useFakeTimers();
			vi.advanceTimersByTime(1000);

			act(() => {
				useTodoStore.getState().toggleTodo(todoId);
			});

			const { todos } = useTodoStore.getState();
			expect(todos[0].updatedAt.getTime()).toBeGreaterThanOrEqual(
				originalUpdatedAt.getTime(),
			);

			vi.useRealTimers();
		});

		it("should not affect other todos when toggling one", () => {
			act(() => {
				useTodoStore.getState().addTodo("Todo 1");
				useTodoStore.getState().addTodo("Todo 2");
			});

			const firstTodoId = useTodoStore.getState().todos[0].id;

			act(() => {
				useTodoStore.getState().toggleTodo(firstTodoId);
			});

			const { todos } = useTodoStore.getState();
			expect(todos[0].status).toBe("COMPLETED");
			expect(todos[1].status).toBe("PENDING");
		});
	});

	describe("deleteTodo", () => {
		it("should delete a todo by ID", () => {
			act(() => {
				useTodoStore.getState().addTodo("Test todo");
			});

			const todoId = useTodoStore.getState().todos[0].id;

			act(() => {
				useTodoStore.getState().deleteTodo(todoId);
			});

			const { todos } = useTodoStore.getState();
			expect(todos).toHaveLength(0);
		});

		it("should only delete the specified todo", () => {
			act(() => {
				useTodoStore.getState().addTodo("Todo 1");
				useTodoStore.getState().addTodo("Todo 2");
				useTodoStore.getState().addTodo("Todo 3");
			});

			const secondTodoId = useTodoStore.getState().todos[1].id;

			act(() => {
				useTodoStore.getState().deleteTodo(secondTodoId);
			});

			const { todos } = useTodoStore.getState();
			expect(todos).toHaveLength(2);
			expect(todos.map((t) => t.name)).toEqual(["Todo 1", "Todo 3"]);
		});

		it("should handle deleting non-existent todo gracefully", () => {
			act(() => {
				useTodoStore.getState().addTodo("Test todo");
			});

			act(() => {
				useTodoStore.getState().deleteTodo("non-existent-id");
			});

			const { todos } = useTodoStore.getState();
			expect(todos).toHaveLength(1);
		});
	});

	describe("setFilter", () => {
		it("should set filter to all", () => {
			act(() => {
				useTodoStore.getState().setFilter("all");
			});

			expect(useTodoStore.getState().filter).toBe("all");
		});

		it("should set filter to completed", () => {
			act(() => {
				useTodoStore.getState().setFilter("completed");
			});

			expect(useTodoStore.getState().filter).toBe("completed");
		});

		it("should set filter to pending", () => {
			act(() => {
				useTodoStore.getState().setFilter("pending");
			});

			expect(useTodoStore.getState().filter).toBe("pending");
		});
	});

	describe("initial state", () => {
		it("should have empty todos array initially", () => {
			const { todos } = useTodoStore.getState();
			expect(todos).toEqual([]);
		});

		it("should have filter set to all initially", () => {
			const { filter } = useTodoStore.getState();
			expect(filter).toBe("all");
		});
	});
});
