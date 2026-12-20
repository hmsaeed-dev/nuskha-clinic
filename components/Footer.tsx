'use client';

import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';

interface FooterProps {
  onDownloadClick: () => void;
}

export function Footer({ onDownloadClick }: FooterProps) {
  return (
    <footer className="bg-ink-surface text-text-on-dark pt-16 md:pt-20 pb-0 overflow-hidden border-t-4 border-brand-accent">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Top Architectural Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-primary/50">
          {/* Left: Editorial Statement & Primary Conversion */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <Image
              src="/images/nuskha-logo-inverted.svg"
              alt="Nuskha logomark"
              width={40}
              height={40}
              referrerPolicy="no-referrer"
              className="w-10 h-10 object-contain mb-5"
            />
            <h2 className="font-headline text-headline-lg text-text-on-dark mb-3 text-balance">
              Built for the clinic desk.
            </h2>
            <p className="font-body text-body-md text-text-on-dark-muted max-w-md mb-7 text-pretty">
              Offline-first homoeopathic OPD, longitudinal patient archive, and local SQL
              backups—zero cloud dependency.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onDownloadClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-brand-accent text-on-brand-accent hover:bg-brand-accent-hover font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-on-dark whitespace-nowrap cursor-pointer"
              >
                <Download className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Download for Windows</span>
              </button>
              <a
                href="#roadmap"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-surface-tint-terracotta hover:text-text-on-dark transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span>For Partners &amp; Investors</span>
                <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: 3-Column Navigation Index */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pt-2">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
                Workspace
              </span>
              <nav aria-label="Workspace links" className="flex flex-col gap-2.5">
                <a
                  href="#product"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  OPD Workspace
                </a>
                <a
                  href="#product"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Patient Archive
                </a>
                <a
                  href="#product"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Practice Analytics
                </a>
                <a
                  href="#features"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Keyboard Shortcuts
                </a>
              </nav>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
                Platform
              </span>
              <nav aria-label="Platform links" className="flex flex-col gap-2.5">
                <a
                  href="#architecture"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Local SQL DB
                </a>
                <a
                  href="#architecture"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Offline Backups
                </a>
                <a
                  href="#roadmap"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Product Roadmap
                </a>
                <a
                  href="#download"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Windows Installer
                </a>
              </nav>
            </div>

            <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
              <span className="font-mono text-mono-sm text-surface-tint-terracotta uppercase tracking-wide">
                Clinic
              </span>
              <nav aria-label="Clinic links" className="flex flex-col gap-2.5">
                <a
                  href="#download"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Setup &amp; FAQ
                </a>
                <a
                  href="#features"
                  className="font-label text-label-sm text-text-on-dark-muted hover:text-text-on-dark transition-colors duration-state-change ease-state-change"
                >
                  Shortcut Reference
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Middle Strip */}
        <div className="py-5 flex flex-wrap items-center justify-between gap-4 border-b border-primary/40">
          <p className="font-label text-label-sm text-text-on-dark-muted">
            Nuskha Homoeopathic Clinic · Built for independent practice.
          </p>
        </div>

        {/* Bottom Monumental Brand Signature */}
        <div
          className="pt-6 md:pt-8 select-none pointer-events-none flex justify-center leading-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display font-bold tracking-[-0.04em] text-[#0a3b34] leading-[0.82] -mb-[0.04em]"
            style={{ fontSize: 'clamp(4.5rem, 18vw, 14rem)' }}
          >
            nuskha<span className="text-brand-accent">.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
