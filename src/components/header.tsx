import { Link } from "@tanstack/react-router";
import { CHALLENGE_ROUTES } from "@/constants";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { buttonVariants } from "./ui/button";

export const Header = () => {
	return (
		<header className="flex items-center justify-between p-4 md:p-6 lg:p-8 rounded-md transition-transform">
			<nav>
				<Link to="/" className="text-xl font-bold">
					YVG-ET
				</Link>
			</nav>
			<nav className="flex items-center justify-center">
				{CHALLENGE_ROUTES.map((route) => (
					<Link
						key={route.path}
						to={route.path}
						className={cn(
							buttonVariants({
								variant: "link",
							}),
						)}
					>
						{route.title}
					</Link>
				))}
				<ThemeToggle />
			</nav>
		</header>
	);
};
