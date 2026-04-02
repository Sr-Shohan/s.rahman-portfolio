"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { about } from "@/data/content";

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/[0.02] blur-[100px] pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left heading */}
          <div className="lg:col-span-4">
            <span className="section-label">About</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Passionate about quality,{" "}
              <span className="gradient-text">driven by purpose.</span>
            </h2>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/10 to-cyan-500/10 border border-accent/10 flex items-center justify-center">
                <span className="text-xl font-bold gradient-text">5+</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Years of Experience</p>
                <p className="text-xs text-gray-500">Across global teams</p>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="lg:col-span-8 space-y-6">
            {about.paragraphs.map((paragraph, index) => (
              <div
                key={index}
                className="flex gap-5"
              >
                <div className="flex-shrink-0 mt-1.5">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center">
                    <span className="text-xs font-bold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 leading-[1.8] text-[15px]">
                  {paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
