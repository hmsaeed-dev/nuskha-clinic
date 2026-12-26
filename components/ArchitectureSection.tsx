import {
	ArrowDown,
	CloudOff,
	Database,
	DatabaseBackup,
	HardDrive,
	Lock,
	MonitorSmartphone,
	WifiOff,
} from "lucide-react";

const LAYERS = [
	{
		icon: WifiOff,
		iconBg: "bg-surface-tint-teal text-on-surface-tint-teal",
		title: "Works without Wi-Fi",
		description:
			"Search, prescribe and record fees with no internet connection.",
	},
	{
		icon: Lock,
		iconBg: "bg-surface-tint-terracotta text-on-surface-tint-terracotta",
		title: "No cloud account",
		description:
			"Patient histories stay in a database on your PC, not on someone else’s server.",
	},
	{
		icon: DatabaseBackup,
		iconBg: "bg-surface-tint-mint text-on-surface-tint-mint",
		title: "A backup every day",
		description: (
			<>
				Nuskha backs up once a day by itself. Press{" "}
				<kbd className="whitespace-nowrap font-mono text-mono-sm text-text-primary">
					Ctrl + Shift + B
				</kbd>{" "}
				for an extra one.
			</>
		),
	},
];

const PC_PARTS = [
	{
		icon: MonitorSmartphone,
		title: "Nuskha",
		detail: "The Windows app you work in",
	},
	{
		icon: Database,
		title: "SQL Server database",
		detail: "Patients, visits, remedies and fees",
	},
	{
		icon: DatabaseBackup,
		title: "Backups folder",
		detail: "The last 14 daily backups, plus any you make",
	},
];

export function ArchitectureSection() {
	return (
		<section
			id="architecture"
			className="reveal py-12 sm:py-16 md:py-24 bg-surface"
		>
			<div className="page-container">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-14 items-center">
					<div className="lg:col-span-6 flex flex-col">
						<h2 className="font-headline text-headline-lg text-text-primary mb-3 text-balance">
							Your records stay on your PC.
						</h2>
						<p className="font-body text-body-lg text-text-secondary md:mb-8 text-pretty">
							The app, the database and the backups all live on
							your clinic’s computer.
						</p>

						<ul className="hidden md:block divide-y divide-border border-y border-border">
							{LAYERS.map(
								({ icon: Icon, iconBg, title, description }) => (
									<li
										key={title}
										className="py-4 flex items-start gap-4"
									>
										<span
											className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}
										>
											<Icon
												className="w-4.5 h-4.5"
												aria-hidden="true"
											/>
										</span>
										<div className="flex-1 min-w-0">
											<h3 className="font-title text-title-md text-text-primary mb-0.5">
												{title}
											</h3>
											<p className="font-body text-body-md text-text-secondary">
												{description}
											</p>
										</div>
									</li>
								),
							)}
						</ul>
					</div>

					{/* Where the data lives */}
					<div className="lg:col-span-6 flex flex-col gap-4">
						<div className="rounded-2xl bg-primary text-text-on-dark p-5 sm:p-7">
							<p className="font-title text-title-md mb-5">
								Your clinic PC
							</p>
							<ol className="flex flex-col">
								{PC_PARTS.map(
									({ icon: Icon, title, detail }, index) => (
										<li key={title}>
											{index > 0 && (
												<ArrowDown
													className="w-5 h-5 my-2 ml-7 text-text-on-dark-muted"
													aria-hidden="true"
												/>
											)}
											<div className="flex items-center gap-4 rounded-xl bg-ink-surface p-4">
												<Icon
													className="w-6 h-6 ml-1 shrink-0 text-surface-tint-mint"
													aria-hidden="true"
												/>
												<div>
													<p className="font-title text-title-md">
														{title}
													</p>
													<p className="font-body text-body-md text-text-on-dark-muted">
														{detail}
													</p>
												</div>
											</div>
										</li>
									),
								)}
							</ol>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="hidden md:flex rounded-xl border border-border p-4 items-start gap-3">
								<HardDrive
									className="w-5 h-5 mt-0.5 text-primary shrink-0"
									aria-hidden="true"
								/>
								<p className="font-body text-body-md text-text-secondary">
									<strong className="text-text-primary">
										USB drive, if you want.
									</strong>{" "}
									Choose a second folder for copies.
								</p>
							</div>
							<div className="rounded-xl border border-dashed border-border p-4 flex items-start gap-3">
								<CloudOff
									className="w-5 h-5 mt-0.5 text-brand-accent shrink-0"
									aria-hidden="true"
								/>
								<p className="font-body text-body-md text-text-secondary">
									<strong className="text-text-primary">
										Cloud: not used.
									</strong>{" "}
									Nuskha does not upload records.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
