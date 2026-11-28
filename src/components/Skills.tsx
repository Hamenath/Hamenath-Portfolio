'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FaReact, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiFirebase,
  SiTailwindcss,
  SiFramer,
  SiVercel,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import SectionWrapper from './ui/SectionWrapper';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: FaReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Framer Motion', icon: SiFramer },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express', icon: SiExpress },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Mongoose', icon: SiMongoose },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'REST APIs', icon: TbApi },
    ],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="skills"
      eyebrow="03 / Skills"
      title="MERN Stack & Core Tools"
      subtitle="Focused on end-to-end JavaScript and TypeScript development from database schema to responsive UI."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, catIdx) => (
          <div
            key={category.title}
            className="p-6 md:p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border-light)] flex flex-col gap-5"
          >
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] tracking-tight font-heading border-b border-[var(--color-border-light)] pb-3">
              {category.title}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {category.skills.map((skill, idx) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.35, delay: (catIdx * 0.05) + (idx * 0.04) }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-[var(--color-border-light)] hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-surface-hover)] transition-colors"
                  >
                    <Icon className="text-xl text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                      {skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
