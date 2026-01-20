import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type TodoFilter, useTodoStore } from "@/hooks/use-todos-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/todos")({
	component: TodosPage,
});

function TodosPage() {
	const [newTaskName, setNewTaskName] = useState("");
	const { todos, filter, addTodo, toggleTodo, deleteTodo, setFilter } =
		useTodoStore(
			useShallow((state) => ({
				todos: state.todos,
				filter: state.filter,
				addTodo: state.addTodo,
				toggleTodo: state.toggleTodo,
				deleteTodo: state.deleteTodo,
				setFilter: state.setFilter,
			})),
		);

	const filteredTodos = todos.filter((todo) => {
		if (filter === "completed") return todo.status === "COMPLETED";
		if (filter === "pending") return todo.status === "PENDING";
		return true;
	});

	const handleAddTodo = (e: React.FormEvent) => {
		e.preventDefault();
		const trimmed = newTaskName.trim();
		if (trimmed.length >= 2) {
			addTodo(trimmed);
			setNewTaskName("");
		}
	};

	return (
		<div className="container mx-auto max-w-2xl py-8 px-4">
			<Card>
				<CardHeader>
					<CardTitle className="text-2xl">Todo List</CardTitle>
				</CardHeader>
				<CardContent className="space-y-6">
					{/* Add new task form */}
					<form onSubmit={handleAddTodo} className="flex gap-2">
						<Input
							type="text"
							placeholder="Add a new task..."
							value={newTaskName}
							onChange={(e) => setNewTaskName(e.target.value)}
							className="flex-1"
						/>
						<Button type="submit" disabled={newTaskName.trim().length < 2}>
							<Plus className="size-4" />
							Add
						</Button>
					</form>

					{/* Filter tabs */}
					<Tabs
						value={filter}
						onValueChange={(value) => setFilter(value as TodoFilter)}
					>
						<TabsList>
							<TabsTrigger value="all">All</TabsTrigger>
							<TabsTrigger value="pending">Pending</TabsTrigger>
							<TabsTrigger value="completed">Completed</TabsTrigger>
						</TabsList>

						<TabsContent value={filter} className="mt-4">
							{filteredTodos.length === 0 ? (
								<Empty className="border">
									<EmptyHeader>
										<EmptyMedia variant="icon">
											<Plus />
										</EmptyMedia>
										<EmptyTitle>No tasks found</EmptyTitle>
										<EmptyDescription>
											{filter === "all"
												? "Add your first task to get started."
												: filter === "pending"
													? "No pending tasks. Great job!"
													: "No completed tasks yet."}
										</EmptyDescription>
									</EmptyHeader>
								</Empty>
							) : (
								<ul className="space-y-2">
									{filteredTodos.map((todo) => (
										<li
											key={todo.id}
											className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
										>
											<Checkbox
												checked={todo.status === "COMPLETED"}
												onCheckedChange={() => toggleTodo(todo.id)}
											/>
											<span
												className={cn(
													"flex-1 text-sm",
													todo.status === "COMPLETED" &&
														"text-muted-foreground line-through",
												)}
											>
												{todo.name}
											</span>
											<Button
												variant="destructive"
												size="icon-xs"
												onClick={() => deleteTodo(todo.id)}
											>
												<Trash2 />
											</Button>
										</li>
									))}
								</ul>
							)}
						</TabsContent>
					</Tabs>
				</CardContent>
			</Card>
		</div>
	);
}
