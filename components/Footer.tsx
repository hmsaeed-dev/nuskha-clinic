"use client";

import Image from "next/image";
import { Download, Github } from "lucide-react";
import { AUTHOR, GITHUB_URL } from "@/lib/site";

interface FooterProps {
	onDownloadClick?: () => void;
}

export function Footer({ onDownloadClick }: FooterProps) {
	return (
		<footer className="bg-primary text-text-on-dark pt-16 md:pt-20 pb-0 overflow-hidden">
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				{/* Top Architectural Band */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-white/10 items-start">
					{/* Left: Editorial Statement & Primary Conversion */}
					<div className="lg:col-span-5 flex flex-col items-start">
						<Image
							src="/images/nuskha-logo-inverted.svg"
							alt="Nuskha logo"
							width={40}
							height={40}
							referrerPolicy="no-referrer"
							className="w-10 h-10 object-contain mb-5"
						/>
						<h2 className="font-headline text-headline-lg text-text-on-dark mb-3 text-balance">
							Nuskha Clinic
						</h2>
						<p className="font-body text-body-md text-text-on-dark-muted max-w-sm mb-6 text-pretty">
							Offline-first homoeopathic OPD, longitudinal patient
							archive, and local SQL backups—zero cloud
							dependency.
						</p>
						{onDownloadClick && (
							<button
								type="button"
								onClick={onDownloadClick}
								className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-brand-accent text-on-primary hover:bg-brand-accent-hover font-label text-label-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
							>
								<Download
									className="w-4 h-4"
									aria-hidden="true"
								/>
								Download for Windows
							</button>
						)}
					</div>

					{/* Right: 3-Column Navigation Index */}
					<div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10 lg:pl-12 lg:pt-2">
						<div className="flex flex-col gap-3">
							<span className="text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
								Workspace
							</span>
							<nav
								aria-label="Workspace links"
								className="flex flex-col gap-2.5"
							>
								<a
									href="#product"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									OPD Workspace
								</a>
								<a
									href="#product"
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Patient Archive
								</a>
								<a
									href="#product"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Practice Analytics
								</a>
								<a
									href="#features"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Keyboard Shortcuts
								</a>
							</nav>
						</div>

						<div className="flex flex-col gap-3">
							<span className="text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
								Platform
							</span>
							<nav
								aria-label="Platform links"
								className="flex flex-col gap-2.5"
							>
								<a
									href="#architecture"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Local SQL DB
								</a>
								<a
									href="#architecture"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Offline Backups
								</a>
								<a
									href="#roadmap"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Product Roadmap
								</a>
								<a
									href="#download"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Windows Installer
								</a>
							</nav>
						</div>

						<div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
							<span className="text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
								Clinic
							</span>
							<nav
								aria-label="Clinic links"
								className="flex flex-col gap-2.5"
							>
								<a
									href="#download"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Setup &amp; FAQ
								</a>
								<a
									href="#features"
									className="font-label whitespace-nowrap text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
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
							className="text-text-on-dark whitespace-nowrap underline underline-offset-4 hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
						>
							{AUTHOR.name}
						</a>{" "}
						<a
							href={AUTHOR.url}
							target="_blank"
							rel="noopener noreferrer"
							className="text-text-on-dark-muted whitespace-nowrap hover:text-text-on-dark"
						>
						</a>
					</p>
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex whitespace-nowrap items-center gap-1.5 font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark"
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
