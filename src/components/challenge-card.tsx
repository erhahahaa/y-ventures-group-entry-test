import { Link } from "@tanstack/react-router";
import { CHALLENGE_ROUTES } from "@/constants";
import { cn } from "@/lib/utils";
import type { ChallengeRoute } from "@/types";
import { buttonVariants } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";

const ChallengeCardItem = ({ title, path }: ChallengeRoute) => {
	return (
		<Link
			to={path}
			className={cn(buttonVariants({ variant: "secondary" }), "w-full")}
		>
			{title}
		</Link>
	);
};

export const ChallengeCard = () => {
	return (
		<Card className="min-w-sm">
			<CardHeader>
				<CardTitle>Challenges</CardTitle>
			</CardHeader>
			<Separator />
			<CardContent className="flex items-center gap-4 flex-col">
				{CHALLENGE_ROUTES.map(ChallengeCardItem)}
			</CardContent>
		</Card>
	);
};
