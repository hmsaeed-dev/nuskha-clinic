import Image from "next/image";
import {
	BadgeCheck,
	BookOpen,
	CheckCircle2,
	CloudOff,
	Minus,
	X,
} from "lucide-react";
import { COMPARISON_ROWS } from "@/lib/showroom-data";

export function ProblemMatrix() {
	return (
		<section
			id="problem"
			className="reveal py-12 sm:py-16 md:py-24 bg-surface"
		>
			<div className="page-container">
				{/* Centered Heading */}
				<header className="max-w-3xl mx-auto text-center mb-8 md:mb-16">
					<h2 className="font-headline text-headline-lg text-text-primary mb-4 text-balance">
						What did you prescribe last time?
					</h2>

					<p className="font-body text-body-lg text-text-secondary text-pretty max-w-2xl mx-auto">
						Find the last visit, check the prescription and see any outstanding fee before you start the next note.
					</p>
				</header>

				{/* Phones: one short list, the problem and then the answer */}
				<ul className="md:hidden rounded-2xl bg-primary text-text-on-dark px-5 divide-y divide-white/10">
					{COMPARISON_ROWS.map((row) => (
						<li key={row.label} className="py-4 flex items-start gap-3">
							<CheckCircle2
								className="w-5 h-5 mt-0.5 text-surface-tint-mint shrink-0"
								aria-hidden="true"
							/>
							<div className="font-body text-body-md">
								<p className="text-text-on-dark-muted">
									<span className="sr-only">On paper: </span>
									<s>{row.paper}</s>
								</p>
								<p className="font-title text-title-md">
									<span className="sr-only">With Nuskha: </span>
									{row.nuskha}
								</p>
							</div>
						</li>
					))}
				</ul>

				{/* Three-column Comparison Matrix */}
				<div className="hidden md:grid grid-cols-3 items-stretch">
					{/* Paper Registers */}
					<div className="pt-6 md:pr-8 flex flex-col">
						<div className="flex items-center gap-2.5 mb-2">
							<BookOpen
								className="w-5 h-5 text-text-secondary shrink-0"
								aria-hidden="true"
							/>

							<h3 className="font-title text-title-md text-text-primary">
								Paper registers
							</h3>
						</div>

						<p className="font-body text-body-md text-text-secondary mb-6">
							Offline, but slow in a crowded OPD.
						</p>

						<ul className="divide-y divide-border text-left">
							{COMPARISON_ROWS.map((row) => (
								<li key={row.label} className="py-3.5">
									<div className="font-body text-body-md text-text-secondary flex items-start gap-2.5">
										<X
											className="w-5 h-5 text-status-decline shrink-0"
											aria-hidden="true"
										/>
										<span><span className="block font-label text-label-sm text-text-primary">{row.label}</span>{row.paper}</span>
									</div>
								</li>
							))}
						</ul>
					</div>

					{/* Cloud EHRs */}
					<div className="pt-6 md:px-8 md:border-l md:border-border flex flex-col">
						<div className="flex items-center gap-2.5 mb-2">
							<CloudOff
								className="w-5 h-5 text-brand-accent shrink-0"
								aria-hidden="true"
							/>

							<h3 className="font-title text-title-md text-text-primary">
								Cloud EHRs
							</h3>
						</div>

						<p className="font-body text-body-md text-text-secondary mb-6">
							Access depends on the service and connection.
						</p>

						<ul className="divide-y divide-border text-left">
							{COMPARISON_ROWS.map((row) => (
								<li key={row.label} className="py-3.5">
									<div className="font-body text-body-md text-text-secondary flex items-start gap-2.5">
										<Minus
											className="w-5 h-5 text-brand-accent shrink-0"
											aria-hidden="true"
										/>
										<span><span className="block font-label text-label-sm text-text-primary">{row.label}</span>{row.cloud}</span>
									</div>
								</li>
							))}
						</ul>
					</div>

					{/* Nuskha */}
					<div className="bg-primary text-text-on-dark rounded-2xl p-6 md:-my-4 md:py-8 shadow-2xl border-t-4 border-brand-accent card-3d-lift flex flex-col">
						<div className="flex items-center gap-2.5 mb-2">
							<Image
								src="/images/nuskha-logo-inverted.svg"
								alt=""
								width={24}
								height={24}
								aria-hidden="true"
								className="w-6 h-6 object-contain shrink-0"
							/>

							<h3 className="font-title text-title-md text-text-on-dark">
								Nuskha
							</h3>
						</div>

						<p className="font-body text-body-md text-text-on-dark-muted mb-6">
							Quick like a register, searchable like software.
						</p>

						<ul className="divide-y divide-primary/40 border-t border-primary/40 text-left">
							{COMPARISON_ROWS.map((row) => (
								<li key={row.label} className="py-3.5">
									<div className="font-body text-body-md text-text-on-dark flex items-start gap-2.5">
										{row.nuskhaIcon === "verified" ? (
											<BadgeCheck
												className="w-5 h-5 text-surface-tint-terracotta shrink-0"
												aria-hidden="true"
											/>
										) : (
											<CheckCircle2
												className="w-5 h-5 text-surface-tint-mint shrink-0"
												aria-hidden="true"
											/>
										)}

										<span><span className="block font-label text-label-sm text-text-on-dark-muted">{row.label}</span>{row.nuskha}</span>
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}
