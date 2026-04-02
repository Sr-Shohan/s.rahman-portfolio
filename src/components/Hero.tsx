"use client";

import { useEffect, useRef } from "react";
import { profile, stats } from "@/data/content";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 12000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(13, 148, 136, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(13, 148, 136, ${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      animationId = requestAnimationFrame(drawParticles);
    };

    resize();
    initParticles();
    drawParticles();
    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-dark-bg"
    >
      {/* Animated particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
      />

      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-[600px] h-[600px] rounded-full bg-accent/[0.07] blur-[150px] animate-[pulse-glow_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-cyan-500/[0.05] blur-[130px] animate-[pulse-glow_8s_ease-in-out_infinite_2s]" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/[0.03] blur-[200px]" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04] z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] animate-fade-in-up">
              <span className="block text-dark-heading">Shohanur</span>
              <span className="block gradient-text mt-1">Rahman</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-gray-400 leading-relaxed max-w-lg animate-fade-in-up animation-delay-100">
              {profile.tagline}
            </p>

            {/* Role pills */}
            <div className="mt-6 flex flex-wrap gap-2 animate-fade-in-up animation-delay-200">
              {["QA Engineer", "Certified Scrum Developer", "Automation Specialist"].map(
                (role) => (
                  <span
                    key={role}
                    className="px-3.5 py-1.5 text-xs font-medium rounded-full border border-accent/20 bg-accent/[0.06] text-accent backdrop-blur-sm"
                  >
                    {role}
                  </span>
                )
              )}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
              <a
                id="hero-cta-contact"
                href="#contact"
                className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* Button gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent via-teal-500 to-cyan-500 transition-all duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-accent via-teal-500 to-cyan-500 blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
                <span className="relative text-sm font-semibold text-white flex items-center gap-2">
                  Get in Touch
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
              <a
                id="hero-cta-cv"
                href={profile.cvLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/[0.04] text-gray-300 text-sm font-semibold rounded-xl border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
              >
                <svg className="w-4 h-4 mr-2 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CV
              </a>
            </div>
          </div>

          {/* Right visual — Stats + Floating elements */}
          <div className="hidden lg:flex items-center justify-center relative">
            {/* Orbiting ring */}
            <div className="absolute w-[380px] h-[380px] rounded-full border border-accent/10 animate-[spin_30s_linear_infinite]">
              <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-accent/40 blur-[2px]" />
            </div>
            <div className="absolute w-[280px] h-[280px] rounded-full border border-white/[0.04] animate-[spin_20s_linear_infinite_reverse]">
              <div className="absolute -bottom-1 right-0 w-2 h-2 rounded-full bg-cyan-400/40 blur-[1px]" />
            </div>

            {/* Center card */}
            <div className="relative dark-glass p-8 rounded-2xl w-[320px] animate-fade-in-up animation-delay-300">
              <div className="text-center mb-6">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-accent/20 to-cyan-500/20 border border-accent/20 flex items-center justify-center mb-4">
                  <span className="text-3xl font-bold gradient-text">SR</span>
                </div>
                <p className="text-sm font-semibold text-dark-heading">Shohanur Rahman</p>
                <p className="text-xs text-gray-500 mt-1">Senior QA Engineer</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.05] text-center hover:border-accent/20 transition-colors duration-300"
                  >
                    <div className="text-lg font-bold gradient-text">{stat.value}</div>
                    <div className="text-[10px] text-gray-500 mt-0.5 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge - top right */}
            <div className="absolute top-4 right-4 dark-glass px-4 py-2.5 rounded-xl animate-[float_4s_ease-in-out_infinite] animation-delay-200">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-gray-400">Scrum Certified</span>
              </div>
            </div>

            {/* Floating badge - bottom left */}
            <div className="absolute bottom-8 -left-4 dark-glass px-4 py-2.5 rounded-xl animate-[float_5s_ease-in-out_infinite_1s]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-gray-400">Global Teams</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-fade-in animation-delay-600">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-gray-500 hover:text-accent transition-colors"
          aria-label="Scroll to about"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Discover</span>
          <div className="w-5 h-8 rounded-full border-2 border-gray-400/30 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-accent animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
}
