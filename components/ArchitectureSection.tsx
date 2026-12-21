"use client";

import { motion, useReducedMotion } from "motion/react";
import { CloudOff, DatabaseBackup, Lock, WifiOff } from "lucide-react";
import { ARCH_STATES, SHOWROOM_IMAGES } from "@/lib/showroom-data";
import { ShowroomImage } from "./ShowroomImage";

const LAYERS = [
	{
		id: "offline",
		title: "Works without Wi-Fi",
		description: "Search, prescribe, and bill offline with zero lag.",
		iconBg: "bg-surface-tint-teal text-on-surface-tint-teal",
		icon: "wifi",
	},
	{
		id: "sql",
		title: "Local SQL storage",
		description:
			"Patient histories stay on your PC, never third-party servers.",
		iconBg: "bg-surface-tint-terracotta text-on-surface-tint-terracotta",
		icon: "lock",
	},
	{
		id: "backup",
		title: "One-click backups",
		description: (
			<>
				Press{" "}
				<span className="text-mono-sm text-text-primary">
					Ctrl+Shift+B
				</span>{" "}
				anytime for a local snapshot.
			</>
		),
		iconBg: "bg-surface-tint-mint text-on-surface-tint-mint",
		icon: "backup",
	},
] as const;

export function ArchitectureSection() {
	const prefersReduced = useReducedMotion();
	const stage = ARCH_STATES.offline;

	return (
		<motion.section
			id="architecture"
			initial={prefersReduced ? false : { opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.15 }}
			transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
			className="py-12 sm:py-16 md:py-24 bg-surface"
		>
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-center">
					{/* Left Column: Static Editorial Copy & Architecture Layers */}
					<div className="lg:col-span-5 flex flex-col">
						<h2 className="font-headline text-headline-lg text-text-primary mb-3 text-balance">
							Your records stay on your PC.
						</h2>
						<p className="font-body text-body-lg text-text-secondary mb-8 text-pretty">
							Self-contained Windows app. Local SQL Server. Zero
							cloud dependency.
						</p>

						<ul
							className="divide-y divide-border border-y border-border"
							aria-label="Local-first architecture layers"
						>
							{LAYERS.map((layer) => (
								<li
									key={layer.id}
									className="py-4 flex items-start gap-4"
								>
									<span
										className={`w-10 h-10 rounded-lg ${layer.iconBg} flex items-center justify-center shrink-0`}
									>
										{layer.icon === "wifi" && (
											<WifiOff
												className="w-4.5 h-4.5"
												aria-hidden="true"
											/>
										)}
										{layer.icon === "lock" && (
											<Lock
												className="w-4.5 h-4.5"
												aria-hidden="true"
											/>
										)}
										{layer.icon === "backup" && (
											<DatabaseBackup
												className="w-4.5 h-4.5"
												aria-hidden="true"
											/>
										)}
									</span>
									<div className="flex-1 min-w-0">
										<h3 className="font-title text-title-md text-text-primary mb-0.5">
											{layer.title}
										</h3>
										<p className="font-body text-body-md text-text-secondary">
											{layer.description}
										</p>
									</div>
								</li>
							))}
						</ul>
					</div>

					{/* Right Column: Static Visual Stage */}
					<div className="lg:col-span-7 perspective-stage">
						<div className="relative preserve-3d">
							{/* Main Bespoke 3D Studio Render */}
							<div className="rounded-2xl overflow-hidden shadow-xl border border-border bg-bg-app">
								<ShowroomImage
									src={SHOWROOM_IMAGES.localVault}
									alt="Nuskha local Windows workstation connected to a solid-state backup drive"
									width={1400}
									height={900}
									fallbackLabel="Local SQL Server Vault"
									className="w-full h-auto block object-cover"
								/>
							</div>

							{/* Static Top-Left Offline Seal */}
							<div className="hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-xl bg-ink-surface text-text-on-dark shadow-lg border border-primary/40 absolute -top-4 left-6 z-layer-front">
								<span className="w-8 h-8 rounded-lg bg-brand-accent text-on-brand-accent flex items-center justify-center shrink-0">
									<CloudOff
										className="w-4.5 h-4.5"
										aria-hidden="true"
									/>
								</span>
								<div className="leading-tight">
									<span className="font-mono text-mono-sm text-text-on-dark block">
										{stage.endpoint}
									</span>
									<span className="font-label text-label-sm text-text-on-dark-muted">
										{stage.cloudText}
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</motion.section>
	);
}
