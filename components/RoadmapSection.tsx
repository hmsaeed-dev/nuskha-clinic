'use client';

import { useReducedMotion } from 'motion/react';
import { Check, ChevronDown, Circle, CircleDot, FlaskConical, Landmark, Leaf } from 'lucide-react';

const STAGES = [
  {
    title: 'Practice Essentials',
    status: 'Built',
    statusClass: 'text-status-improved',
    items: [
      'Keyboard-first OPD workspace',
      'Full visit history for every patient',
      'Fees, dues & analytics',
      'Prescription & history printing',
      'Automatic daily backups',
      'Medicines library with multilingual symptom search',
    ],
  },
  {
    title: 'Clinic Intelligence',
    status: 'Planned',
    statusClass: 'text-brand-accent',
    items: [
      'Dispensary & tincture inventory',
      'Smart case summaries',
    ],
  },
  {
    title: 'Connected Practice',
    status: 'Planned',
    statusClass: 'text-text-secondary',
    items: [
      'Encrypted multi-branch sync',
      'Doctor–receptionist collaboration',
      'Opt-in outcomes research',
    ],
  },
];

export function RoadmapSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="roadmap"
      className="reveal py-12 sm:py-16 md:py-24"
    >
      <div className="page-container">
        <div className="max-w-2xl mx-auto text-center mb-8 md:mb-14">
          <h2 className="font-headline text-headline-lg text-text-primary mb-3 text-balance">
            What works now, and what comes next.
          </h2>
          <p className="font-body text-body-lg text-text-secondary text-pretty">
            The test build includes OPD and the Medicines library. Inventory and multi-branch sync are planned.
          </p>
        </div>

        {/* Phones: what is built is open, what is planned opens on tap */}
        <div className="md:hidden divide-y divide-border border-y border-border">
          {STAGES.map((stage, index) => (
            <details key={stage.title} open={index === 0} className="group py-4">
              <summary className="min-h-11 flex items-center gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-md">
                <span className="flex-1 font-title text-title-md text-text-primary">
                  {stage.title}
                </span>
                <span className={`font-label text-label-sm ${stage.statusClass}`}>
                  {stage.status}
                </span>
                <ChevronDown
                  className="w-5 h-5 text-brand-accent shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="pt-2 flex flex-col gap-2.5 text-text-secondary">
                {stage.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 font-body text-body-md">
                    {index === 0 ? (
                      <Check className="w-4 h-4 text-status-improved shrink-0" aria-hidden="true" />
                    ) : (
                      <Circle className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                    )}
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        {/* Larger screens: curved string map */}
        <div className="relative hidden md:block">
          {/* Desktop SVG Curved String Connecting the 3 Centered Nodes */}
          <div
            className="hidden md:block absolute inset-x-0 top-0 h-28 pointer-events-none"
            aria-hidden="true"
          >
            <svg viewBox="0 0 1200 120" className="w-full h-full" preserveAspectRatio="none">
              <path
                d="M 190 84 C 350 84, 440 28, 600 28 C 760 28, 850 84, 1010 84"
                fill="none"
                stroke="#d3deda"
                strokeWidth="3"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              <path
                d="M 190 84 C 350 84, 440 28, 600 28"
                fill="none"
                stroke="#044a42"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {!prefersReduced && (
                <circle r="5" fill="#b9481f">
                  <animateMotion
                    dur="4.5s"
                    repeatCount="indefinite"
                    path="M 190 84 C 350 84, 440 28, 600 28 C 760 28, 850 84, 1010 84"
                  />
                </circle>
              )}
            </svg>
          </div>

          {/* 3 Connected Milestone Nodes */}
          <div className="grid grid-cols-3 gap-8 relative">
            {/* Node 01: Available Now */}
            <article className="relative md:pt-14 flex flex-col items-start md:items-center md:text-center">

              <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-primary text-on-primary shadow-lg ring-4 ring-surface-tint-teal mb-6 relative z-10 card-3d-lift">
                <Leaf className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
              </div>

              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-mono-sm text-primary tabular-nums">STAGE 01</span>
                <span className="font-label text-label-sm text-status-improved">Built</span>
              </div>
              <h3 className="font-headline text-headline-md text-text-primary mb-4">
                Practice Essentials
              </h3>
              <ul className="inline-flex flex-col items-start text-left gap-2.5 text-text-secondary">
                {STAGES[0].items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check
                      className="w-4 h-4 text-status-improved shrink-0"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md">{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Node 02: Planned (Peak anchor) */}
            <article className="relative md:pt-0 flex flex-col items-start md:items-center md:text-center">

              <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-brand-accent text-on-brand-accent shadow-lg ring-4 ring-surface-tint-terracotta mb-6 relative z-10 card-3d-lift">
                <FlaskConical className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
              </div>

              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-mono-sm text-brand-accent tabular-nums">
                  STAGE 02
                </span>
                <span className="font-label text-label-sm text-brand-accent">Planned</span>
              </div>
              <h3 className="font-headline text-headline-md text-text-primary mb-4">
                Clinic Intelligence
              </h3>
              <ul className="inline-flex flex-col items-start text-left gap-2.5 text-text-secondary">
                {STAGES[1].items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CircleDot
                      className="w-4 h-4 text-brand-accent shrink-0"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md">{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Node 03: Planned */}
            <article className="relative md:pt-14 flex flex-col items-start md:items-center md:text-center">

              <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-surface text-primary border-2 border-primary shadow-md mb-6 relative z-10 card-3d-lift">
                <Landmark className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
              </div>

              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-mono-sm text-text-secondary tabular-nums">
                  STAGE 03
                </span>
                <span className="font-label text-label-sm text-text-secondary">Planned</span>
              </div>
              <h3 className="font-headline text-headline-md text-text-primary mb-4">
                Connected Practice
              </h3>
              <ul className="inline-flex flex-col items-start text-left gap-2.5 text-text-secondary">
                {STAGES[2].items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Circle
                      className="w-4 h-4 text-primary/70 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
