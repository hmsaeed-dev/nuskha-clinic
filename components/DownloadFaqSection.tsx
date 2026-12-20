'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Download } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/showroom-data';

interface DownloadFaqSectionProps {
  onDownloadClick: () => void;
}

function renderFaqAnswer(item: (typeof FAQ_ITEMS)[number]) {
  const tokens = [
    ...(item.monoToken ? [item.monoToken] : []),
    ...(item.monoTokens ?? []),
  ];
  if (tokens.length === 0) return item.answer;
  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = item.answer.split(new RegExp(`(${escaped.join('|')})`, 'g'));
  return parts.map((part, idx) =>
    tokens.includes(part) ? (
      <span key={idx} className="font-mono text-mono-sm text-text-primary">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export function DownloadFaqSection({ onDownloadClick }: DownloadFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id="download"
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
      className="py-16 md:py-20 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left: Open Download CTA & System Specs */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-headline text-headline-lg text-text-primary text-balance">
              Ready for your desk.
            </h2>
            <p className="font-body text-body-lg text-text-secondary text-pretty">
              Bring patient records, prescriptions, and daily OPD into one calm, offline workspace.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onDownloadClick}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
              >
                <Download className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">Download Nuskha for Windows</span>
              </button>
            </div>

            <p className="font-label text-label-sm text-text-secondary pt-2">
              Installer &amp; portable .exe
            </p>
          </div>

          {/* Right: Clean Borderless 5-Question FAQ */}
          <div className="lg:col-span-7 flex flex-col">
            <h3 className="font-headline text-headline-md text-text-primary mb-4">
              Frequently Asked Questions
            </h3>

            <div className="divide-y divide-border border-y border-border">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left font-title text-title-md text-text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-md"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-brand-accent shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="font-body text-body-md text-text-secondary pt-3 text-pretty">
                            {renderFaqAnswer(item)}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
