"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
	BadgeCheck,
	Filter,
	LogIn,
	Pill,
	ReceiptText,
	Ticket,
	TrendingUp,
	Wallet,
} from "lucide-react";
import {
	SHOWROOM_CHAPTERS,
	type ShowroomChapter,
	type ShowroomStepId,
} from "@/lib/showroom-data";
import { ShowroomImage } from "./ShowroomImage";

interface ProductShowroomProps {
	onPreviewImage: (src: string, alt: string, title: string) => void;
}

function BulletIcon({
	icon,
	accentColor,
}: {
	icon: ShowroomChapter["bullets"][number]["icon"];
	accentColor: "accent" | "primary";
}) {
	const colorClass =
		accentColor === "accent" ? "text-brand-accent" : "text-primary";
	const cls = `w-4.5 h-4.5 shrink-0 ${colorClass}`;
	switch (icon) {
		case "medication":
			return <Pill className={cls} aria-hidden="true" />;
		case "trending":
			return <TrendingUp className={cls} aria-hidden="true" />;
		case "filter":
			return <Filter className={cls} aria-hidden="true" />;
		case "receipt":
			return <ReceiptText className={cls} aria-hidden="true" />;
		case "payments":
			return <Wallet className={cls} aria-hidden="true" />;
		case "verified":
			return <BadgeCheck className={cls} aria-hidden="true" />;
		case "ticket":
			return <Ticket className={cls} aria-hidden="true" />;
		case "login":
			return <LogIn className={cls} aria-hidden="true" />;
	}
}

function renderBulletText(text: string, tokens?: string[]) {
	if (!tokens || tokens.length === 0) return text;
	const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
	const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
	return parts.map((part, idx) =>
		tokens.includes(part) ? (
			<span key={idx} className="font-mono text-mono-sm tabular-nums">
				{part}
			</span>
		) : (
			<span key={idx}>{part}</span>
		),
	);
}

export function ProductShowroom({ onPreviewImage }: ProductShowroomProps) {
	const [activeStep, setActiveStep] = useState<ShowroomStepId>("opd");
	const chapterRefs = useRef<
		Partial<Record<ShowroomStepId, HTMLElement | null>>
	>({});
	const prefersReduced = useReducedMotion();

	useEffect(() => {
		if (typeof IntersectionObserver === "undefined") return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						const step = entry.target.getAttribute(
							"data-scroll-step",
						) as ShowroomStepId | null;
						if (step) setActiveStep(step);
					}
				}
			},
			{ rootMargin: "-30% 0px -45% 0px", threshold: 0.05 },
		);

		const nodes = Object.values(chapterRefs.current).filter(
			Boolean,
		) as HTMLElement[];
		nodes.forEach((node) => observer.observe(node));

		return () => observer.disconnect();
	}, []);

	const currentChapter =
		SHOWROOM_CHAPTERS.find((chap) => chap.id === activeStep) ??
		SHOWROOM_CHAPTERS[0];

	return (
		<section id="product" className="py-12 sm:py-16 md:py-24">
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				<div className="max-w-2xl mb-10 sm:mb-14">
					<h2 className="font-headline text-headline-lg text-text-primary mb-3 text-balance">
						One workspace for the whole day
					</h2>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
					{/* Left Column: Scroll-Triggered Chapters */}
					<div className="lg:col-span-5 flex flex-col gap-8 sm:gap-12 lg:gap-24 lg:pb-16">
						{SHOWROOM_CHAPTERS.map((chapter) => {
							const isActive = chapter.id === activeStep;
							return (
								<article
									key={chapter.id}
									ref={(el) => {
										chapterRefs.current[chapter.id] = el;
									}}
									data-scroll-step={chapter.id}
									className={`border-l-2 pl-4 sm:pl-6 py-2 transition-colors duration-control-switch ${
										isActive
											? "border-brand-accent opacity-100"
											: "border-border opacity-85 hover:opacity-100"
									}`}
								>
									<h3 className="mb-2 font-headline text-headline-md text-text-primary">
										<button
											type="button"
											onClick={() => setActiveStep(chapter.id)}
										aria-current={isActive ? "step" : undefined}
											className="min-h-11 inline-flex items-center text-left rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
										>
											{chapter.title}
										</button>
									</h3>
									<p className="font-body text-body-md text-text-secondary mb-4">
										{chapter.description}
									</p>
									<ul className="flex flex-col gap-2">
										{chapter.bullets.map((bullet) => (
											<li
												key={bullet.text}
												className="flex items-center gap-2.5 text-text-primary"
											>
												<BulletIcon
													icon={bullet.icon}
													accentColor={
														bullet.accentColor
													}
												/>
												<span className="font-body text-body-md">
													{renderBulletText(
														bullet.text,
														bullet.highlightCode,
													)}
												</span>
											</li>
										))}
									</ul>

									{/* Inline mobile preview */}
									<div className="lg:hidden mt-6 rounded-lg overflow-hidden shadow-xl bg-surface">
										<ShowroomImage
											src={chapter.image}
											alt={chapter.alt}
											width={1920}
											height={1200}
											phoneFocus={
												chapter.id === "registration"
													? "center"
													: "start"
											}
											sizes="(min-width: 640px) 100vw, 190vw"
											fallbackLabel={chapter.title}
											onClick={() =>
												onPreviewImage(
													chapter.image,
													chapter.alt,
													chapter.title,
												)
											}
											className="w-full h-auto block"
										/>
									</div>
								</article>
							);
						})}
					</div>

					{/* Right Column: Sticky 3D Screen Stage (Desktop) */}
					<div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24 perspective-stage">
						<div className="relative preserve-3d group">
							<AnimatePresence mode="wait">
								<motion.div
									key={currentChapter.id}
									initial={
										prefersReduced
											? { opacity: 1 }
											: {
													opacity: 0,
													rotateX: 4,
													y: 18,
													scale: 0.98,
												}
									}
									animate={{
										opacity: 1,
										rotateX: 0,
										y: 0,
										scale: 1,
									}}
									exit={
										prefersReduced
											? { opacity: 0 }
											: {
													opacity: 0,
													rotateX: -3,
													y: -12,
													scale: 0.98,
												}
									}
									transition={{
										duration: 0.34,
										ease: [0.2, 0, 0, 1],
									}}
									style={{ transformPerspective: 1200 }}
									className="relative rounded-lg overflow-hidden shadow-2xl bg-surface"
								>
									<ShowroomImage
										src={currentChapter.image}
										alt={currentChapter.alt}
										width={1920}
										height={1200}
										sizes="(min-width: 2400px) 1000px, (min-width: 1280px) 800px, 58vw"
										fallbackLabel={currentChapter.title}
										onClick={() =>
											onPreviewImage(
												currentChapter.image,
												currentChapter.alt,
												currentChapter.title,
											)
										}
										className="w-full h-auto block"
									/>
								</motion.div>
							</AnimatePresence>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
