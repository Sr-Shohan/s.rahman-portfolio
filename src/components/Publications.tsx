"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { publications } from "@/data/content";

export default function Publications() {
  const { ref, isVisible } = useScrollReveal();

  const platformIcons: Record<string, { icon: React.ReactNode; color: string; bg: string; tag: string }> = {
    LinkedIn: {
      tag: "Social",
      color: "text-[#0077b5]",
      bg: "from-[#0077b5]/15 to-transparent",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    Medium: {
      tag: "Blog",
      color: "text-gray-900",
      bg: "from-gray-900/10 to-transparent",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
        </svg>
      ),
    },
    "Substack: QA Avenue": {
      tag: "Newsletter",
      color: "text-[#ff6719]",
      bg: "from-[#ff6719]/15 to-transparent",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
        </svg>
      ),
    },
  };

  return (
    <section id="publications" className="py-20 bg-gray-50/30 relative">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-12">
          <span className="section-label justify-center">Insights</span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 tracking-tight">
            Publications & Thoughts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {publications.links.map((link, index) => {
            const config = platformIcons[link.title] || { tag: "Article", color: "text-accent", bg: "from-accent/10 to-transparent", icon: null };
            
            return (
              <a
                key={index}
                id={`pub-${index}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative glass-card p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
              >
                {/* Subtle aura */}
                <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${config.bg} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div>
                   <div className="flex items-center gap-3 mb-5">
                     <div className={`w-10 h-10 rounded-lg bg-white shadow-sm border border-gray-100 flex items-center justify-center ${config.color}`}>
                       {config.icon}
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">
                          {config.tag}
                        </span>
                        <h3 className="text-base font-bold text-gray-900 group-hover:text-accent transition-colors duration-300">
                          {link.title.split(":")[0]}
                        </h3>
                     </div>
                   </div>

                   <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                     {link.description}
                   </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-accent font-semibold text-xs">
                   <span className="group-hover:mr-1 transition-all">Explore</span>
                   <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                   </svg>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
