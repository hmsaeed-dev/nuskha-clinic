'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronRight, CornerDownLeft, X } from 'lucide-react';
import {
  ADDED_REMEDY,
  BASE_REMEDIES,
  SHORTCUT_DEFINITIONS,
  type ShortcutKeyId,
} from '@/lib/showroom-data';

interface KeyboardDeckProps {
  onBackupShortcut: () => void;
  modalOpen: boolean;
}

export function KeyboardDeck({ onBackupShortcut, modalOpen }: KeyboardDeckProps) {
  const [activeKey, setActiveKey] = useState<ShortcutKeyId>('save');
  const [pressedKey, setPressedKey] = useState<ShortcutKeyId | null>(null);
  const prefersReduced = useReducedMotion();

  const triggerShortcut = useCallback((key: ShortcutKeyId) => {
    setActiveKey(key);
    setPressedKey(key);
    window.setTimeout(() => {
      setPressedKey((prev) => (prev === key ? null : prev));
    }, 180);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isEditable) return;

      if (e.ctrlKey && e.shiftKey && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        onBackupShortcut();
        return;
      }

      if (modalOpen) return;

      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        triggerShortcut('save');
      } else if (e.altKey && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        triggerShortcut('repeat');
      } else if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        triggerShortcut('add');
      } else if (e.key === 'Escape') {
        triggerShortcut('esc');
      } else if (e.key === '?') {
        triggerShortcut('help');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, onBackupShortcut, triggerShortcut]);

  const activeState =
    SHORTCUT_DEFINITIONS.find((s) => s.id === activeKey) ?? SHORTCUT_DEFINITIONS[0];

  const remedies = activeState.extraRx ? [...BASE_REMEDIES, ADDED_REMEDY] : BASE_REMEDIES;

  return (
    <motion.section
      id="features"
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
      className="py-16 md:py-24 bg-ink-surface text-text-on-dark"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Hook + Sculpted 3D Keycap Cluster */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-surface-tint-terracotta tracking-wide uppercase">
                Keyboard-First
              </span>
              <h2 className="font-headline text-headline-lg text-text-on-dark text-balance">
                Hands on keys. Eyes on the patient.
              </h2>
              <p className="font-body text-body-lg text-text-on-dark-muted text-pretty max-w-prose">
                Click a key below—or press it on your keyboard—to run a consultation without the
                mouse.
              </p>
            </div>

            {/* 3D Sculpted Keycap Cluster */}
            <div
              className="flex flex-wrap items-center gap-4 pt-2"
              role="group"
              aria-label="Interactive keyboard shortcuts"
            >
              {SHORTCUT_DEFINITIONS.map((shortcut) => {
                const isSelected = shortcut.id === activeKey;
                const isPressed = shortcut.id === pressedKey;
                return (
                  <button
                    key={shortcut.id}
                    type="button"
                    onClick={() => triggerShortcut(shortcut.id)}
                    aria-pressed={isSelected}
                    className={`shortcut-btn group flex flex-col items-start gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-tint-terracotta rounded-md cursor-pointer ${
                      isPressed ? 'shortcut-btn-pressed' : ''
                    }`}
                  >
                    <kbd
                      className={`font-mono text-mono-sm px-4 py-2.5 rounded-md block whitespace-nowrap ${
                        isSelected
                          ? 'keycap-3d-accent bg-brand-accent text-on-brand-accent'
                          : 'keycap-3d bg-surface text-text-primary'
                      }`}
                    >
                      {shortcut.keyLabel}
                    </kbd>
                    <span
                      className={`font-label text-label-sm transition-colors ${
                        isSelected
                          ? 'text-text-on-dark'
                          : 'text-text-on-dark-muted group-hover:text-text-on-dark'
                      }`}
                    >
                      {shortcut.caption}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Key Feedback Line (Open, borderless) */}
            <div className="pt-4 border-t border-primary flex items-start gap-3">
              <CornerDownLeft
                className="w-[18px] h-[18px] text-surface-tint-terracotta shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-body-md text-text-on-dark-muted">
                <strong className="text-text-on-dark">{activeState.feedbackLead}</strong>{' '}
                {activeState.feedbackBody}
              </p>
            </div>
          </div>

          {/* Right: 3D Floating OPD Command Console */}
          <div className="lg:col-span-6 perspective-stage">
            <div className="rounded-xl bg-surface text-text-primary p-6 md:p-7 shadow-2xl flex flex-col gap-5 card-3d-lift relative overflow-hidden">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-border">
                <div className="min-w-0">
                  <span className="font-mono text-mono-sm text-primary uppercase block">
                    OPD · Active Visit
                  </span>
                  <h3 className="font-headline text-headline-md text-text-primary truncate">
                    {activeState.patient}
                  </h3>
                </div>
                <motion.span
                  key={activeState.status}
                  initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="font-mono text-mono-sm text-brand-accent shrink-0 whitespace-nowrap"
                >
                  {activeState.status}
                </motion.span>
              </div>

              {/* Workflow Stepper Strip */}
              <div className="flex items-center justify-between gap-2 text-text-secondary pb-3 border-b border-border">
                <span className="font-label text-label-sm text-primary whitespace-nowrap">
                  1. Recall
                </span>
                <ChevronRight className="w-4 h-4 text-border shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm text-primary whitespace-nowrap">
                  2. Prescribe
                </span>
                <ChevronRight className="w-4 h-4 text-border shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm text-brand-accent whitespace-nowrap">
                  3. Save (Ctrl+Enter)
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-text-secondary mb-1">
                  PRESCRIBED REMEDIES
                </span>
                <div className="flex flex-col divide-y divide-border">
                  <AnimatePresence initial={false}>
                    {remedies.map((remedy) => (
                      <motion.div
                        key={remedy.name}
                        initial={prefersReduced ? false : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-label text-label-lg text-text-primary">
                            {remedy.name}
                          </span>
                          <span
                            className={`font-mono text-mono-sm ${
                              remedy.tone === 'primary' ? 'text-primary' : 'text-brand-accent'
                            }`}
                          >
                            {remedy.potency}
                          </span>
                        </div>
                        <span className="font-label text-label-sm text-text-secondary whitespace-nowrap">
                          {remedy.dosage}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Inline quick-reference sheet when ? is active */}
              <AnimatePresence>
                {activeState.showSheet && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-lg bg-bg-app border border-border p-4 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-text-primary">
                        Quick-reference keys
                      </span>
                      <button
                        type="button"
                        onClick={() => triggerShortcut('esc')}
                        aria-label="Close shortcut reference"
                        className="inline-flex items-center justify-center w-7 h-7 rounded-md text-text-secondary hover:text-text-primary hover:bg-surface transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-body-md">
                      {SHORTCUT_DEFINITIONS.map((s) => (
                        <div key={s.id} className="flex items-center justify-between gap-2">
                          <span className="text-text-secondary font-label text-label-sm">
                            {s.caption}
                          </span>
                          <kbd className="font-mono text-mono-sm text-primary">{s.keyLabel}</kbd>
                        </div>
                      ))}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-text-secondary font-label text-label-sm">
                          Local backup
                        </span>
                        <kbd className="font-mono text-mono-sm text-brand-accent">
                          Ctrl + Shift + B
                        </kbd>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
