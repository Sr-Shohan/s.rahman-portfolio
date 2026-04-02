"use client";

import { useState, useEffect } from "react";
import { navLinks } from "@/data/content";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setIsPastHero(window.scrollY > window.innerHeight - 100);

      const sections = navLinks.map((link) => link.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navTextColor = isPastHero
    ? "text-gray-500 hover:text-gray-900 hover:bg-gray-100/60"
    : "text-white/50 hover:text-white hover:bg-white/10";

  const activeNavColor = isPastHero
    ? "text-accent bg-accent/[0.06]"
    : "text-white bg-white/10";

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? isPastHero
            ? "bg-white/80 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] border-b border-gray-200/50"
            : "bg-dark-bg/80 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="group flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center text-white text-xs font-bold shadow-sm group-hover:shadow-accent/25 transition-shadow">
              SR
            </div>
            <span className={`text-sm font-semibold tracking-tight transition-colors ${
              isPastHero ? "text-gray-900" : "text-white"
            }`}>
              S. Rahman
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-all duration-200 ${
                      isActive ? activeNavColor : navTextColor
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-[5px]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`block h-[1.5px] transition-all duration-300 origin-center ${
                    isPastHero ? "bg-gray-700" : "bg-white"
                  } ${i === 0
                    ? `w-[18px] ${isMobileMenuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`
                    : i === 1
                    ? `w-[18px] ${isMobileMenuOpen ? "opacity-0 scale-0" : ""}`
                    : `w-[18px] ${isMobileMenuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`
                  }`}
                />
              ))}
            </div>
          </button>
        </div>
      </div>

      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      }`}>
        <div className="bg-white/95 backdrop-blur-xl border-t border-gray-200/50 px-6 py-3 space-y-0.5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                activeSection === link.href.replace("#", "")
                  ? "text-accent bg-accent/[0.06]"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
