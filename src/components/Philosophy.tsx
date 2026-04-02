"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { philosophy } from "@/data/content";

export default function Philosophy() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="philosophy" className="py-24 bg-gray-50/50 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-accent/[0.03] blur-[80px]" />

      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label justify-center">Philosophy</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Teaching & Leadership
          </h2>
          <p className="mt-4 text-gray-500 leading-relaxed">
            My approach to education is grounded in practical experience and a genuine commitment to student success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {philosophy.items.map((item, index) => (
            <div
              key={index}
              className="gradient-border group"
            >
              <div className="p-7 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/10 to-cyan-500/10 flex items-center justify-center flex-shrink-0 group-hover:from-accent/20 group-hover:to-cyan-500/20 transition-all duration-300">
                    <span className="text-xl">{item.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
