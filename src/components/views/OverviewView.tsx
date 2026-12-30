'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FLAGSHIP_SYSTEMS } from '@/lib/portfolioData';
import { FlagshipId } from '@/lib/types';
import { SystemSchematic } from '@/components/Schematics';

interface OverviewViewProps {
  onOpenSystem: (id: FlagshipId) => void;
  onOpenArchitecture: (id: FlagshipId) => void;
}

export function OverviewView({ onOpenSystem, onOpenArchitecture }: OverviewViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]">
          01 / SELECTED SYSTEMS
        </div>
        <div className="text-[11px] font-mono text-[#5a5a63] hidden sm:block">
          Select a system to inspect dossier or pipeline
        </div>
      </div>

      <div className="space-y-3.5">
        {FLAGSHIP_SYSTEMS.map((sys) => (
          <article
            key={sys.id}
            className="group border border-[#222226] bg-[#111113] hover:bg-[#141417] hover:border-[#34343b] rounded-[6px] transition-colors"
          >
            {/* Upper Row: Clickable Dossier Trigger + Monochrome Schematic */}
            <button
              type="button"
              onClick={() => onOpenSystem(sys.id)}
              className="w-full text-left p-5 xl:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 cursor-pointer"
            >
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-medium tracking-tight text-[#ededef] group-hover:text-white transition-colors">
                    {sys.name}
                  </h2>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5a5a63] group-hover:text-[#ededef] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-sm text-[#8a8a93] leading-relaxed">
                  {sys.shortSummary}
                </p>
              </div>

              <div className="hidden xs:flex sm:flex items-center justify-start sm:justify-end opacity-85 group-hover:opacity-100 transition-opacity">
                <SystemSchematic id={sys.id} />
              </div>
            </button>

            {/* Bottom Hairline Tabular Metrics Strip */}
            <div className="px-5 py-2.5 border-t border-[#222226] flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] font-mono text-[#8a8a93] tabular-nums">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {sys.stripMetrics.map((metric, idx) => (
                  <React.Fragment key={metric}>
                    <span>{metric}</span>
                    {idx < sys.stripMetrics.length - 1 && (
                      <span className="text-[#2e2e34]" aria-hidden="true">
                        |
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenArchitecture(sys.id)}
                className="text-[11px] font-mono text-[#5a5a63] hover:text-[#ededef] transition-colors cursor-pointer"
              >
                Pipeline →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
