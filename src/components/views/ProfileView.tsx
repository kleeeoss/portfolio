'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS, PERSONAL_INFO, SKILL_GROUPS } from '@/lib/portfolioData';

/**
 * Typographic ledger layout — intentionally distinct from card grids.
 * Wraps Technical Skills, Certifications, and Education cleanly under one tab.
 */
export function ProfileView() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="pb-5 border-b border-[#222226] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63] mb-2">
            04 / PROFILE
          </div>
          <h2 className="text-2xl font-medium tracking-tight text-[#ededef]">
            Skills, Certifications &amp; Education
          </h2>
        </div>
        <a
          href={PERSONAL_INFO.resumePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono text-[#ededef] hover:text-[#b8b8c0] transition-colors"
        >
          <span>Full Resume PDF</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Technical Skills Ledger */}
      <section aria-labelledby="skills-heading" className="space-y-4">
        <h3
          id="skills-heading"
          className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]"
        >
          Technical Stack
        </h3>
        <div className="border-t border-[#222226] divide-y divide-[#222226]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="py-4 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-2 sm:gap-6 items-baseline"
            >
              <div className="text-xs font-mono text-[#8a8a93]">{group.category}</div>
              <div className="text-sm text-[#ededef] leading-relaxed">
                {group.items.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Ledger */}
      <section aria-labelledby="certs-heading" className="space-y-4">
        <h3
          id="certs-heading"
          className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]"
        >
          Certifications
        </h3>
        <div className="border-t border-[#222226] divide-y divide-[#222226]">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="text-sm font-medium text-[#ededef]">
                  {cert.title}{' '}
                  <span className="text-[#5a5a63] font-normal">— {cert.issuer}</span>
                </div>
                <div className="text-xs text-[#8a8a93]">{cert.focus}</div>
              </div>
              <div className="text-xs font-mono text-[#5a5a63] tabular-nums shrink-0">
                {cert.date}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education Ledger */}
      <section aria-labelledby="edu-heading" className="space-y-4">
        <h3
          id="edu-heading"
          className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63]"
        >
          Education
        </h3>
        <div className="border-t border-b border-[#222226] py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div className="space-y-1">
            <div className="text-sm font-medium text-[#ededef]">
              {PERSONAL_INFO.education.institution}
            </div>
            <div className="text-xs text-[#8a8a93]">
              {PERSONAL_INFO.education.degree} · {PERSONAL_INFO.education.location}
            </div>
          </div>
          <div className="text-xs font-mono text-[#5a5a63] tabular-nums shrink-0">
            {PERSONAL_INFO.education.period}
          </div>
        </div>
      </section>
    </div>
  );
}
