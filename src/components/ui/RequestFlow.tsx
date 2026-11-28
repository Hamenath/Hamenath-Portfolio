'use client';

import { motion, useReducedMotion } from 'framer-motion';

const steps = ['Browser', 'React', 'Express API', 'MongoDB'];

export default function RequestFlow() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border-light)]">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs uppercase font-bold tracking-widest text-[var(--color-accent)] font-heading">
          MERN Request Flow
        </span>
        <span className="text-xs text-[var(--color-text-tertiary)]">
          End-to-end architecture
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
        {steps.map((step, idx) => (
          <div key={step} className="relative flex flex-col items-center">
            <div className="w-full py-3 px-4 rounded-xl bg-white/[0.03] border border-[var(--color-border-light)] text-center">
              <span className="text-xs sm:text-sm font-semibold text-[var(--color-text-primary)]">
                {step}
              </span>
            </div>

            {idx < steps.length - 1 && (
              <svg
                className="hidden sm:block absolute -right-4 top-1/2 -translate-y-1/2 w-4 h-4 overflow-visible pointer-events-none"
                viewBox="0 0 24 8"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M0 4 H24"
                  stroke="#34d399"
                  strokeWidth="1.5"
                  strokeOpacity="0.5"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.25 }}
                />
                {!shouldReduceMotion && (
                  <motion.circle
                    r="2.5"
                    cy="4"
                    fill="#34d399"
                    initial={{ cx: 0, opacity: 0 }}
                    whileInView={{ cx: 24, opacity: [0, 1, 1, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.25 + 0.15 }}
                  />
                )}
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
