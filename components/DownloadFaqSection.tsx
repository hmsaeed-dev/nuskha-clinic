"use client";

import { useState } from "react";
import { CalendarClock, ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/showroom-data";

/** Phones start with this many questions. */
const SHORT_FAQ_COUNT = 4;

interface DownloadFaqSectionProps {
	onReleaseClick: () => void;
}

export function DownloadFaqSection({ onReleaseClick }: DownloadFaqSectionProps) {
	const [showAll, setShowAll] = useState(false);

	return (
		<section
			id="download"
			className="reveal py-12 sm:py-16 md:py-20 bg-surface"
		>
			<div className="page-container">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-start">
					<div className="lg:col-span-5 flex flex-col gap-5">
						<h2 className="font-headline text-headline-lg text-text-primary text-balance">
							Coming to Windows.
						</h2>
						<p className="font-body text-body-lg text-text-secondary text-pretty">
							Nuskha is still being tested. See what your PC will
							need and how to hear about the release.
						</p>

						<div className="pt-2">
							<button
								type="button"
								onClick={onReleaseClick}
								className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-12 px-5 sm:px-6 rounded-full bg-brand-accent text-on-brand-accent hover:bg-brand-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
							>
								<CalendarClock
									className="w-4.5 h-4.5 shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-lg">
									Release status
								</span>
							</button>
						</div>
					</div>

					<div className="lg:col-span-7 flex flex-col">
						<h2 className="font-headline text-headline-md text-text-primary mb-4">
							Frequently asked questions
						</h2>

						{/* Native details: answers are in the page for search engines and work without JavaScript. */}
						<div className="divide-y divide-border border-y border-border">
							{FAQ_ITEMS.map((item, index) => (
								<details
									key={item.question}
									name="faq"
									open={index === 0}
									className={`group py-4 ${
										!showAll && index >= SHORT_FAQ_COUNT
											? "max-md:hidden"
											: ""
									}`}
								>
									<summary className="min-h-11 flex items-center justify-between gap-4 font-title text-title-md text-text-primary cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-md">
										{item.question}
										<ChevronDown
											className="w-5 h-5 text-brand-accent shrink-0 transition-transform duration-200 group-open:rotate-180"
											aria-hidden="true"
										/>
									</summary>
									<p className="font-body text-body-md text-text-secondary pt-2 pr-9 text-pretty">
										{item.answer}
									</p>
								</details>
							))}
						</div>
						{!showAll && (
							<button
								type="button"
								onClick={() => setShowAll(true)}
								className="md:hidden mt-3 min-h-11 self-start inline-flex items-center gap-1.5 font-label text-label-lg text-brand-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-sm"
							>
								Show all {FAQ_ITEMS.length} questions
								<ChevronDown className="w-4.5 h-4.5" aria-hidden="true" />
							</button>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
