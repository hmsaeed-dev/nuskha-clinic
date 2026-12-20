'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { BadgeCheck, BookOpen, CheckCircle2, CloudOff, Minus, X } from 'lucide-react';
import { COMPARISON_ROWS } from '@/lib/showroom-data';

export function ProblemMatrix() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id="problem"
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Bold Editorial Statement */}
          <div className="lg:col-span-4 flex flex-col">
            <h2 className="font-headline text-headline-lg text-text-primary mb-4 text-balance">
              Paper slows you down. Cloud locks you out.
            </h2>
            <p className="font-body text-body-lg text-text-secondary mb-8 text-pretty">
              Homoeopathic clinics need register-level speed without internet dependency.
            </p>
          </div>

          {/* Right Column: Asymmetric 3-Column Comparison Matrix */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 items-stretch">
              {/* Muted Column 1: Paper Registers */}
              <div className="border-t border-border pt-6 md:pr-6 flex flex-col">
                <div className="flex items-center gap-2.5 mb-2">
                  <BookOpen
                    className="w-[18px] h-[18px] text-text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-title text-title-md text-text-primary">Paper registers</h3>
                </div>
                <p className="font-body text-body-md text-text-secondary mb-6">
                  Offline, but too slow in a crowded OPD.
                </p>

                <dl className="divide-y divide-border border-t border-border text-left">
                  {COMPARISON_ROWS.map((row) => (
                    <div key={row.label} className="py-3.5">
                      <dt className="font-label text-label-sm text-text-secondary mb-1">
                        {row.label}
                      </dt>
                      <dd className="font-body text-body-md text-text-secondary flex items-center gap-2">
                        <X
                          className="w-[18px] h-[18px] text-status-decline shrink-0"
                          aria-hidden="true"
                        />
                        <span>{row.paper}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Muted Column 2: Generic Cloud EHRs */}
              <div className="border-t border-border pt-6 md:px-6 md:border-l md:border-border flex flex-col">
                <div className="flex items-center gap-2.5 mb-2">
                  <CloudOff
                    className="w-[18px] h-[18px] text-brand-accent shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-title text-title-md text-text-primary">Cloud EHRs</h3>
                </div>
                <p className="font-body text-body-md text-text-secondary mb-6">
                  Built for hospitals. Dependent on Wi-Fi.
                </p>

                <dl className="divide-y divide-border border-t border-border text-left">
                  {COMPARISON_ROWS.map((row) => (
                    <div key={row.label} className="py-3.5">
                      <dt className="font-label text-label-sm text-text-secondary mb-1">
                        {row.label}
                      </dt>
                      <dd className="font-body text-body-md text-text-secondary flex items-center gap-2">
                        <Minus
                          className="w-[18px] h-[18px] text-brand-accent shrink-0"
                          aria-hidden="true"
                        />
                        <span>{row.cloud}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Elevated 3D Column 3: Nuskha */}
              <div className="bg-ink-surface text-text-on-dark rounded-2xl p-6 md:-my-4 md:py-8 shadow-2xl border-t-4 border-brand-accent card-3d-lift flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/images/nuskha-logo-inverted.svg"
                      alt=""
                      width={24}
                      height={24}
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 object-contain shrink-0"
                    />
                    <h3 className="font-title text-title-md text-text-on-dark">Nuskha</h3>
                  </div>
                </div>
                <p className="font-body text-body-md text-text-on-dark-muted mb-6">
                  Register speed with instant recall on your PC.
                </p>

                <dl className="divide-y divide-primary/40 border-t border-primary/40 text-left">
                  {COMPARISON_ROWS.map((row) => (
                    <div key={row.label} className="py-3.5">
                      <dt className="font-label text-label-sm text-text-on-dark-muted mb-1">
                        {row.label}
                      </dt>
                      <dd className="font-body text-body-md text-text-on-dark flex items-center gap-2">
                        {row.nuskhaIcon === 'verified' ? (
                          <BadgeCheck
                            className="w-[18px] h-[18px] text-surface-tint-terracotta shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <CheckCircle2
                            className="w-[18px] h-[18px] text-surface-tint-mint shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{row.nuskha}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
