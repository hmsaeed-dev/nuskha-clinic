"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
	ArrowDown,
	CalendarClock,
	Database,
	Keyboard,
	WifiOff,
} from "lucide-react";
import { SHOWROOM_IMAGES } from "@/lib/showroom-data";
import { ShowroomImage } from "./ShowroomImage";

interface HeroSectionProps {
	onReleaseClick: () => void;
	onPreviewImage: (src: string, alt: string, title: string) => void;
}

const DEFAULT_TILT = { rotateX: 4, rotateY: -6 };

export function HeroSection({
	onReleaseClick,
	onPreviewImage,
}: HeroSectionProps) {
	const sectionRef = useRef<HTMLElement | null>(null);
	const prefersReduced = useReducedMotion();
	const [tilt, setTilt] = useState(DEFAULT_TILT);

	const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
		if (prefersReduced || !sectionRef.current) return;
		const rect = sectionRef.current.getBoundingClientRect();
		const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
		const yNorm = (e.clientY - rect.top) / rect.height - 0.5;
		setTilt({
			rotateY: Number((-6 + xNorm * 10).toFixed(2)),
			rotateX: Number((4 - yNorm * 8).toFixed(2)),
		});
	};

	const handleMouseLeave = () => {
		setTilt(DEFAULT_TILT);
	};

	const heroAlt =
		"Nuskha OPD Workspace with a patient’s past visits on the left and today’s consultation on the right";

	return (
		<section
			id="hero"
			ref={sectionRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			className="py-8 sm:py-12 md:py-20 relative"
		>
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
					{/* Left Column: Dual-Color Editorial Hook */}
					<div
						className="lg:col-span-5 flex flex-col gap-5 sm:gap-6"
					>
						<h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary text-balance">
							Built for your clinic.{" "}
							<span className="block text-brand-accent">
								Not generic hospitals.
							</span>
						</h1>

						<p className="font-body text-body-lg text-text-secondary text-pretty max-w-prose">
							OPD software for homoeopathic doctors. Find a
							patient, see every past remedy and write today’s
							prescription without leaving the keyboard or going
							online.
						</p>

						<div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
							<a
								href="#product"
								className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-12 px-5 sm:px-6 rounded-full bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap"
							>
								<ArrowDown
									className="w-4.5 h-4.5 shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-lg">
									See how it works
								</span>
							</a>

							<button
								type="button"
								onClick={onReleaseClick}
								className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-12 px-5 sm:px-6 rounded-full text-brand-accent hover:bg-surface-tint-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
							>
								<CalendarClock
									className="w-4.5 h-4.5 shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-lg">
									Coming soon to Windows
								</span>
							</button>
						</div>

						{/* Dual-color capability strip (open, borderless) */}
						<div className="pt-4 border-t border-border flex flex-wrap items-center gap-x-6 gap-y-2">
							<div className="flex items-center gap-2 text-text-secondary">
								<WifiOff
									className="w-4.5 h-4.5 text-primary shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-sm">
									100% Offline
								</span>
							</div>
							<div className="flex items-center gap-2 text-text-secondary">
								<Database
									className="w-4.5 h-4.5 text-brand-accent shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-sm">
									Local Database
								</span>
							</div>
							<div className="flex items-center gap-2 text-text-secondary">
								<Keyboard
									className="w-4.5 h-4.5 text-primary shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-sm">
									Keyboard-First
								</span>
							</div>
						</div>
					</div>

					{/* Right Column (~58%): Interactive 3D Perspective Stage */}
					<div className="lg:col-span-7 perspective-stage py-4">
						<div
							className="relative preserve-3d hero-tilt-card group max-lg:transform-none!"
							style={
								prefersReduced
									? undefined
									: {
											transform: `rotateY(${tilt.rotateY}deg) rotateX(${tilt.rotateX}deg)`,
										}
							}
						>

							{/* Main OPD Workspace Screenshot */}
							<div className="relative rounded-lg overflow-hidden shadow-2xl preserve-3d bg-surface">
								<ShowroomImage
									src={SHOWROOM_IMAGES.opd}
									alt={heroAlt}
									width={1920}
									height={1200}
									preload
									phoneFocus="start"
									sizes="(min-width: 2400px) 1000px, (min-width: 1280px) 800px, (min-width: 1024px) 58vw, (min-width: 640px) 100vw, 210vw"
									fallbackLabel="Nuskha OPD Workspace"
									onClick={() =>
										onPreviewImage(
											SHOWROOM_IMAGES.opd,
											heroAlt,
											"OPD Workspace",
										)
									}
									className="w-full h-auto rounded-lg block"
								/>

							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
