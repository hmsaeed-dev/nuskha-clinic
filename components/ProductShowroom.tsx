"use client";

import { useEffect, useRef, useState } from "react";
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

function ChapterText({ chapter }: { chapter: ShowroomChapter }) {
	return (
		<>
			<h3 className="mb-2 font-headline text-headline-md text-text-primary text-balance">
				{chapter.title}
			</h3>
			<p className="font-body text-body-lg text-text-secondary mb-5 text-pretty">
				{chapter.description}
			</p>
			<ul className="flex flex-col gap-2.5">
				{chapter.bullets.map((bullet) => (
					<li
						key={bullet.text}
						className="flex items-center gap-2.5 text-text-primary"
					>
						<BulletIcon
							icon={bullet.icon}
							accentColor={bullet.accentColor}
						/>
						<span className="font-body text-body-md">
							{renderBulletText(bullet.text, bullet.highlightCode)}
						</span>
					</li>
				))}
			</ul>
		</>
	);
}

const STEP_COUNT = SHOWROOM_CHAPTERS.length;

export function ProductShowroom({ onPreviewImage }: ProductShowroomProps) {
	const [activeIndex, setActiveIndex] = useState(0);
	const trackRef = useRef<HTMLDivElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);

	/** Where the pinned stage starts on the page, and how far it stays pinned. */
	const measure = () => {
		const track = trackRef.current;
		const stage = stageRef.current;
		if (!track || !stage || track.offsetHeight === 0) return null;
		const pinnedAt = parseFloat(getComputedStyle(stage).top) || 0;
		return {
			start: track.getBoundingClientRect().top + window.scrollY - pinnedAt,
			distance: track.offsetHeight - stage.offsetHeight,
		};
	};

	useEffect(() => {
		const update = () => {
			const range = measure();
			if (!range || range.distance <= 0) return;
			const progress = (window.scrollY - range.start) / range.distance;
			const index = Math.floor(progress * STEP_COUNT);
			setActiveIndex(Math.min(STEP_COUNT - 1, Math.max(0, index)));
		};

		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);

	const goToStep = (index: number) => {
		const range = measure();
		if (!range) return;
		// The stage is pinned, so an instant jump only shows the step changing.
		window.scrollTo({
			top: range.start + ((index + 0.5) / STEP_COUNT) * range.distance,
			behavior: "instant",
		});
	};

	return (
		<section id="product" className="py-12 sm:py-16 md:py-24 stage:py-0">
			{/* Small screens: each step with its own screenshot */}
			<div className="stage:hidden max-w-7xl mx-auto px-4 md:px-8">
				<h2 className="font-headline text-headline-lg text-text-primary mb-10 sm:mb-14 text-balance">
					One workspace for the whole day
				</h2>
				<div className="flex flex-col gap-12 sm:gap-16">
					{SHOWROOM_CHAPTERS.map((chapter) => (
						<article key={chapter.id} className="reveal">
							<ChapterText chapter={chapter} />
							<div className="mt-6 rounded-lg overflow-hidden shadow-xl bg-surface">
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
					))}
				</div>
			</div>

			{/* Large screens: a pinned stage. Scrolling changes text and screenshot as one. */}
			<div ref={trackRef} className="hidden stage:block showroom-track">
				<div
					ref={stageRef}
					className="sticky top-16 h-[calc(100dvh-4rem)] flex flex-col justify-center"
				>
					<div className="w-full max-w-7xl mx-auto px-8">
						<div className="flex items-end justify-between gap-8 mb-8">
							<h2 className="font-headline text-headline-lg text-text-primary text-balance">
								One workspace for the whole day
							</h2>
							<div
								role="group"
								aria-label="Choose a screen"
								className="flex shrink-0 gap-2"
							>
								{SHOWROOM_CHAPTERS.map((chapter, index) => (
									<button
										key={chapter.id}
										type="button"
										onClick={() => goToStep(index)}
										aria-current={
											index === activeIndex ? "step" : undefined
										}
										className="showroom-tab min-h-11 px-3 font-label text-label-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
									>
										{chapter.shortLabel}
									</button>
								))}
							</div>
						</div>

						<div className="grid">
							{SHOWROOM_CHAPTERS.map((chapter, index) => (
								<article
									key={chapter.id}
									data-state={
										index === activeIndex
											? "active"
											: index < activeIndex
												? "past"
												: "next"
									}
									className="showroom-step [grid-area:1/1] grid grid-cols-12 gap-12 items-center"
								>
									<div className="showroom-part col-span-5">
										<ChapterText chapter={chapter} />
									</div>
									<div className="showroom-part showroom-shot col-span-7 justify-self-end rounded-lg overflow-hidden shadow-2xl bg-surface">
										<ShowroomImage
											src={chapter.image}
											alt={chapter.alt}
											width={1920}
											height={1200}
											sizes="(min-width: 2400px) 1000px, (min-width: 1280px) 800px, 58vw"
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
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
