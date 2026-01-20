import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	return (
		<div>
			<h1>Y Ventures Group - Entry Test</h1>
		</div>
	);
}
