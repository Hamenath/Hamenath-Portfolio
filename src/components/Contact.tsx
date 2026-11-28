'use client';

import { motion } from 'framer-motion';
import { FiLinkedin, FiGithub, FiInstagram, FiTwitter, FiMail, FiFileText } from 'react-icons/fi';
import SectionWrapper from './ui/SectionWrapper';

const socials = [
  {
    name: 'Gmail',
    icon: FiMail,
    url: 'https://mail.google.com/mail/?view=cm&fs=1&to=hamenathmurali@gmail.com',
    description: 'Send me an email',
    color: 'group-hover:text-red-400',
  },
  {
    name: 'GitHub',
    icon: FiGithub,
    url: 'https://github.com/Hamenath',
    description: 'Explore my code',
    color: 'group-hover:text-slate-200',
  },
  {
    name: 'LinkedIn',
    icon: FiLinkedin,
    url: 'https://www.linkedin.com/in/hamenathbdesigner',
    description: 'Connect professionally',
    color: 'group-hover:text-blue-400',
  },
  {
    name: 'Instagram',
    icon: FiInstagram,
    url: 'https://www.instagram.com/editor_ak._?igsh=MXI0MmlhajI1YWRvNg==',
    description: 'Behind the scenes',
    color: 'group-hover:text-pink-400',
  },
  {
    name: 'X (Twitter)',
    icon: FiTwitter,
    url: 'https://x.com/HamenathOffi',
    description: 'Thoughts & updates',
    color: 'group-hover:text-sky-400',
  },
  {
    name: 'Resume',
    icon: FiFileText,
    url: '/Hamenath-Resume.pdf',
    description: 'Download PDF',
    color: 'group-hover:text-emerald-400',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Contact() {
  return (
    <SectionWrapper
      id="contact"
      eyebrow="05 / Contact"
      title="Let's Build Something Amazing Together."
      subtitle="I'm open to full-time MERN Stack opportunities, freelance work, startup collaborations, and exciting product ideas."
    >
      <div className="flex flex-wrap items-center gap-4 mb-12">
        <a
          href="mailto:hamenathmurali@gmail.com"
          className="inline-flex items-center gap-2 w-fit px-6 py-3 bg-accent hover:bg-accent-dark text-black text-sm font-semibold rounded-full transition-colors"
        >
          <FiMail size={15} aria-hidden="true" />
          Send me a message
        </a>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=hamenathmurali@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 w-fit px-5 py-3 bg-surface text-text-secondary hover:text-white text-sm font-semibold rounded-full border border-border-light hover:bg-surface-hover transition-colors"
        >
          Open in Gmail
        </a>
      </div>

          {/* Social Links Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {socials.map((social, idx) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  whileHover={{ y: -2, scale: 1.01 }}
                  className="group flex flex-col items-start gap-3 p-5 rounded-2xl apple-crystal"
                >
                  <div className="p-2.5 rounded-xl bg-white/3 border border-border-light text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white font-heading">
                      {social.name}
                    </p>
                    <p className="text-xs text-text-tertiary mt-0.5 leading-tight">
                      {social.description}
                    </p>
                  </div>
                </motion.a>
              );
            })}
      </motion.div>
    </SectionWrapper>
  );
}
