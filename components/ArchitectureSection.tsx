"use client";

import { motion, useReducedMotion } from "motion/react";
import { CloudOff, DatabaseBackup, Lock, Save, WifiOff } from "lucide-react";
import { ARCH_STATES, SHOWROOM_IMAGES, type ArchLayerId } from "@/lib/showroom-data";
import { ShowroomImage } from "./ShowroomImage";

interface ArchitectureSectionProps {
	activeState: ArchLayerId | "backupDone";
	onSelectLayer: (layer: ArchLayerId) => void;
	onRunBackup: () => void;
}

const LAYERS: {
	id: ArchLayerId;
	title: string;
	description: React.ReactNode;
	iconBg: string;
	hoverText: string;
	icon: "wifi" | "lock" | "backup";
}[] = [
	{
		id: "offline",
		title: "Works without Wi-Fi",
		description: "Search, prescribe, and bill offline with zero lag.",
		iconBg: "bg-surface-tint-teal text-on-surface-tint-teal",
		hoverText: "group-hover:text-primary",
		icon: "wifi",
	},
	{
		id: "sql",
		title: "Local SQL storage",
		description:
			"Patient histories stay on your PC, never third-party servers.",
		iconBg: "bg-surface-tint-terracotta text-on-surface-tint-terracotta",
		hoverText: "group-hover:text-brand-accent",
		icon: "lock",
	},
	{
		id: "backup",
		title: "One-click backups",
		description: (
			<>
				Press{" "}
				<span className="font-mono text-mono-sm text-text-primary">
					Ctrl + Shift + B
				</span>{" "}
				anytime for a local snapshot.
			</>
		),
		iconBg: "bg-surface-tint-mint text-on-surface-tint-mint",
		hoverText: "group-hover:text-primary",
		icon: "backup",
	},
];

export function ArchitectureSection({
	activeState,
	onSelectLayer,
	onRunBackup,
}: ArchitectureSectionProps) {
	const prefersReduced = useReducedMotion();
	const stage = ARCH_STATES[activeState];

	return (
		<motion.section
			id="architecture"
			initial={prefersReduced ? false : { opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.15 }}
			transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
			className="py-16 md:py-24 bg-surface"
		>
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
					{/* Left Column: Editorial Copy & Interactive Architecture Layers */}
					<div className="lg:col-span-5 flex flex-col">
						<h2 className="font-headline text-headline-lg text-text-primary mb-3 text-balance">
							Your records stay on your PC.
						</h2>
						<p className="font-body text-body-lg text-text-secondary mb-8 text-pretty">
							Self-contained Windows app. Local SQL Server. Zero
							cloud dependency.
						</p>

						<div
							className="divide-y divide-border border-y border-border mb-7"
							role="list"
							aria-label="Local-first architecture layers"
						>
							{LAYERS.map((layer) => {
								const isSelected = activeState === layer.id;
								return (
									<button
										key={layer.id}
										type="button"
										onClick={() => onSelectLayer(layer.id)}
										onMouseEnter={() =>
											onSelectLayer(layer.id)
										}
										aria-pressed={isSelected}
										className={`w-full text-left py-4 flex items-start gap-4 group transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus cursor-pointer ${
											isSelected
												? "bg-bg-app/60 -mx-2 px-2 rounded-lg"
												: ""
										}`}
									>
										<span
											className={`w-10 h-10 rounded-lg ${layer.iconBg} flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105`}
										>
											{layer.icon === "wifi" && (
												<WifiOff
													className="w-[18px] h-[18px]"
													aria-hidden="true"
												/>
											)}
											{layer.icon === "lock" && (
												<Lock
													className="w-[18px] h-[18px]"
													aria-hidden="true"
												/>
											)}
											{layer.icon === "backup" && (
												<DatabaseBackup
													className="w-[18px] h-[18px]"
													aria-hidden="true"
												/>
											)}
										</span>
										<div className="flex-1 min-w-0">
											<h3
												className={`font-title text-title-md text-text-primary mb-0.5 transition-colors ${layer.hoverText}`}
											>
												{layer.title}
											</h3>
											<p className="font-body text-body-md text-text-secondary">
												{layer.description}
											</p>
										</div>
									</button>
								);
							})}
						</div>

						<div className="flex flex-wrap items-center gap-4">
							<button
								type="button"
								onClick={onRunBackup}
								className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus cursor-pointer whitespace-nowrap"
							>
								<Save
									className="w-[18px] h-[18px]"
									aria-hidden="true"
								/>
								<span>Test local backup</span>
							</button>
							{activeState === "backupDone" && (
								<span className="font-label text-label-sm text-status-improved">
									Saved locally just now
								</span>
							)}
						</div>
					</div>

					{/* Right Column: 3D Hardware Visual Stage + Floating Cards */}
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

							{/* Floating Top-Left Offline Seal (3D Layer) */}
							<div className="hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-xl bg-ink-surface text-text-on-dark shadow-lg border border-primary/40 absolute -top-4 left-6 z-layer-front animate-float-3d-reverse">
								<span className="w-8 h-8 rounded-lg bg-brand-accent text-on-brand-accent flex items-center justify-center shrink-0">
									<CloudOff
										className="w-[18px] h-[18px]"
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

							{/* Floating Bottom-Right Local Data-Flow Bar (3D Layer) */}
							<div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 sm:w-[360px] rounded-xl bg-surface p-4 shadow-xl border border-border z-layer-mid">
								<div className="flex items-center justify-between gap-2 mb-2.5">
									<div className="flex items-center gap-2">
										<span
											className={`w-2.5 h-2.5 rounded-full ${
												stage.accentBar
													? "bg-brand-accent"
													: "bg-status-improved"
											}`}
											aria-hidden="true"
										/>
										<span className="font-label text-label-lg text-text-primary">
											{stage.title}
										</span>
									</div>
								</div>

								{/* Animated Data-Flow Track */}
								<div className="flex items-center gap-3">
									<span className="font-mono text-mono-sm text-text-secondary shrink-0">
										Nuskha.mdf
									</span>
									<div className="flex-1 h-1.5 rounded-full bg-surface-subtle overflow-hidden relative">
										<div
											className={`w-1/2 h-full rounded-full animate-flow-pulse ${
												stage.accentBar
													? "bg-brand-accent"
													: "bg-primary"
											}`}
										/>
									</div>
									<span className="font-mono text-mono-sm text-primary shrink-0">
										{stage.target}
									</span>
								</div>

								<p className="font-body text-body-md text-text-secondary mt-2">
									{stage.desc}
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</motion.section>
	);
}
