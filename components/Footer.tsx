import { Github } from "lucide-react";
import { AUTHOR, GITHUB_URL } from "@/lib/site";

const PHONE_LINKS = [
	{ href: "#product", label: "Features" },
	{ href: "#architecture", label: "Your records" },
	{ href: "#roadmap", label: "Roadmap" },
	{ href: "#download", label: "Release & FAQ" },
];

export function Footer() {
	return (
		<footer className="bg-primary text-text-on-dark pt-12 md:pt-20 pb-0 overflow-hidden">
			<div className="page-container">
				{/* Top Architectural Band */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-12 lg:gap-8 pb-6 md:pb-14 border-b border-white/10 items-start">
					{/* Left: Editorial Statement & Primary Conversion */}
					<div className="lg:col-span-5 flex flex-col items-start">
						<h2 className="font-headline text-headline-lg text-text-on-dark mb-3 text-balance">
							Nuskha
						</h2>
						<p className="font-body text-body-md text-text-on-dark-muted max-w-sm md:mb-6 text-pretty">
							Homoeopathic OPD software that keeps patient records
							on your own PC.
						</p>
					</div>

					<nav aria-label="Footer links" className="md:hidden grid grid-cols-2 gap-x-6">
						{PHONE_LINKS.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="inline-flex items-center min-h-11 font-label text-label-lg text-text-on-dark-muted hover:text-text-on-dark"
							>
								{link.label}
							</a>
						))}
					</nav>

					{/* Right: 3-Column Navigation Index */}
					<div className="hidden md:grid lg:col-span-7 grid-cols-3 gap-x-8 gap-y-10 lg:pl-12 lg:pt-2">
						<div className="flex flex-col gap-1.5">
							<span className="text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
								Workspace
							</span>
							<nav
								aria-label="Workspace links"
								className="flex flex-col items-start"
							>
								<a
									href="#product"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									OPD Workspace
								</a>
								<a
									href="#product"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Patient Search
								</a>
								<a
									href="#product"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Practice Analytics
								</a>
								<a
									href="#features"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Keyboard Shortcuts
								</a>
							</nav>
						</div>

						<div className="flex flex-col gap-1.5">
							<span className="text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
								Platform
							</span>
							<nav
								aria-label="Platform links"
								className="flex flex-col items-start"
							>
								<a
									href="#architecture"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Local Database
								</a>
								<a
									href="#architecture"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Offline Backups
								</a>
								<a
									href="#roadmap"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Product Roadmap
								</a>
								<a
									href="#download"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Release Status
								</a>
							</nav>
						</div>

						<div className="flex flex-col gap-1.5">
							<span className="text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
								Clinic
							</span>
							<nav
								aria-label="Clinic links"
								className="flex flex-col items-start"
							>
								<a
									href="#download"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Setup &amp; FAQ
								</a>
								<a
									href="#features"
									className="inline-flex items-center min-h-11 lg:min-h-8 font-label text-label-lg lg:text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Shortcut Reference
								</a>
							</nav>
						</div>
					</div>
				</div>

				{/* Attribution strip */}
				<div className="pt-5 pb-2 flex flex-wrap items-center justify-between gap-3 border-t border-primary/50">
					<p className="font-body text-body-md text-text-on-dark-muted">
						Built by{" "}
						<a
							href={AUTHOR.url}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center min-h-11 text-text-on-dark whitespace-nowrap underline underline-offset-4 hover:text-surface-tint-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
						>
							{AUTHOR.name}
						</a>
					</p>
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex min-h-11 whitespace-nowrap items-center gap-1.5 font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark"
					>
						<Github className="w-4 h-4" aria-hidden="true" />
						View on GitHub
					</a>
				</div>

				{/* Bottom Monumental Brand Signature */}
				<div
					className="pt-6 md:pt-8 select-none pointer-events-none flex justify-center leading-none overflow-hidden"
					aria-hidden="true"
				>
					<span
						className="font-display font-bold tracking-[-0.04em] text-amber-50 leading-[0.82] mb-[-0.04em]"
						style={{ fontSize: "clamp(4.5rem, 18vw, 14rem)" }}
					>
						Nuskha<span className="text-brand-accent">.</span>
					</span>
				</div>
			</div>
		</footer>
	);
}
