"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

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

	useEffect(() => {
		if (!mobileOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMobileOpen(false);
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [mobileOpen]);

	return (
		<header className="sticky top-0 z-30 bg-bg-app/95 backdrop-blur-sm border-b border-border">
			<div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-3 pt-[env(safe-area-inset-top)]">
				<a
					href="#hero"
					className="flex min-h-11 items-center gap-2 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-md shrink-0"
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
					className="hidden md:flex hover:cursor-pointer items-center gap-8"
				>
					{NAV_LINKS.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="font-label text-label-lg text-text-secondary min-h-11 inline-flex items-center hover:text-brand-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
						>
							{link.label}
						</a>
					))}
				</nav>

				<div className="flex items-center gap-2 sm:gap-3 shrink-0">
					<button
						type="button"
						onClick={onDownloadClick}
						className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-11 w-11 sm:w-auto sm:px-5 rounded-full bg-transparent sm:bg-primary text-primary sm:text-on-primary active:bg-surface-subtle sm:active:bg-primary-hover hover:bg-primary/10 sm:hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
					>
						<Download
							className="w-5 h-5 sm:w-4.5 sm:h-4.5 shrink-0"
							aria-hidden="true"
						/>
						<span className="hidden sm:inline font-label text-label-lg">
							Download
						</span>
					</button>

					<button
						type="button"
						aria-label={mobileOpen ? "Close menu" : "Open menu"}
						aria-expanded={mobileOpen}
						onClick={() => setMobileOpen((prev) => !prev)}
						className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-text-primary active:bg-surface-tint-teal hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus transition-colors cursor-pointer"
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
					<>
						{/* Invisible click-outside backdrop */}
						<motion.div
							aria-hidden="true"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.18 }}
							onClick={() => setMobileOpen(false)}
							className="md:hidden fixed inset-0 z-40"
						/>

						<motion.nav
							aria-label="Mobile navigation"
							initial={{ opacity: 0, y: -8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{
								duration: 0.18,
								ease: [0.2, 0, 0, 1],
							}}
							className="md:hidden fixed top-[calc(4rem+env(safe-area-inset-top))] left-0 right-0 z-50 max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto bg-surface border-b border-border shadow-lg px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 flex flex-col gap-1"
						>
							{NAV_LINKS.map((link) => (
								<a
									key={link.href}
									href={link.href}
									onClick={() => setMobileOpen(false)}
									className="min-h-11 px-3 flex items-center rounded-lg font-label text-label-lg text-text-secondary active:bg-surface-tint-teal hover:text-brand-accent hover:bg-bg-app transition-colors"
								>
									{link.label}
								</a>
							))}
						</motion.nav>
					</>
				)}
			</AnimatePresence>
		</header>
	);
}
