"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { experience } from "@/data/content";

export default function Experience() {
  const { ref, isVisible } = useScrollReveal();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-0 w-[400px] h-[400px] rounded-full bg-accent/[0.04] blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] rounded-full bg-cyan-500/[0.03] blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 lg:px-8 relative z-10 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <span className="section-label">Career</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-dark-heading tracking-tight">
              Professional Experience
            </h2>
          </div>
          <p className="text-dark-text text-sm max-w-sm leading-relaxed">
            A track record of quality leadership across AdTech, E-commerce, Healthcare, and HR-tech industries.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-accent/30 via-accent/10 to-transparent hidden md:block" />

          <div className="space-y-4">
            {experience.positions.map((pos, index) => {
              const isExpanded = expandedIndex === index;
              return (
                <div
                  key={index}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[17px] top-8 hidden md:flex">
                    <div className={`w-[13px] h-[13px] rounded-full border-2 transition-all duration-300 ${
                      isExpanded 
                        ? "border-accent bg-accent shadow-[0_0_8px_rgba(13,148,136,0.4)]" 
                        : "border-accent/30 bg-dark-bg group-hover:border-accent/60"
                    }`} />
                  </div>

                  {/* Card */}
                  <div
                    className={`md:ml-14 dark-glass cursor-pointer overflow-hidden transition-all duration-400 ${
                      isExpanded ? "border-accent/20" : ""
                    }`}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    {/* Header */}
                    <div className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <h3 className="text-lg font-bold text-dark-heading">
                            {pos.role}
                          </h3>
                          {index === 0 && (
                            <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-accent/15 text-accent border border-accent/20">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <a
                            href={`https://${pos.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-accent hover:text-accent-light transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {pos.company}
                          </a>
                          <span className="text-dark-border">•</span>
                          <span className="text-dark-text">{pos.location}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 italic">
                          {pos.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="text-xs font-medium text-dark-text bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/[0.06] whitespace-nowrap">
                          {pos.period}
                        </span>
                        <svg
                          className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Expandable highlights */}
                    <div
                      className={`transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      } overflow-hidden`}
                    >
                      <div className="px-6 pb-6 pt-0">
                        <div className="border-t border-white/[0.06] pt-5">
                          <ul className="space-y-3">
                            {pos.highlights.map((h, hi) => (
                              <li key={hi} className="flex gap-3 text-sm text-dark-text leading-relaxed">
                                <svg className="w-4 h-4 text-accent/60 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                                </svg>
                                <span className="group-hover:text-gray-300 transition-colors">
                                  {h}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
