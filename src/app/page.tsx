'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FiArrowUpRight, FiDownload, FiGithub, FiMail } from 'react-icons/fi';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { portfolioData } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Headline lines slide up from mask
        gsap.from('.headline-line', {
          yPercent: 110,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
        });

        // Body paragraphs fade up after headline
        gsap.from('.lead-fade', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          delay: 0.25,
          ease: 'power2.out',
        });

        // Stat columns stagger in & counters count up on scroll
        gsap.from('.stat-col', {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.stats-row',
            start: 'top 88%',
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('.stat-counter').forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || '';
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.stats-row', start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
          });
        });

        // Reveal subsequent sections on scroll
        gsap.utils.toArray<HTMLElement>('.scroll-section').forEach((section) => {
          gsap.from(section, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const { person, about, experience, skills, projects, contact } = portfolioData;

  return (
    <div ref={containerRef} className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Fixed glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-32 -left-32 h-136 w-136 rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(255,106,61,0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/4 -right-32 h-136 w-136 rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(124,92,255,0.2) 0%, transparent 70%)' }}
        />
      </div>

      {/* Hero (Light white + orange theme) */}
      <section id="top" className="bg-[#f6f4f0] text-[#171412] min-h-screen flex items-center justify-center py-20">
        <div className="max-w-280 mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Left: Name, role, tagline, CTAs */}
          <div className="md:col-span-7 flex flex-col items-start gap-5">
            <span className="lead-fade inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#efe9df] border border-[#171412]/15 text-[#171412]">
              <span className="w-2 h-2 rounded-full bg-[#ff4829]" />
              Available · MERN Stack Developer
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal font-heading leading-[1.08] tracking-tight">
              <span className="block overflow-hidden">
                <span className="headline-line block text-[#ff4829]">Hamenath B</span>
              </span>
            </h1>

            <p className="lead-fade text-xs font-mono uppercase tracking-[0.2em] text-[#77716e]">
              MERN Stack Developer <span className="text-[#ff4829]">/</span> AI Builder
            </p>

            <p className="lead-fade text-base sm:text-lg text-[#4a4542] leading-relaxed max-w-xl">
              Building fast, accessible full-stack web applications with MongoDB, Express, React, and Node.js. Smart India Hackathon 2025 National Winner.
            </p>

            <div className="lead-fade flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#ff4829] hover:bg-[#e03a1e] transition-colors"
              >
                Get in Touch
              </a>
              <a
                href={person.resumeUrl}
                download={person.resumeFileName}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#171412] bg-transparent border border-[#171412]/30 hover:border-[#171412] transition-colors"
              >
                <FiDownload size={15} aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right: Boxed Portrait */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="lead-fade relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden bg-white border border-[#171412]/10 shadow-sm">
              <Image
                src="/images/profile.jpeg"
                alt="Hamenath B"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 384px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-280 mx-auto px-6">
        {/* 01 / ABOUT (First section matching screenshot) */}
        <section id="about" className="section-frame py-24 md:py-30">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted">
            {about.eyebrow}
          </span>

          <h1 className="mt-5 text-4xl sm:text-5xl md:text-[60px] font-normal font-heading leading-[1.08] tracking-tight text-foreground">
            {about.headlineLines.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span className="headline-line block">{line}</span>
              </span>
            ))}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mt-10 items-start">
            <div className="md:col-span-6">
              <ScrollReveal
                mode="enter"
                effect="fade"
                highlightColor="#ff6a3d"
                baseRotation={0}
                stagger={0.03}
                duration={0.5}
                textClassName="text-lg md:text-[22px] leading-normal text-foreground font-normal"
              >
                {about.lead}
              </ScrollReveal>
            </div>
            <div className="md:col-span-6">
              <ScrollReveal
                mode="enter"
                effect="fade"
                baseRotation={0}
                stagger={0.025}
                duration={0.5}
                textClassName="text-base md:text-[17px] leading-[1.6] text-muted font-normal"
              >
                {about.body}
              </ScrollReveal>
            </div>
          </div>

          {/* Stats row with hairline top & vertical dividers */}
          <div className="stats-row mt-16 pt-8 border-t border-[#171412]/12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
            {about.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`stat-col py-4 md:py-0 ${
                  idx > 0 ? 'md:border-l md:border-[#171412]/12 md:pl-6' : ''
                }`}
              >
                <div
                  className="stat-counter text-4xl md:text-5xl font-normal font-heading text-foreground"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                >
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xs text-muted mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 / EXPERIENCE */}
        <section id="experience" className="section-frame scroll-section py-24 md:py-30 border-t border-[#171412]/12">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted">
            {experience.eyebrow}
          </span>
          <ScrollReveal
            mode="enter"
            effect="rise"
            baseRotation={0}
            stagger={0.04}
            duration={0.6}
            containerClassName="mt-4"
            textClassName="text-3xl sm:text-4xl font-normal font-heading text-foreground"
          >
            {experience.title}
          </ScrollReveal>

          <div className="mt-12 relative border-l border-[#171412]/12 pl-6 ml-2 flex flex-col gap-10">
            {experience.items.map((item) => (
              <div key={`${item.org}-${item.period}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-7.25 top-1.5 w-2.5 h-2.5 rounded-full gradient-accent"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono text-muted">{item.period}</span>
                  {item.current && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-white gradient-accent">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-normal font-heading text-foreground mt-1.5">
                  {item.role} <span className="text-muted font-sans text-base">· {item.org}</span>
                </h3>
                <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 / SKILLS */}
        <section id="skills" className="section-frame scroll-section py-24 md:py-30 border-t border-[#171412]/12">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted">
            {skills.eyebrow}
          </span>
          <ScrollReveal
            mode="enter"
            effect="rise"
            baseRotation={0}
            stagger={0.04}
            duration={0.6}
            containerClassName="mt-4"
            textClassName="text-3xl sm:text-4xl font-normal font-heading text-foreground"
          >
            {skills.title}
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
            {skills.columns.map((col) => (
              <div
                key={col.title}
                className="p-6 rounded-2xl bg-surface border border-[#171412]/12 flex flex-col gap-4"
              >
                <h3 className="text-base font-normal font-heading text-foreground border-b border-[#171412]/12 pb-2">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2 text-sm text-muted">
                  {col.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / PROJECTS */}
        <section id="projects" className="section-frame scroll-section py-24 md:py-30 border-t border-[#171412]/12">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted">
            {projects.eyebrow}
          </span>
          <ScrollReveal
            mode="enter"
            effect="rise"
            baseRotation={0}
            stagger={0.04}
            duration={0.6}
            containerClassName="mt-4"
            textClassName="text-3xl sm:text-4xl font-normal font-heading text-foreground"
          >
            {projects.title}
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.items.map((project) => (
              <article
                key={project.title}
                className="p-6 rounded-2xl bg-surface border border-[#171412]/12 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4829]/50 hover:shadow-[0_12px_36px_-12px_rgba(255,72,41,0.18)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-normal font-heading text-foreground">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-1.5 text-muted hover:text-foreground transition-colors"
                      >
                        <FiGithub size={16} />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live`}
                        className="p-1.5 text-muted hover:text-foreground transition-colors"
                      >
                        <FiArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-[#ff4829] mt-1">{project.stack}</p>
                  <p className="text-sm text-muted mt-3 leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.chips.map((chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-1 text-xs font-mono rounded-full bg-background border border-[#171412]/12 text-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 05 / CONTACT */}
        <section id="contact" className="section-frame scroll-section py-24 md:py-30 border-t border-[#171412]/12">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted">
            {contact.eyebrow}
          </span>
          <ScrollReveal
            mode="enter"
            effect="rise"
            baseRotation={0}
            stagger={0.04}
            duration={0.6}
            containerClassName="mt-4"
            textClassName="text-3xl sm:text-4xl font-normal font-heading text-foreground"
          >
            {contact.title}
          </ScrollReveal>
          <p className="text-base text-muted mt-3 max-w-xl">{contact.subtitle}</p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href={`mailto:${person.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white gradient-accent hover:opacity-90 transition-opacity"
            >
              <FiMail size={16} aria-hidden="true" />
              {person.email}
            </a>
            <a
              href={person.resumeUrl}
              download={person.resumeFileName}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-foreground bg-surface border border-[#171412]/12 hover:border-muted transition-colors"
            >
              <FiDownload size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="flex flex-wrap gap-5 mt-8 text-sm text-muted">
            {contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#171412]/12 py-8 text-center text-xs font-mono text-muted">
        © {new Date().getFullYear()} {person.name} · Built with Next.js & GSAP
      </footer>
    </div>
  );
}
