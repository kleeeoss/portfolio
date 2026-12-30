'use client';

import React from 'react';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { FLAGSHIP_SYSTEMS } from '@/lib/portfolioData';
import { FlagshipId } from '@/lib/types';
import { SystemSchematic } from '@/components/Schematics';

interface SystemDossierViewProps {
  systemId: FlagshipId;
  onOpenArchitecture: (id: FlagshipId) => void;
}

export function SystemDossierView({
  systemId,
  onOpenArchitecture,
}: SystemDossierViewProps) {
  const system = FLAGSHIP_SYSTEMS.find((s) => s.id === systemId) ?? FLAGSHIP_SYSTEMS[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-[#222226] flex flex-col sm:flex-row sm:items-start justify-between gap-5">
        <div className="space-y-2 max-w-xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]">
            01 / SYSTEMS · {system.index}
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededef]">
            {system.name}
          </h2>
          <p className="text-sm text-[#8a8a93]">{system.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenArchitecture(system.id)}
            className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono border border-[#ededef] bg-[#ededef] text-[#0a0a0b] hover:bg-[#d8d8dc] transition-colors cursor-pointer"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Inspect Pipeline</span>
          </button>
          <a
            href={system.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono border border-[#222226] bg-[#111113] text-[#ededef] hover:border-[#34343b] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Overview & Schematic */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center border border-[#222226] bg-[#111113] p-5 sm:p-6">
        <p className="text-sm text-[#b8b8c0] leading-relaxed">
          {system.architectureSummary}
        </p>
        <div className="flex justify-start md:justify-end">
          <SystemSchematic id={system.id} />
        </div>
      </div>

      {/* Key Architectural Decisions */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]">
          Architectural Decisions
        </h3>
        <ul className="border border-[#222226] bg-[#0d0d0f] divide-y divide-[#1a1a1e]">
          {system.designDecisions.map((point, idx) => (
            <li
              key={idx}
              className="p-4 text-sm text-[#b8b8c0] leading-relaxed flex items-baseline gap-3.5"
            >
              <span className="text-[11px] font-mono text-[#5a5a63] tabular-nums shrink-0">
                0{idx + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Empirical Verification Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]">
            Verified Empirical Benchmarks
          </h3>
          <span className="text-[11px] font-mono text-[#5a5a63]">
            {system.deploymentScope}
          </span>
        </div>

        <div className="border border-[#222226] bg-[#111113] divide-y divide-[#222226]">
          {system.benchmarks.map((row) => (
            <div
              key={row.metric}
              className="p-4 grid grid-cols-1 sm:grid-cols-[180px_140px_1fr] gap-2 sm:gap-4 items-baseline"
            >
              <div className="text-xs font-medium text-[#ededef]">{row.metric}</div>
              <div className="text-xs font-mono text-[#ededef] tabular-nums">{row.value}</div>
              <div className="text-xs text-[#8a8a93] leading-relaxed">{row.methodology}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]">
          Technology Stack
        </h3>
        <div className="flex flex-wrap gap-2">
          {system.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono border border-[#222226] bg-[#0d0d0f] text-[#b8b8c0]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
