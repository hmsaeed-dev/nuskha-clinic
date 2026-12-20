'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BadgeCheck,
  Filter,
  LogIn,
  Maximize2,
  Pill,
  ReceiptText,
  Ticket,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { SHOWROOM_CHAPTERS, type ShowroomChapter, type ShowroomStepId } from '@/lib/showroom-data';
import { ShowroomImage } from './ShowroomImage';

interface ProductShowroomProps {
  onPreviewImage: (src: string, alt: string, title: string) => void;
}

function BulletIcon({
  icon,
  accentColor,
}: {
  icon: ShowroomChapter['bullets'][number]['icon'];
  accentColor: 'accent' | 'primary';
}) {
  const colorClass = accentColor === 'accent' ? 'text-brand-accent' : 'text-primary';
  const cls = `w-[18px] h-[18px] shrink-0 ${colorClass}`;
  switch (icon) {
    case 'medication':
      return <Pill className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'filter':
      return <Filter className={cls} aria-hidden="true" />;
    case 'receipt':
      return <ReceiptText className={cls} aria-hidden="true" />;
    case 'payments':
      return <Wallet className={cls} aria-hidden="true" />;
    case 'verified':
      return <BadgeCheck className={cls} aria-hidden="true" />;
    case 'ticket':
      return <Ticket className={cls} aria-hidden="true" />;
    case 'login':
      return <LogIn className={cls} aria-hidden="true" />;
  }
}

function renderBulletText(text: string, tokens?: string[]) {
  if (!tokens || tokens.length === 0) return text;
  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'g'));
  return parts.map((part, idx) =>
    tokens.includes(part) ? (
      <span key={idx} className="font-mono text-mono-sm tabular-nums">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export function ProductShowroom({ onPreviewImage }: ProductShowroomProps) {
  const [activeStep, setActiveStep] = useState<ShowroomStepId>('opd');
  const chapterRefs = useRef<Partial<Record<ShowroomStepId, HTMLElement | null>>>({});
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const step = entry.target.getAttribute('data-scroll-step') as ShowroomStepId | null;
            if (step) setActiveStep(step);
          }
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0.05 },
    );

    const nodes = Object.values(chapterRefs.current).filter(Boolean) as HTMLElement[];
    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  const currentChapter =
    SHOWROOM_CHAPTERS.find((chap) => chap.id === activeStep) ?? SHOWROOM_CHAPTERS[0];

  return (
    <section id="product" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-14">
          <h2 className="font-headline text-headline-lg text-text-primary mb-3 text-balance">
            One workspace for the entire clinic day
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Scroll-Triggered Chapters */}
          <div className="lg:col-span-5 flex flex-col gap-12 lg:gap-24 lg:pb-16">
            {SHOWROOM_CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeStep;
              return (
                <article
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[chapter.id] = el;
                  }}
                  data-scroll-step={chapter.id}
                  onClick={() => setActiveStep(chapter.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStep(chapter.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-current={isActive ? 'step' : undefined}
                  className={`cursor-pointer border-l-2 pl-6 py-2 transition-colors duration-control-switch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-r-md ${
                    isActive ? 'border-brand-accent opacity-100' : 'border-border opacity-85 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`font-mono text-mono-sm block mb-2 ${
                      chapter.kickerColor === 'accent' ? 'text-brand-accent' : 'text-primary'
                    }`}
                  >
                    {chapter.kicker}
                  </span>
                  <h3 className="font-headline text-headline-md text-text-primary mb-2">
                    {chapter.title}
                  </h3>
                  <p className="font-body text-body-md text-text-secondary mb-4">
                    {chapter.description}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {chapter.bullets.map((bullet) => (
                      <li key={bullet.text} className="flex items-center gap-2.5 text-text-primary">
                        <BulletIcon icon={bullet.icon} accentColor={bullet.accentColor} />
                        <span className="font-body text-body-md">
                          {renderBulletText(bullet.text, bullet.highlightCode)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Inline mobile preview */}
                  <div className="lg:hidden mt-6 rounded-lg overflow-hidden shadow-xl bg-surface">
                    <ShowroomImage
                      src={chapter.image}
                      alt={chapter.alt}
                      width={1200}
                      height={750}
                      fallbackLabel={chapter.title}
                      onClick={() => onPreviewImage(chapter.image, chapter.alt, chapter.title)}
                      className="w-full h-auto block"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky 3D Screen Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24 perspective-stage">
            <div className="relative preserve-3d group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, rotateX: 4, y: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, rotateX: -3, y: -12, scale: 0.98 }
                  }
                  transition={{ duration: 0.34, ease: [0.2, 0, 0, 1] }}
                  style={{ transformPerspective: 1200 }}
                  className="relative rounded-lg overflow-hidden shadow-2xl bg-surface"
                >
                  <ShowroomImage
                    src={currentChapter.image}
                    alt={currentChapter.alt}
                    width={1400}
                    height={875}
                    fallbackLabel={currentChapter.title}
                    onClick={() =>
                      onPreviewImage(
                        currentChapter.image,
                        currentChapter.alt,
                        currentChapter.title,
                      )
                    }
                    className="w-full h-auto block"
                  />
                  <button
                    type="button"
                    aria-label={`Inspect ${currentChapter.title} screenshot`}
                    onClick={() =>
                      onPreviewImage(
                        currentChapter.image,
                        currentChapter.alt,
                        currentChapter.title,
                      )
                    }
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-ink-surface/85 text-text-on-dark opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-state-change text-label-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-on-dark"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Inspect</span>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
