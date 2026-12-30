'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronDown, X } from 'lucide-react';
import { FLAGSHIP_SYSTEMS, PERSONAL_INFO } from '@/lib/portfolioData';
import { FlagshipId, TopSection } from '@/lib/types';
import { OverviewView } from '@/components/views/OverviewView';
import { SystemDossierView } from '@/components/views/SystemDossierView';
import { SideProjectsView } from '@/components/views/SideProjectsView';
import { ProfileView } from '@/components/views/ProfileView';
import { ContactView } from '@/components/views/ContactView';
import { ArchitecturePlayground } from '@/components/simulators/ArchitecturePlayground';

const TOP_NAV_ITEMS: { id: Exclude<TopSection, 'overview'>; index: string; label: string; expandable?: boolean }[] = [
  { id: 'systems', index: '01', label: 'Systems', expandable: true },
  { id: 'architecture', index: '02', label: 'Architecture', expandable: true },
  { id: 'side-projects', index: '03', label: 'Side Projects' },
  { id: 'profile', index: '04', label: 'Profile' },
  { id: 'contact', index: '05', label: 'Contact' },
];

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 36,
  mass: 0.8,
};

export function PortfolioShell() {
  const [section, setSection] = useState<TopSection>('overview');
  const [selectedSystem, setSelectedSystem] = useState<FlagshipId>('lucid-ci');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDrillDown = section === 'systems' || section === 'architecture';

  // Esc returns from drill-down rail to main 5-item index
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
        } else if (isDrillDown) {
          setSection('overview');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrillDown, mobileMenuOpen]);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTopSection = (next: TopSection) => {
    setSection(next);
    if (next !== 'systems' && next !== 'architecture') {
      setMobileMenuOpen(false);
    }
    scrollToTop();
  };

  const handleSelectFlagship = (targetSection: 'systems' | 'architecture', id: FlagshipId) => {
    setSection(targetSection);
    setSelectedSystem(id);
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const activeMobileLabel = () => {
    if (section === 'overview') return '01 Systems';
    if (section === 'systems') {
      const s = FLAGSHIP_SYSTEMS.find((f) => f.id === selectedSystem);
      return `01 ${s?.name ?? 'Systems'}`;
    }
    if (section === 'architecture') {
      const s = FLAGSHIP_SYSTEMS.find((f) => f.id === selectedSystem);
      return `02 ${s?.name ?? 'Architecture'}`;
    }
    if (section === 'side-projects') return '03 Side Projects';
    if (section === 'profile') return '04 Profile';
    return '05 Contact';
  };

  const renderNavigationRail = (isMobile: boolean) => {
    const activeParent = TOP_NAV_ITEMS.find((item) => item.id === section);

    return (
      <nav aria-label="Primary portfolio navigation" className="min-h-[210px]">
        <AnimatePresence mode="wait" initial={false}>
          {isDrillDown && activeParent ? (
            <motion.div
              key={`drill-${activeParent.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {/* Back to Index trigger */}
              <button
                type="button"
                onClick={() => {
                  setSection('overview');
                  if (!isMobile) scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#5a5a63] hover:text-[#ededef] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Index</span>
                <span className="text-[#34343b] ml-1 hidden lg:inline">[Esc]</span>
              </button>

              {/* Slid-up Active Category Header */}
              <motion.div
                layoutId={isMobile ? undefined : `nav-heading-${activeParent.id}`}
                transition={SPRING_TRANSITION}
                className="flex items-center gap-3 pb-2.5 border-b border-[#222226]"
              >
                <span className="text-xs font-mono text-[#5a5a63] tabular-nums">
                  {activeParent.index}
                </span>
                <span className="text-sm font-medium text-[#ededef]">
                  {activeParent.label}
                </span>
              </motion.div>

              {/* 4 Flagship Sub-Items */}
              <div className="space-y-1 pl-1">
                {FLAGSHIP_SYSTEMS.map((sys, idx) => {
                  const active = selectedSystem === sys.id;
                  return (
                    <motion.button
                      key={sys.id}
                      type="button"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: idx * 0.035,
                        duration: 0.18,
                        ease: 'easeOut',
                      }}
                      onClick={() =>
                        handleSelectFlagship(
                          section as 'systems' | 'architecture',
                          sys.id
                        )
                      }
                      className={`touch-target lg:min-h-0 w-full flex items-center justify-between py-2 px-2.5 text-left text-sm transition-colors cursor-pointer border-l ${
                        active
                          ? 'border-[#ededef] text-[#ededef] bg-[#141417]'
                          : 'border-[#222226] text-[#8a8a93] hover:text-[#ededef] hover:border-[#34343b]'
                      }`}
                    >
                      <span>{sys.name}</span>
                      <span className="text-[10px] font-mono text-[#5a5a63] tabular-nums">
                        {sys.index}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.ul
              key="top-level-index"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1"
            >
              {TOP_NAV_ITEMS.map((item) => {
                const isActive =
                  section === item.id ||
                  (section === 'overview' && item.id === 'systems');

                return (
                  <li key={item.id}>
                    <motion.button
                      layoutId={isMobile ? undefined : `nav-heading-${item.id}`}
                      transition={SPRING_TRANSITION}
                      type="button"
                      onClick={() => handleSelectTopSection(item.id)}
                      className={`touch-target lg:min-h-0 w-full flex items-center justify-between py-2 text-left transition-colors cursor-pointer group ${
                        isActive
                          ? 'text-[#ededef]'
                          : 'text-[#8a8a93] hover:text-[#ededef]'
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`text-xs font-mono tabular-nums transition-colors ${
                            isActive
                              ? 'text-[#8a8a93]'
                              : 'text-[#5a5a63] group-hover:text-[#8a8a93]'
                          }`}
                        >
                          {item.index}
                        </span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </span>
                      {item.expandable && (
                        <span className="text-[11px] font-mono text-[#5a5a63] group-hover:text-[#8a8a93]">
                          +
                        </span>
                      )}
                    </motion.button>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#ededef]">
      {/* Mobile Sticky Header (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 h-14 px-4 bg-[#0a0a0b]/95 backdrop-blur-sm border-b border-[#222226] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setSection('overview');
            setMobileMenuOpen(false);
            scrollToTop();
          }}
          className="text-sm font-medium tracking-tight text-[#ededef] cursor-pointer"
        >
          {PERSONAL_INFO.name}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono border border-[#222226] bg-[#111113] text-[#ededef] cursor-pointer"
          >
            <span>{activeMobileLabel()}</span>
            {mobileMenuOpen ? (
              <X className="w-3.5 h-3.5 text-[#8a8a93]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#8a8a93]" />
            )}
          </button>

          <a
            href={PERSONAL_INFO.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1.5 text-xs font-mono border border-[#222226] text-[#8a8a93] hover:text-[#ededef]"
          >
            Resume
          </a>
        </div>
      </header>

      {/* Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden sticky top-14 z-30 border-b border-[#222226] bg-[#0d0d0f] overflow-hidden"
          >
            <div className="p-5 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#8a8a93]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#52a86c]" />
                <span>{PERSONAL_INFO.status}</span>
              </div>

              {renderNavigationRail(true)}

              <div className="pt-4 border-t border-[#222226] flex flex-wrap items-center gap-5 text-xs text-[#8a8a93]">
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ededef]"
                >
                  Resume PDF
                </a>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ededef]"
                >
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ededef]"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="hover:text-[#ededef]"
                >
                  Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Full-Viewport 2-Column Concept B Layout */}
      <div className="w-full lg:grid lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr] 2xl:grid-cols-[400px_1fr] min-h-screen">
        {/* Sticky Left Identity & Navigation Rail (Desktop >= lg) */}
        <aside className="hidden lg:flex flex-col justify-between sticky top-0 h-screen px-8 xl:px-11 2xl:px-14 py-10 xl:py-12 border-r border-[#222226]">
          {/* Top Status + Bio */}
          <div className="space-y-10">
            <div className="flex items-center gap-2.5 text-xs text-[#8a8a93]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#52a86c]" />
              <span>{PERSONAL_INFO.status}</span>
            </div>

            <div className="space-y-5">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setSection('overview');
                    scrollToTop();
                  }}
                  className="text-left group cursor-pointer"
                >
                  <h1 className="text-[32px] font-semibold tracking-tight text-[#ededef] leading-tight">
                    {PERSONAL_INFO.name}
                  </h1>
                </button>
                <p className="text-sm text-[#8a8a93] mt-1.5">{PERSONAL_INFO.role}</p>
              </div>

              <p className="text-[13px] text-[#8a8a93] leading-relaxed">
                {PERSONAL_INFO.philosophy}
              </p>
            </div>

            {/* Interactive Slide-Up 5-Item Nav */}
            <div className="pt-2">{renderNavigationRail(false)}</div>
          </div>

          {/* Pinned Bottom Footer Links (Exact Concept B Image) */}
          <div className="pt-6 flex items-center gap-5 text-xs text-[#8a8a93]">
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ededef] transition-colors"
            >
              Resume PDF
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ededef] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ededef] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hover:text-[#ededef] transition-colors"
            >
              Email
            </a>
          </div>
        </aside>

        {/* Right Scrollable Main Canvas */}
        <main className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-8 sm:py-10 lg:py-12">
          <div className="max-w-[1160px] mx-auto w-full">
          {/* Mobile intro block on default overview */}
          {section === 'overview' && (
            <div className="lg:hidden mb-8 pb-6 border-b border-[#222226] space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#8a8a93]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#52a86c]" />
                <span>{PERSONAL_INFO.status}</span>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-[#ededef]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-xs font-mono text-[#8a8a93]">{PERSONAL_INFO.role}</p>
              <p className="text-sm text-[#8a8a93] leading-relaxed">
                {PERSONAL_INFO.philosophy}
              </p>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${section}-${isDrillDown ? selectedSystem : 'root'}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {section === 'overview' && (
                <OverviewView
                  onOpenSystem={(id) => handleSelectFlagship('systems', id)}
                  onOpenArchitecture={(id) => handleSelectFlagship('architecture', id)}
                />
              )}

              {section === 'systems' && (
                <SystemDossierView
                  systemId={selectedSystem}
                  onOpenArchitecture={(id) => handleSelectFlagship('architecture', id)}
                />
              )}

              {section === 'architecture' && (
                <ArchitecturePlayground
                  systemId={selectedSystem}
                  onSelectSystemDossier={(id) => handleSelectFlagship('systems', id)}
                />
              )}

              {section === 'side-projects' && <SideProjectsView />}

              {section === 'profile' && <ProfileView />}

              {section === 'contact' && <ContactView />}
            </motion.div>
          </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
