'use client';

import React from 'react';

interface SectionWrapperProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export default function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
}: SectionWrapperProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-20 md:py-28 bg-[var(--color-background)] border-t border-[var(--color-border-light)] relative overflow-hidden ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-3 mb-12 md:mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-[var(--color-accent)] font-heading">
            {eyebrow}
          </span>
          <h2
            id={headingId}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)] font-heading"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
