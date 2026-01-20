import { GithubIcon, type LucideIcon, MailIcon, UserIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface Detail {
	label: string;
	value: string;
	icon: LucideIcon;
	type: "text" | "url" | "email";
}

const APPLICANT_DETAILS: Detail[] = [
	{
		label: "Name",
		value: "Rahmat Hidayatullah",
		icon: UserIcon,
		type: "text",
	},
	{
		label: "Email",
		value: "rahmat.zenta@gmail.com",
		icon: MailIcon,
		type: "email",
	},
	{
		label: "Github",
		value: "https://github.com/erhahahaa",
		icon: GithubIcon,
		type: "url",
	},
	{
		label: "Repo",
		value: "https://github.com/erhahahaa/y-ventures-group-entry-test",
		icon: GithubIcon,
		type: "url",
	},
];

const ApplicantDetailCardItem = ({
	label,
	value,
	icon: Icon,
	type,
}: Detail) => {
	const renderValue = () => {
		switch (type) {
			case "url":
				return (
					<a
						href={value}
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary hover:underline"
					>
						{value}
					</a>
				);
			case "email":
				return (
					<a href={`mailto:${value}`} className="text-primary hover:underline">
						{value}
					</a>
				);
			default:
				return <span>{value}</span>;
		}
	};

	return (
		<div className="flex items-center gap-2">
			<span className="text-muted-foreground">
				<Icon size={20} />
			</span>
			<div>
				<p className="text-muted-foreground">{label}</p>
				{renderValue()}
			</div>
		</div>
	);
};

export const ApplicantDetailCard = () => {
	return (
		<Card className="min-w-sm">
			<CardHeader>
				<CardTitle>Applicants Details</CardTitle>
			</CardHeader>
			<Separator />
			<CardContent className="space-y-4">
				{APPLICANT_DETAILS.map((detail) => (
					<ApplicantDetailCardItem key={detail.label} {...detail} />
				))}
			</CardContent>
		</Card>
	);
};
