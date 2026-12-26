"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CalendarClock, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface HeaderProps {
	onReleaseClick: () => void;
}

const NAV_LINKS = [
	{ href: "#product", label: "Features" },
	{ href: "#architecture", label: "Offline" },
	{ href: "#features", label: "Shortcuts" },
	{ href: "#roadmap", label: "Roadmap" },
	{ href: "#download", label: "FAQ" },
];

/** Phones have no keyboard shortcuts, so that section is hidden there. */
const MOBILE_NAV_LINKS = NAV_LINKS.filter(({ href }) => href !== "#features");

export function Header({ onReleaseClick }: HeaderProps) {
	const [mobileOpen, setMobileOpen] = useState(false);
	const headerRef = useRef<HTMLElement>(null);

	useEffect(() => {
		if (!mobileOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMobileOpen(false);
		};

		const handlePointerDown = (event: PointerEvent) => {
			if (!headerRef.current?.contains(event.target as Node)) {
				setMobileOpen(false);
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		document.addEventListener("pointerdown", handlePointerDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.removeEventListener("pointerdown", handlePointerDown);
		};
	}, [mobileOpen]);

	return (
		<header ref={headerRef} className="sticky top-0 z-30 bg-bg-app/95 backdrop-blur-sm border-b border-border">
			<div className="page-container h-16 flex items-center justify-between gap-3 pt-[env(safe-area-inset-top)]">
				<a
					href="#hero"
					className="flex min-h-11 items-center gap-2 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-md shrink-0"
				>
					<Image
						src="/images/nuskha-logo-color.svg"
						alt=""
						width={36}
						height={36}
						loading="eager"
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
					className="hidden md:flex items-center gap-6 lg:gap-8"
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
						onClick={onReleaseClick}
						className="inline-flex items-center justify-center gap-2 h-11 px-4 sm:px-5 rounded-full bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
					>
						<CalendarClock
							className="hidden sm:block w-4.5 h-4.5 shrink-0"
							aria-hidden="true"
						/>
						<span className="font-label text-label-lg">
							Release status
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
						<motion.nav
							aria-label="Mobile navigation"
							initial={{ opacity: 0, y: -8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{
								duration: 0.18,
								ease: [0.2, 0, 0, 1],
							}}
							className="md:hidden absolute top-full left-0 right-0 z-50 max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto bg-surface border-b border-border shadow-lg px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 flex flex-col gap-1"
						>
							{MOBILE_NAV_LINKS.map((link) => (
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
				)}
			</AnimatePresence>
		</header>
	);
}
