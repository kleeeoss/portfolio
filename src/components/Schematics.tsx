'use client';

import React from 'react';
import { FlagshipId } from '@/lib/types';

/**
 * Monochrome 1px hairline SVG schematics matching Concept B's quiet architectural restraint.
 */
export function SystemSchematic({ id }: { id: FlagshipId }) {
  switch (id) {
    case 'lucid-ci':
      return (
        <svg
          viewBox="0 0 210 56"
          className="w-44 sm:w-48 xl:w-56 h-14 text-[#8a8a93] shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <rect x="2" y="14" width="46" height="26" rx="3" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="25" y="30" textAnchor="middle" fill="#a1a1aa" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">
            AST
          </text>
          <line x1="48" y1="27" x2="72" y2="27" stroke="#3f3f46" strokeWidth="1" />
          <polyline points="68,24 72,27 68,30" stroke="#3f3f46" strokeWidth="1" />

          <rect x="74" y="14" width="58" height="26" rx="3" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="103" y="30" textAnchor="middle" fill="#a1a1aa" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">
            gVisor
          </text>
          <line x1="132" y1="27" x2="154" y2="27" stroke="#3f3f46" strokeWidth="1" />
          <polyline points="150,24 154,27 150,30" stroke="#3f3f46" strokeWidth="1" />

          <rect x="156" y="14" width="52" height="26" rx="3" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="182" y="30" textAnchor="middle" fill="#a1a1aa" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">
            Vertex
          </text>
        </svg>
      );

    case 'ares':
      return (
        <svg
          viewBox="0 0 210 64"
          className="w-44 sm:w-48 xl:w-56 h-16 text-[#8a8a93] shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <rect x="2" y="10" width="46" height="24" rx="3" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="25" y="25" textAnchor="middle" fill="#a1a1aa" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">
            gRPC
          </text>
          <line x1="48" y1="22" x2="66" y2="22" stroke="#3f3f46" strokeWidth="1" />
          <polyline points="62,19 66,22 62,25" stroke="#3f3f46" strokeWidth="1" />

          <rect x="68" y="10" width="74" height="24" rx="3" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="105" y="25" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
            WAL / HNSW
          </text>
          <line x1="142" y1="22" x2="158" y2="22" stroke="#3f3f46" strokeWidth="1" />
          <polyline points="154,19 158,22 154,25" stroke="#3f3f46" strokeWidth="1" />

          <rect x="160" y="10" width="48" height="24" rx="3" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="184" y="25" textAnchor="middle" fill="#a1a1aa" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">
            Int8
          </text>

          {/* Subtle shard fan-out branches below */}
          <path d="M105 34 L105 44 M105 44 L94 56 M105 44 L116 56" stroke="#2e2e34" strokeWidth="1" />
          <path d="M184 34 L184 44 M184 44 L173 56 M184 44 L195 56" stroke="#2e2e34" strokeWidth="1" />
        </svg>
      );

    case 'leviathan':
      return (
        <svg
          viewBox="0 0 210 64"
          className="w-44 sm:w-48 xl:w-56 h-16 text-[#8a8a93] shrink-0"
          fill="none"
          aria-hidden="true"
        >
          {/* Root DAG node */}
          <rect x="4" y="20" width="44" height="24" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="26" y="35" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            DAG
          </text>

          {/* Fan-out branches */}
          <path d="M48 32 L74 17 M48 32 L74 47" stroke="#3f3f46" strokeWidth="1" />

          {/* Parallel execution / cache nodes */}
          <rect x="74" y="7" width="56" height="20" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="102" y="20" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            SQS / DLQ
          </text>

          <rect x="74" y="37" width="56" height="20" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="102" y="50" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            Redis
          </text>

          {/* Merge branches */}
          <path d="M130 17 L156 32 M130 47 L156 32" stroke="#3f3f46" strokeWidth="1" />
          <polyline points="152,29 156,32 152,35" stroke="#3f3f46" strokeWidth="1" />

          {/* Durable Event Log sink */}
          <rect x="158" y="20" width="48" height="24" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="182" y="35" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            PG Log
          </text>
        </svg>
      );

    case 'syncnote':
      return (
        <svg
          viewBox="0 0 210 64"
          className="w-44 sm:w-48 xl:w-56 h-16 text-[#8a8a93] shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <rect x="4" y="8" width="48" height="19" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="28" y="20.5" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            api-1
          </text>
          <rect x="4" y="37" width="48" height="19" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="28" y="49.5" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            api-2
          </text>

          <path d="M52 17 L76 31 M52 46 L76 31" stroke="#3f3f46" strokeWidth="1" />

          <rect x="76" y="19" width="54" height="24" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="103" y="34" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            Redis
          </text>

          <line x1="130" y1="31" x2="148" y2="31" stroke="#3f3f46" strokeWidth="1" />
          <polyline points="144,28 148,31 144,34" stroke="#3f3f46" strokeWidth="1" />

          <rect x="150" y="19" width="56" height="24" rx="2.5" stroke="#34343b" strokeWidth="1" fill="#0d0d0f" />
          <text x="178" y="34" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
            PG RLS
          </text>
        </svg>
      );
  }
}
