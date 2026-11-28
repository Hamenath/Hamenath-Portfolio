'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StaggeredMenu from './StaggeredMenu';
import { portfolioData } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const progressRef = useRef<HTMLDivElement>(null);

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

  const menuItems = portfolioData.navLinks.map((item) => ({
    label: item.label,
    ariaLabel: `Go to ${item.label} section`,
    link: item.href,
  }));

  const socialItems = portfolioData.contact.socials.map((s) => ({
    label: s.label,
    link: s.url,
  }));

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-0.5 origin-left scale-x-0 gradient-accent"
      />
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        brandName={portfolioData.person.name}
        menuButtonColor="#f2f2ee"
        openMenuButtonColor="#f2f2ee"
        changeMenuColorOnOpen={false}
        colors={['#ff6a3d', '#7c5cff']}
        accentColor="#ff6a3d"
        isFixed={true}
      />
    </>
  );
}
