"use client";

import { useRef, useState, type ReactNode } from "react";
import { SHOWROOM_CHAPTERS, type ShowroomChapter } from "@/lib/showroom-data";

interface ShowroomCarouselProps {
	renderText: (chapter: ShowroomChapter) => ReactNode;
	renderImage: (chapter: ShowroomChapter) => ReactNode;
}

/** Swipeable cards for screens too small for the pinned stage. */
export function ShowroomCarousel({ renderText, renderImage }: ShowroomCarouselProps) {
	const listRef = useRef<HTMLUListElement>(null);
	const [activeIndex, setActiveIndex] = useState(0);

	/** How far the list must scroll to line up with a card. */
	const getOffset = (list: HTMLUListElement, index: number) =>
		(list.children[index] as HTMLElement).offsetLeft -
		(list.children[0] as HTMLElement).offsetLeft;

	const handleScroll = () => {
		const list = listRef.current;
		if (!list) return;
		const maxScroll = list.scrollWidth - list.clientWidth;
		const lastIndex = SHOWROOM_CHAPTERS.length - 1;
		if (list.scrollLeft >= maxScroll - 2) {
			setActiveIndex(lastIndex);
			return;
		}
		const distances = SHOWROOM_CHAPTERS.map((_, index) =>
			Math.abs(getOffset(list, index) - list.scrollLeft),
		);
		setActiveIndex(distances.indexOf(Math.min(...distances)));
	};

	const goToCard = (index: number) => {
		const list = listRef.current;
		if (!list) return;
		// Smooth or instant is decided in CSS, which respects reduced motion.
		list.scrollTo({ left: getOffset(list, index) });
	};

	return (
		<>
			<div
				role="group"
				aria-label="Choose a screen"
				className="flex justify-between sm:justify-start sm:gap-2 mb-5"
			>
				{SHOWROOM_CHAPTERS.map((chapter, index) => (
					<button
						key={chapter.id}
						type="button"
						onClick={() => goToCard(index)}
						aria-current={index === activeIndex ? "step" : undefined}
						className="showroom-tab min-h-11 px-2 sm:px-3 font-label text-label-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
					>
						{chapter.shortLabel}
					</button>
				))}
			</div>

			<ul
				ref={listRef}
				onScroll={handleScroll}
				className="showroom-cards flex gap-4 overflow-x-auto pb-6"
			>
				{SHOWROOM_CHAPTERS.map((chapter) => (
					<li
						key={chapter.id}
						className="snap-start shrink-0 w-[88%] sm:w-[72%] lg:w-[48%] flex flex-col rounded-2xl overflow-hidden bg-surface border border-border"
					>
						<div className="border-b border-border">{renderImage(chapter)}</div>
						<div className="p-5 sm:p-6">{renderText(chapter)}</div>
					</li>
				))}
			</ul>
		</>
	);
}
