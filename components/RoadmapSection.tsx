'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Check, Circle, CircleDot, FlaskConical, Landmark, Leaf } from 'lucide-react';

export function RoadmapSection() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id="roadmap"
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
      className="py-12 sm:py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <h2 className="font-headline text-headline-lg text-text-primary mb-3 text-balance">
            Start fast today. Grow when ready.
          </h2>
          <p className="font-body text-body-lg text-text-secondary text-pretty">
            Core OPD is ready now. Dispensary, printing, and sync follow in stages.
          </p>
        </div>

        {/* Desktop Curved String Map + Mobile Vertical String Map */}
        <div className="relative">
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-8 relative pl-8 md:pl-0 border-l-2 border-dashed border-border md:border-l-0">
            {/* Node 01: Available Now */}
            <article className="relative md:pt-14 flex flex-col items-start md:items-center md:text-center">
              <span
                className="md:hidden absolute -left-[43px] top-0 w-5 h-5 rounded-full bg-primary ring-4 ring-surface-tint-teal"
                aria-hidden="true"
              />

              <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-primary text-on-primary shadow-lg ring-4 ring-surface-tint-teal mb-6 relative z-10 card-3d-lift">
                <Leaf className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
              </div>

              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-mono-sm text-primary tabular-nums">STAGE 01</span>
                <span className="font-label text-label-sm text-status-improved">Available Now</span>
              </div>
              <h3 className="font-headline text-headline-md text-text-primary mb-4">
                Practice Essentials
              </h3>
              <ul className="inline-flex flex-col items-start text-left gap-2.5 text-text-secondary">
                {[
                  'Keyboard-first OPD workspace',
                  'Longitudinal patient records',
                  'Billing, dues & medicine macros',
                  'Local backups & analytics',
                ].map((item) => (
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
              <span
                className="md:hidden absolute -left-[43px] top-0 w-5 h-5 rounded-full bg-brand-accent ring-4 ring-surface-tint-terracotta"
                aria-hidden="true"
              />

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
                {[
                  'Dispensary & tincture inventory',
                  'Thermal & A4 Rx printing',
                  'Repertory & Materia Medica lookup',
                  'Smart case summaries',
                ].map((item) => (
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
              <span
                className="md:hidden absolute -left-[43px] top-0 w-5 h-5 rounded-full bg-surface border-2 border-primary"
                aria-hidden="true"
              />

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
                {[
                  'Encrypted multi-branch sync',
                  'Doctor–receptionist collaboration',
                  'Opt-in outcomes research',
                ].map((item) => (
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
    </motion.section>
  );
}
