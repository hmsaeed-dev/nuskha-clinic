"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
	ArrowDown,
	Database,
	Download,
	Keyboard,
	WifiOff,
} from "lucide-react";
import { SHOWROOM_IMAGES } from "@/lib/showroom-data";
import { ShowroomImage } from "./ShowroomImage";

interface HeroSectionProps {
	onDownloadClick: () => void;
	onPreviewImage: (src: string, alt: string, title: string) => void;
}

const DEFAULT_TILT = { rotateX: 4, rotateY: -6 };

export function HeroSection({
	onDownloadClick,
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
		"Nuskha OPD Workspace showing patient list, longitudinal visit history, and active remedy prescription panel";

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
					<motion.div
						initial={prefersReduced ? false : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
						className="lg:col-span-5 flex flex-col gap-5 sm:gap-6"
					>
						<h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary text-balance">
							Built for your clinic.{" "}
							<span className="text-brand-accent">
								Not generic hospitals.
							</span>
						</h1>

						<p className="font-body text-body-lg text-text-secondary text-pretty max-w-prose">
							Keyboard-driven OPD, instant patient recall, and
							local records. Zero internet required.
						</p>

						<div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
							<button
								type="button"
								onClick={onDownloadClick}
								className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-12 px-5 sm:px-6 rounded-full bg-primary text-on-primary active:bg-primary-hover hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
							>
								<Download
									className="w-4.5 h-4.5 shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-lg">
									Download for Windows
								</span>
							</button>

							<a
								href="#product"
								className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-12 px-5 sm:px-6 rounded-full text-brand-accent active:bg-surface-tint-terracotta hover:bg-surface-tint-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap"
							>
								<ArrowDown
									className="w-4.5 h-4.5 shrink-0"
									aria-hidden="true"
								/>
								<span className="font-label text-label-lg">
									See in action
								</span>
							</a>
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
					</motion.div>

					{/* Right Column (~58%): Interactive 3D Perspective Stage */}
					<div className="lg:col-span-7 perspective-stage py-4">
						<div
							className="relative preserve-3d hero-tilt-card group"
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
									width={1400}
									height={875}
									priority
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
