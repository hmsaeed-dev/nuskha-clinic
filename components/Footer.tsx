"use client";

import Image from "next/image";

interface FooterProps {
	onDownloadClick: () => void;
}

export function Footer({ onDownloadClick }: FooterProps) {
	return (
		<footer className="bg-primary text-text-on-dark pt-16 md:pt-20 pb-0 overflow-hidden">
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				{/* Top Architectural Band */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-primary/50">
					{/* Left: Editorial Statement & Primary Conversion */}
					<div className="lg:col-span-6 flex flex-col items-start">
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
						<p className="font-body text-body-md text-text-on-dark-muted max-w-md mb-7 text-pretty">
							Offline-first homoeopathic OPD, longitudinal patient
							archive, and local SQL backups—zero cloud
							dependency.
						</p>
					</div>

					{/* Right: 3-Column Navigation Index */}
					<div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pt-2">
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
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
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
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Practice Analytics
								</a>
								<a
									href="#features"
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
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
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Local SQL DB
								</a>
								<a
									href="#architecture"
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Offline Backups
								</a>
								<a
									href="#roadmap"
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Product Roadmap
								</a>
								<a
									href="#download"
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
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
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Setup &amp; FAQ
								</a>
								<a
									href="#features"
									className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
								>
									Shortcut Reference
								</a>
							</nav>
						</div>
					</div>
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
