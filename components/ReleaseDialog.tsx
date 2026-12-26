"use client";

import { Database, Github, Globe, Monitor, X } from "lucide-react";
import { AUTHOR, GITHUB_URL } from "@/lib/site";
import { Dialog } from "./Dialog";

interface ReleaseDialogProps {
	open: boolean;
	onClose: () => void;
}

const REQUIREMENTS = [
	{ icon: Monitor, text: "A 64-bit PC with Windows 10 or 11" },
	{
		icon: Database,
		text: "Microsoft SQL Server on the same PC. The free Express edition is enough.",
	},
];

export function ReleaseDialog({ open, onClose }: ReleaseDialogProps) {
	return (
		<Dialog
			open={open}
			onClose={onClose}
			label="Release status"
			className="w-full max-w-lg rounded-2xl"
		>
			<div className="p-5 sm:p-7 flex flex-col gap-5">
				<div className="flex items-start justify-between gap-3">
					<h2 className="font-headline text-headline-md text-text-primary pt-1.5">
						Not ready to download yet
					</h2>
					<button
						type="button"
						onClick={onClose}
						aria-label="Close"
						className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-full text-text-secondary hover:bg-bg-app focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus cursor-pointer"
					>
						<X className="w-5 h-5" aria-hidden="true" />
					</button>
				</div>

				<p className="font-body text-body-lg text-text-secondary text-pretty">
					Nuskha is still being tested, so there is no public installer.
					When it is released, the download will be on this page.
				</p>

				<div className="rounded-xl bg-bg-app p-4 flex flex-col gap-3">
					<h3 className="font-label text-label-lg text-text-primary">
						What you will need
					</h3>
					<ul className="flex flex-col gap-2.5">
						{REQUIREMENTS.map(({ icon: Icon, text }) => (
							<li
								key={text}
								className="flex items-start gap-2.5 font-body text-body-md text-text-secondary"
							>
								<Icon
									className="w-4.5 h-4.5 mt-0.5 text-brand-accent shrink-0"
									aria-hidden="true"
								/>
								{text}
							</li>
						))}
					</ul>
				</div>

				<div className="flex flex-col sm:flex-row gap-3">
					<a
						href={AUTHOR.url}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2"
					>
						<Globe className="w-4.5 h-4.5" aria-hidden="true" />
						Contact the maker
					</a>
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-primary hover:bg-bg-app font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
					>
						<Github className="w-4.5 h-4.5" aria-hidden="true" />
						Follow on GitHub
					</a>
				</div>
			</div>
		</Dialog>
	);
}
