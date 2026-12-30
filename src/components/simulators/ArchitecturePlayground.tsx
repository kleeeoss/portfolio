'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FLAGSHIP_SYSTEMS } from '@/lib/portfolioData';
import { FlagshipId } from '@/lib/types';
import { LucidSimulator } from './LucidSimulator';
import { AresSimulator } from './AresSimulator';
import { LeviathanSimulator } from './LeviathanSimulator';
import { SyncNoteSimulator } from './SyncNoteSimulator';

interface ArchitecturePlaygroundProps {
  systemId: FlagshipId;
  onSelectSystemDossier: (id: FlagshipId) => void;
}

export function ArchitecturePlayground({
  systemId,
  onSelectSystemDossier,
}: ArchitecturePlaygroundProps) {
  const system = FLAGSHIP_SYSTEMS.find((s) => s.id === systemId) ?? FLAGSHIP_SYSTEMS[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#222226]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#5a5a63] mb-2">
            02 / ARCHITECTURE · {system.name.toUpperCase()}
          </div>
          <h2 className="text-2xl font-medium tracking-tight text-[#ededef]">
            {system.name} — Inside the Pipeline
          </h2>
          <p className="text-sm text-[#8a8a93] mt-1">{system.subtitle}</p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono shrink-0">
          <button
            type="button"
            onClick={() => onSelectSystemDossier(system.id)}
            className="text-[#8a8a93] hover:text-[#ededef] transition-colors cursor-pointer"
          >
            View Dossier
          </button>
          <span className="text-[#222226]">|</span>
          <a
            href={system.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#ededef] hover:text-[#b8b8c0] transition-colors"
          >
            <span>Source</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Interactive Simulator Box */}
      <div className="border border-[#222226] bg-[#111113] p-4 sm:p-6">
        {systemId === 'lucid-ci' && <LucidSimulator />}
        {systemId === 'ares' && <AresSimulator />}
        {systemId === 'leviathan' && <LeviathanSimulator />}
        {systemId === 'syncnote' && <SyncNoteSimulator />}
      </div>

      {/* Honest Simulation Disclosure */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#5a5a63]">
        <span>
          Interactive Architecture Simulation · Modeled on verified local Docker / Kubernetes benchmarks
        </span>
        <span className="tabular-nums">{system.deploymentScope}</span>
      </div>
    </div>
  );
}
