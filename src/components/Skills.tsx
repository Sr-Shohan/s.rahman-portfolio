"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { skills } from "@/data/content";

export default function Skills() {
  const { ref, isVisible } = useScrollReveal();

  const categoryIcons = ["⚡", "🛠", "📐", "🌟"];

  return (
    <section id="skills" className="py-24 bg-white relative">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <span className="section-label">Expertise</span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          Skills & Technologies
        </h2>
        <p className="mt-4 text-gray-500 max-w-2xl leading-relaxed">
          A comprehensive toolkit built through years of hands-on experience in quality assurance and software engineering.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.categories.map((category, index) => (
            <div key={index} className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent-subtle flex items-center justify-center">
                  <span className="text-sm">{categoryIcons[index]}</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 tracking-wide">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item, itemIndex) => (
                  <span key={itemIndex} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
