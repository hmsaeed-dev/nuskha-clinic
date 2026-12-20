"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, Github, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GITHUB_URL } from "@/lib/site";

interface HeaderProps {
	onDownloadClick: () => void;
}

const NAV_LINKS = [
	{ href: "#product", label: "Features" },
	{ href: "#architecture", label: "Offline" },
	{ href: "#roadmap", label: "Vision" },
];

export function Header({ onDownloadClick }: HeaderProps) {
	const [mobileOpen, setMobileOpen] = useState(false);

	return (
		<header className="sticky top-0 z-30 bg-bg-app/95 backdrop-blur-sm border-b border-border">
			<div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-3">
				<a
					href="#hero"
					className="flex items-center gap-2 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-md shrink-0"
				>
					<Image
						src="/images/nuskha-logo-color.svg"
						alt="Nuskha logo"
						width={36}
						height={36}
						referrerPolicy="no-referrer"
						className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
					/>
					<div className="flex flex-col min-w-0">
						<span className="font-headline text-title-md text-text-primary leading-none whitespace-nowrap">
							Nuskha
						</span>
						<span className="hidden sm:block font-label text-label-sm text-text-secondary whitespace-nowrap">
							Homoeo Clinic
						</span>
					</div>
				</a>

				<nav
					aria-label="Primary navigation"
					className="hidden md:flex items-center gap-8"
				>
					{NAV_LINKS.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="font-label text-label-lg text-text-secondary hover:text-brand-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
						>
							{link.label}
						</a>
					))}
				</nav>

				<div className="flex items-center gap-2 sm:gap-3 shrink-0">
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="View Nuskha source code on GitHub"
						title="View source on GitHub"
						className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-text-secondary hover:text-primary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus transition-colors"
					>
						<Github className="w-5 h-5" aria-hidden="true" />
					</a>

					<button
						type="button"
						onClick={onDownloadClick}
						className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-10 px-3.5 sm:px-5 rounded-full bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
					>
						<Download
							className="w-4.5 h-4.5 shrink-0"
							aria-hidden="true"
						/>
						<span className="font-label text-label-lg">
							<span className="hidden sm:inline">
								Download
							</span>
						</span>
					</button>

					<button
						type="button"
						aria-label={mobileOpen ? "Close menu" : "Open menu"}
						aria-expanded={mobileOpen}
						onClick={() => setMobileOpen((prev) => !prev)}
						className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-text-primary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus transition-colors cursor-pointer"
					>
						{mobileOpen ? (
							<X className="w-5 h-5" />
						) : (
							<Menu className="w-5 h-5" />
						)}
					</button>
				</div>
			</div>

			<AnimatePresence>
				{mobileOpen && (
					<motion.nav
						aria-label="Mobile navigation"
						initial={{ opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
						className="md:hidden bg-surface border-b border-border px-4 py-3 flex flex-col gap-1"
					>
						{NAV_LINKS.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={() => setMobileOpen(false)}
								className="py-2.5 px-3 rounded-lg font-label text-label-lg text-text-secondary hover:text-brand-accent hover:bg-bg-app transition-colors"
							>
								{link.label}
							</a>
						))}
						<a
							href={GITHUB_URL}
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => setMobileOpen(false)}
							className="py-2.5 px-3 rounded-lg font-label text-label-lg text-text-secondary hover:text-brand-accent hover:bg-bg-app transition-colors inline-flex items-center gap-2"
						>
							<Github className="w-4.5 h-4.5" aria-hidden="true" />
							View source on GitHub
						</a>
					</motion.nav>
				)}
			</AnimatePresence>
		</header>
	);
}
