'use client';

import { useCallback, useState } from 'react';
import type { ArchLayerId } from '@/lib/showroom-data';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { ProblemMatrix } from './ProblemMatrix';
import { ProductShowroom } from './ProductShowroom';
import { KeyboardDeck } from './KeyboardDeck';
import { ArchitectureSection } from './ArchitectureSection';
import { RoadmapSection } from './RoadmapSection';
import { DownloadFaqSection } from './DownloadFaqSection';
import { Footer } from './Footer';
import { DownloadModal } from './DownloadModal';
import { LightboxModal } from './LightboxModal';

export function NuskhaShowroomClient() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);
  const [archState, setArchState] = useState<ArchLayerId | 'backupDone'>('backup');

  const handleOpenDownload = useCallback(() => setDownloadOpen(true), []);
  const handleCloseDownload = useCallback(() => setDownloadOpen(false), []);

  const handlePreviewImage = useCallback((src: string, alt: string, title: string) => {
    setPreviewImage({ src, alt, title });
  }, []);

  const handleRunBackup = useCallback(() => {
    setArchState('backupDone');
    const el = document.getElementById('architecture');
    if (el && window.scrollY < el.offsetTop - window.innerHeight) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onDownloadClick={handleOpenDownload} />

      <main className="flex-1">
        <HeroSection
          onDownloadClick={handleOpenDownload}
          onPreviewImage={handlePreviewImage}
        />
        <ProblemMatrix />
        <ProductShowroom onPreviewImage={handlePreviewImage} />
        <KeyboardDeck
          onBackupShortcut={handleRunBackup}
          modalOpen={downloadOpen || previewImage !== null}
        />
        <ArchitectureSection
          activeState={archState}
          onSelectLayer={(layer) => setArchState(layer)}
          onRunBackup={handleRunBackup}
        />
        <RoadmapSection />
        <DownloadFaqSection onDownloadClick={handleOpenDownload} />
      </main>

      <Footer onDownloadClick={handleOpenDownload} />

      <DownloadModal open={downloadOpen} onClose={handleCloseDownload} />
      <LightboxModal image={previewImage} onClose={() => setPreviewImage(null)} />
    </div>
  );
}
