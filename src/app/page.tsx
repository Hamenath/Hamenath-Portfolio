'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FiArrowUpRight, FiDownload, FiGithub, FiMail } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero intro: name slides up, rest fades in with stagger
        gsap.from('.hero-name', {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
        });

        gsap.from('.hero-fade', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          delay: 0.15,
          ease: 'power2.out',
        });

        // Sections reveal on scroll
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

        // List items stagger in
        gsap.utils.toArray<HTMLElement>('.stagger-group').forEach((group) => {
          const items = group.querySelectorAll('.stagger-item');
          if (!items.length) return;
          gsap.from(items, {
            y: 18,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: group,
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
    <div id="top" ref={containerRef} className="relative min-h-screen bg-[#07080b] text-[#f2f2ee] overflow-x-hidden">
      {/* Fixed dot grid, grain overlay, and radial glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 dot-grid" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 grain-overlay" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-32 -right-32 h-[34rem] w-[34rem] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(124,92,255,0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/4 -left-40 h-[34rem] w-[34rem] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(255,106,61,0.18) 0%, transparent 70%)' }}
        />
      </div>

      <main className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <section className="section-frame py-20 flex flex-col items-start justify-center gap-6">
          <span className="hero-fade inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#0e1116] border border-[#222832] text-[#8b93a1]">
            <span className="w-2 h-2 rounded-full bg-[#ff6a3d]" />
            {person.badge}
          </span>

          <h1 className="hero-name text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight font-heading leading-[1.05]">
            <span className="gradient-text">{person.name}</span>
          </h1>

          <p className="hero-fade text-xl sm:text-2xl font-medium text-[#f2f2ee]">
            {person.role}
          </p>

          <p className="hero-fade max-w-2xl text-base sm:text-lg text-[#8b93a1] leading-relaxed">
            {person.tagline}
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white gradient-accent hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </a>
            <a
              href={person.resumeUrl}
              download={person.resumeFileName}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#f2f2ee] bg-[#0e1116] border border-[#222832] hover:border-[#8b93a1] transition-colors"
            >
              <FiDownload size={15} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section-frame scroll-section py-20 border-t border-[#222832]">
          <span className="text-xs font-mono uppercase tracking-widest gradient-text">
            {about.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-6 font-heading">
            {about.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[#8b93a1] text-base leading-relaxed mb-12">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="stagger-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="stagger-item p-6 rounded-2xl bg-[#0e1116] border border-[#222832]"
              >
                <div className="text-3xl font-bold font-heading gradient-text">
                  {stat.value}
                </div>
                <div className="text-xs font-mono text-[#8b93a1] mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section-frame scroll-section py-20 border-t border-[#222832]">
          <span className="text-xs font-mono uppercase tracking-widest gradient-text">
            {experience.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-10 font-heading">
            {experience.title}
          </h2>

          <div className="stagger-group relative border-l border-[#222832] pl-6 ml-2 flex flex-col gap-8">
            {experience.items.map((item, idx) => (
              <div key={`${item.org}-${item.period}`} className="stagger-item relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full gradient-accent"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#8b93a1]">
                    {item.period}
                  </span>
                  {idx === 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold text-white gradient-accent">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-[#f2f2ee] mt-1 font-heading">
                  {item.role} <span className="text-[#8b93a1] font-sans font-normal">· {item.org}</span>
                </h3>
                <p className="text-sm sm:text-base text-[#8b93a1] mt-2 leading-relaxed max-w-3xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section-frame scroll-section py-20 border-t border-[#222832]">
          <span className="text-xs font-mono uppercase tracking-widest gradient-text">
            {skills.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-10 font-heading">
            {skills.title}
          </h2>

          <div className="stagger-group grid grid-cols-1 md:grid-cols-4 gap-6">
            {skills.columns.map((col) => (
              <div
                key={col.title}
                className="stagger-item p-6 rounded-2xl bg-[#0e1116] border border-[#222832] flex flex-col gap-4"
              >
                <h3 className="text-base font-bold text-[#f2f2ee] font-heading border-b border-[#222832] pb-2">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2 text-sm text-[#8b93a1]">
                  {col.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cff] shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section-frame scroll-section py-20 border-t border-[#222832]">
          <span className="text-xs font-mono uppercase tracking-widest gradient-text">
            {projects.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-10 font-heading">
            {projects.title}
          </h2>

          <div className="stagger-group grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.items.map((project) => (
              <article
                key={project.title}
                className="stagger-item p-6 rounded-2xl bg-[#0e1116] border border-[#222832] flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7c5cff]/50 hover:shadow-[0_12px_36px_-12px_rgba(124,92,255,0.35)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#f2f2ee] font-heading">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-1.5 text-[#8b93a1] hover:text-[#f2f2ee] transition-colors"
                      >
                        <FiGithub size={16} />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live site`}
                        className="p-1.5 text-[#8b93a1] hover:text-[#f2f2ee] transition-colors"
                      >
                        <FiArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-[#ff6a3d] mt-1">{project.stack}</p>
                  <p className="text-sm text-[#8b93a1] mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.chips.map((chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-1 text-xs font-mono rounded-full bg-[#07080b] border border-[#222832] text-[#8b93a1]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-frame scroll-section py-20 border-t border-[#222832]">
          <span className="text-xs font-mono uppercase tracking-widest gradient-text">
            {contact.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 font-heading">
            {contact.title}
          </h2>
          <p className="text-base text-[#8b93a1] mt-3 max-w-xl">{contact.subtitle}</p>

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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#f2f2ee] bg-[#0e1116] border border-[#222832] hover:border-[#8b93a1] transition-colors"
            >
              <FiDownload size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 mt-8 text-sm text-[#8b93a1]">
            {contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f2f2ee] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#222832] py-8 text-center text-xs font-mono text-[#8b93a1]">
        © {new Date().getFullYear()} {person.name} · Built with Next.js & GSAP
      </footer>
    </div>
  );
}
