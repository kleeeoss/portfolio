'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SIDE_PROJECTS } from '@/lib/portfolioData';

export function SideProjectsView() {
  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#222226] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63] mb-2">
            03 / SIDE PROJECTS
          </div>
          <h2 className="text-2xl font-medium tracking-tight text-[#ededef]">
            Additional Systems &amp; Tooling
          </h2>
          <p className="text-sm text-[#8a8a93] mt-1">
            Independent quantitative engines, scraping pipelines, security testbeds, and desktop utilities on GitHub.
          </p>
        </div>
        <span className="text-xs font-mono text-[#5a5a63] tabular-nums">
          {SIDE_PROJECTS.length} repositories
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
        {SIDE_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="border border-[#222226] bg-[#111113] hover:border-[#34343b] rounded-[6px] p-5 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-medium tracking-tight text-[#ededef]">
                    {project.name}
                  </h3>
                  <div className="text-[11px] font-mono text-[#5a5a63] mt-0.5">
                    {project.category}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs font-mono shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#52a86c] hover:text-[#78c991] transition-colors"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[#8a8a93] hover:text-[#ededef] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-[#8a8a93] leading-relaxed">
                {project.description}
              </p>

              {project.highlight && (
                <div className="text-[11px] font-mono text-[#b8b8c0] pt-1">
                  {project.highlight}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#1e1e22] flex flex-wrap gap-1.5">
              {project.techStack.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono text-[#8a8a93] px-2 py-0.5 border border-[#222226] bg-[#0d0d0f]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
