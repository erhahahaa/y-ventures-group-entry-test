import { createFileRoute } from "@tanstack/react-router";
import { ApplicantDetailCard } from "@/components/applicant-detail-card";
import { ChallengeCard } from "@/components/challenge-card";

export const Route = createFileRoute("/")({
	component: App,
});
function App() {
	return (
		<div className="h-full w-full flex items-center justify-center flex-col gap-4 md:gap-8">
			<h2 className="text-2xl font-bold">Y Ventures Group - Entry Test</h2>
			<ChallengeCard />
			<ApplicantDetailCard />
		</div>
	);
}
