'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiArrowDown } from 'react-icons/fi';

const ink = '#1B2236';

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: 'smooth' });
};

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#FFFDF2] text-[#1B2236]"
    >
      {/* Brand bar */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 pt-8 sm:px-10">
        <div className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
          Hamenath
          <span className="inline-block h-3 w-3 rounded-full bg-[#F472B6]" />
        </div>
        <button
          onClick={() => scrollToSection('contact')}
          className="flex items-center gap-2 rounded-full border-2 border-[#1B2236] bg-[#FFFDF2] px-5 py-2 text-sm font-bold shadow-[3px_3px_0_#1B2236] transition hover:-translate-y-0.5 hover:shadow-[4px_5px_0_#1B2236]"
        >
          Menu <span className="text-lg leading-none">+</span>
        </button>
      </header>

      {/* Decorative stickers */}
      <span aria-hidden className="pointer-events-none absolute left-[6%] top-[22%] text-3xl font-bold text-[#8B5CF6]">+</span>
      <svg aria-hidden className="pointer-events-none absolute left-[46%] top-[14%] h-9 w-9" viewBox="0 0 24 24">
        <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill="#FBBF24" stroke={ink} strokeWidth="1.5" />
      </svg>
      <svg aria-hidden className="pointer-events-none absolute right-[8%] top-[18%] h-8 w-8" viewBox="0 0 24 24">
        <path d="M2 2 L22 12 L2 22 Z" fill="#F472B6" stroke={ink} strokeWidth="1.5" />
      </svg>
      <svg aria-hidden className="pointer-events-none absolute bottom-[10%] right-[6%] h-8 w-8" viewBox="0 0 24 24">
        <path d="M2 2 L22 12 L2 22 Z" fill="#34D399" stroke={ink} strokeWidth="1.5" />
      </svg>
      <span aria-hidden className="pointer-events-none absolute bottom-[14%] left-[5%] h-9 w-9 rounded-full border-[6px] border-[#8B5CF6] bg-[#FFFDF2]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-10 sm:px-10 lg:grid-cols-12 lg:pt-16">
        {/* Left column */}
        <div className="flex flex-col items-start gap-7 lg:col-span-7">
          <motion.div
            {...rise(0)}
            className="flex items-center gap-2 rounded-full border-2 border-[#1B2236] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#1B2236]"
          >
            <span className="text-[#F472B6]">✦</span>
            Hello, I&apos;m Hamenath
            <span className="ml-1 h-2.5 w-2.5 rounded-full bg-[#34D399]" />
          </motion.div>

          <motion.div {...rise(0.1)} className="relative">
            <h1 className="font-heading text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              MERN Stack
              <br />
              Developer
            </h1>
            <svg aria-hidden className="mt-3 h-3 w-40" viewBox="0 0 160 12" fill="none">
              <path d="M2 6 Q 12 0, 22 6 T 42 6 T 62 6 T 82 6 T 102 6 T 122 6 T 142 6 T 158 6" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </motion.div>

          <motion.div {...rise(0.2)} className="flex flex-wrap gap-3">
            <span className="rounded-full border-2 border-[#1B2236] bg-[#8B5CF6] px-5 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#1B2236]">✦ MERN Stack</span>
            <span className="rounded-full border-2 border-[#1B2236] bg-[#FBBF24] px-5 py-2 text-sm font-bold shadow-[3px_3px_0_#1B2236]">★ AI Builder</span>
            <span className="rounded-full border-2 border-[#1B2236] bg-[#F472B6] px-5 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#1B2236]">● Full Stack</span>
          </motion.div>

          <motion.p {...rise(0.3)} className="max-w-xl text-lg leading-relaxed text-[#4B5567] sm:text-xl">
            I build fast, reliable web apps with MongoDB, Express, React and Node.js, and add practical AI features where they help users most.
          </motion.p>

          <motion.div {...rise(0.4)} className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center gap-3 rounded-full border-2 border-[#1B2236] bg-[#8B5CF6] py-3.5 pl-7 pr-3.5 text-base font-bold text-white shadow-[5px_5px_0_#1B2236] transition hover:-translate-y-0.5 hover:shadow-[6px_7px_0_#1B2236]"
            >
              Start a Project
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B2236]">
                <FiArrowUpRight size={16} />
              </span>
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="flex items-center gap-3 rounded-full border-2 border-[#1B2236] bg-white py-3.5 pl-7 pr-3.5 text-base font-bold shadow-[5px_5px_0_#1B2236] transition hover:-translate-y-0.5 hover:shadow-[6px_7px_0_#1B2236]"
            >
              Explore My Work
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B2236] text-white">
                <FiArrowDown size={16} />
              </span>
            </button>
          </motion.div>

          <motion.div {...rise(0.5)} className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#4B5567]">Connect:</span>
            {[
              { label: 'GitHub', href: 'https://github.com/Hamenath', Icon: FiGithub },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hamenathbdesigner', Icon: FiLinkedin },
              { label: 'Email', href: 'mailto:hamenathmurali@gmail.com', Icon: FiMail },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1B2236] bg-white shadow-[3px_3px_0_#1B2236] transition hover:-translate-y-0.5 hover:shadow-[4px_5px_0_#1B2236]"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>

          <motion.div
            {...rise(0.6)}
            className="flex items-center gap-3 rounded-full border-2 border-[#1B2236] bg-white px-5 py-2.5 text-sm font-bold shadow-[3px_3px_0_#1B2236]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
            Open to MERN Stack roles and select freelance projects
          </motion.div>
        </div>

        {/* Right column: tilted photo stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {/* Back card, rotated */}
          <div
            aria-hidden
            className="absolute -right-3 -top-6 h-[85%] w-[92%] rotate-3 rounded-[2rem] border-2 border-[#1B2236] bg-white"
            style={{ backgroundImage: 'radial-gradient(#1B2236 1.2px, transparent 1.2px)', backgroundSize: '14px 14px', backgroundPosition: '6px 6px' }}
          />
          {/* Pink shadow card */}
          <div aria-hidden className="absolute -left-4 top-6 h-[90%] w-[92%] -rotate-2 rounded-[2rem] border-2 border-[#1B2236] bg-[#F472B6]" />

          {/* Photo */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-[#1B2236] bg-white shadow-[10px_10px_0_#1B2236]">
            <Image
              src="/images/profile.jpg"
              alt="Hamenath B, MERN Stack Developer"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover object-[center_20%]"
            />
          </div>

          {/* Stickers */}
          <div className="absolute -top-2 right-4 rotate-3 rounded-full border-2 border-[#1B2236] bg-[#FBBF24] px-4 py-1.5 text-xs font-extrabold uppercase shadow-[3px_3px_0_#1B2236]">
            ✦ 100% Crafted
          </div>
          <div className="absolute -bottom-5 left-4 -rotate-3 rounded-2xl border-2 border-[#1B2236] bg-[#34D399] px-4 py-2 text-sm font-extrabold uppercase shadow-[3px_3px_0_#1B2236]">
            &lt;/&gt; MERN &amp; AI
          </div>
        </motion.div>
      </div>
    </section>
  );
}
