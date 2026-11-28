'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SiMongodb, SiExpress } from 'react-icons/si';
import { FaReact, FaNodeJs } from 'react-icons/fa';

const mernNodes = [
  { name: 'MongoDB', role: 'Database', icon: SiMongodb, angle: 0 },
  { name: 'Express', role: 'API Layer', icon: SiExpress, angle: 90 },
  { name: 'React', role: 'Frontend UI', icon: FaReact, angle: 180 },
  { name: 'Node.js', role: 'Runtime', icon: FaNodeJs, angle: 270 },
];

export default function MernOrbit() {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative flex flex-col items-center justify-center py-6">
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
        {/* Subtle orbit ring */}
        <div className="absolute inset-4 rounded-full border border-white/10" />
        <div className="absolute inset-12 rounded-full border border-[var(--color-accent)]/20" />

        {/* Center label */}
        <div className="z-10 text-center px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-light)]">
          <span className="text-xs font-bold tracking-widest uppercase text-[var(--color-accent)] font-heading">
            {hovered ? hovered : 'MERN'}
          </span>
        </div>

        {/* Orbiting / floating nodes */}
        {mernNodes.map((node, idx) => {
          const Icon = node.icon;
          const rad = (node.angle * Math.PI) / 180;
          const radius = 92;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;

          return (
            <motion.div
              key={node.name}
              style={{
                position: 'absolute',
                left: `calc(50% + ${x}px - 22px)`,
                top: `calc(50% + ${y}px - 22px)`,
              }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -5, 0] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 3 + idx * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              onMouseEnter={() => setHovered(`${node.name} · ${node.role}`)}
              onMouseLeave={() => setHovered(null)}
              className="group relative w-11 h-11 rounded-xl bg-[#0b0d0e] border border-[var(--color-border-light)] hover:border-[var(--color-accent)] flex items-center justify-center cursor-default transition-colors"
              title={`${node.name} — ${node.role}`}
            >
              <Icon className="text-xl text-[var(--color-accent)]" aria-hidden="true" />
              <span className="sr-only">{node.name}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
