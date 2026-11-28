'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiMenu, FiX } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const progressRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!progressRef.current) return;
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#07080b]/75 border-b border-[#222832]">
      {/* Gradient Scroll-Progress Bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left scale-x-0 gradient-accent"
      />

      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between"
      >
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-[#f2f2ee] font-heading"
        >
          {portfolioData.person.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7 text-sm text-[#8b93a1]">
          {portfolioData.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-[#f2f2ee] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg bg-[#0e1116] border border-[#222832] text-[#f2f2ee]"
        >
          {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#222832] bg-[#07080b]/95 backdrop-blur-md px-6 py-4">
          <ul className="flex flex-col gap-3 text-sm text-[#8b93a1]">
            {portfolioData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 hover:text-[#f2f2ee] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
