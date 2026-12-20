'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Download, HardDrive, Monitor, ShieldCheck, X } from 'lucide-react';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

type PackageOption = 'installer' | 'portable';

const PACKAGES: Record<
  PackageOption,
  {
    title: string;
    fileName: string;
    size: string;
    description: string;
    checklistName: string;
  }
> = {
  installer: {
    title: 'Windows Installer (.exe)',
    fileName: 'Nuskha-Setup-win-x64.exe',
    size: '68 MB',
    description: 'Guided setup for Windows 10 or 11. Configures local SQL Server (NuskhaDB) automatically.',
    checklistName: 'Nuskha-Setup-Checklist.txt',
  },
  portable: {
    title: 'Portable Package (.exe)',
    fileName: 'Nuskha-Portable-win-x64.exe',
    size: '54 MB',
    description: 'No admin installation required. Connects to an existing local SQL Server instance on your PC.',
    checklistName: 'Nuskha-Portable-Checklist.txt',
  },
};

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  const [selected, setSelected] = useState<PackageOption>('installer');
  const [downloaded, setDownloaded] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleClose = () => {
    setDownloaded(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDownloaded(false);
        onClose();
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  const handleDownload = () => {
    const pkg = PACKAGES[selected];
    const content = [
      'Nuskha — Homoeopathic Clinic Desktop Setup Guide',
      '================================================',
      '',
      `Selected package: ${pkg.title} (${pkg.fileName}, ${pkg.size})`,
      'Requirements: Windows 10 or 11 (64-bit), 4 GB RAM, 250 MB free disk space',
      'Database: Local SQL Server (NuskhaDB) — 100% offline',
      '',
      'Quick Keyboard Reference:',
      '- Ctrl + Enter     : Save visit & jump to next patient',
      '- Alt + R          : Repeat previous prescription',
      '- Alt + A          : Add a new remedy row',
      '- Ctrl + Shift + B : Export local .bak database snapshot',
      '- Esc              : Dismiss open dialog',
      '- ?                : Open shortcut sheet',
      '',
      'Note: This showroom downloads the setup checklist text file.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = pkg.checklistName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  const activePkg = PACKAGES[selected];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="absolute inset-0 bg-ink-surface/70 backdrop-blur-[2px]"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="relative w-full max-w-lg rounded-2xl bg-surface text-text-primary shadow-2xl border border-border overflow-hidden"
          >
            <div className="p-6 pb-4 border-b border-border flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-mono-sm text-brand-accent block mb-1">
                  WINDOWS DESKTOP
                </span>
                <h2
                  id="download-modal-title"
                  className="font-headline text-headline-md text-text-primary"
                >
                  Download Nuskha for Windows
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close download dialog"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-app transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              {/* Segmented Package Selector */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                role="radiogroup"
                aria-label="Package format"
              >
                {(['installer', 'portable'] as PackageOption[]).map((opt) => {
                  const pkg = PACKAGES[opt];
                  const isActive = selected === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => {
                        setSelected(opt);
                        setDownloaded(false);
                      }}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus ${
                        isActive
                          ? 'border-primary bg-surface-tint-teal/45'
                          : 'border-border bg-bg-app/50 hover:border-text-muted'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-title text-label-lg text-text-primary">
                          {opt === 'installer' ? 'Installer' : 'Portable'}
                        </span>
                        <span className="font-mono text-mono-sm text-primary tabular-nums">
                          {pkg.size}
                        </span>
                      </div>
                      <span className="font-mono text-label-sm text-text-secondary block">
                        .exe · Win 10/11
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-bg-app p-4 flex flex-col gap-3">
                <p className="font-body text-body-md text-text-secondary">
                  {activePkg.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-border text-label-sm text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Monitor className="w-4 h-4 text-primary" aria-hidden="true" />
                    Windows 10 / 11
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <HardDrive className="w-4 h-4 text-brand-accent" aria-hidden="true" />
                    250 MB free disk
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-status-improved" aria-hidden="true" />
                    100% local SQL
                  </span>
                </div>
              </div>

              {downloaded && (
                <div className="flex items-start gap-2.5 rounded-lg bg-status-improved-bg text-on-status-improved-bg px-4 py-3 text-body-md">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Saved <strong>{activePkg.checklistName}</strong> with setup specs and keyboard
                    shortcuts.
                  </span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleClose}
                  className="h-11 px-5 rounded-full font-label text-label-lg text-text-secondary hover:bg-bg-app transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
                >
                  <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>{downloaded ? 'Download again' : 'Download setup checklist'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
