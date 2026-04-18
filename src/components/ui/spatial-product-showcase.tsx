'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  ExternalLink,
  Zap,
  Bluetooth,
  Wifi,
  Music,
  type LucideIcon,
} from 'lucide-react';

export type ExperienceId = 'freelance' | 'intern';

export interface FeatureMetric {
  label: string;
  value: number;
  icon: LucideIcon;
}

export interface ExperienceData {
  id: ExperienceId;
  label: string;
  title: string;
  description: string;
  link?: string;
  techStack?: string;
  bullets?: string[];
  image: string;
  colors: {
    gradient: string;
    glow: string;
    ring: string;
  };
  stats: {
    connectionStatus: string;
    duration: string;
  };
  features: FeatureMetric[];
}

const EXPERIENCE_DATA: Record<ExperienceId, ExperienceData> = {
  freelance: {
    id: 'freelance',
    label: 'Freelance',
    title: 'Freelance Developer - Dehalish Store',
    description:
      'Delivered full-stack e-commerce platform with seamless product browsing and checkout workflows.',
    link: 'https://www.dehalishstore.com',
    techStack: 'React frontend with PHP backend and MySQL database',
    bullets: [
      'Delivered full-stack e-commerce platform with seamless product browsing and checkout workflows.',
      'Integrated Razorpay payment gateway for seamless payment processing and checkout.',
      'Implemented GPS-based geolocation to auto-fill delivery addresses.',
      'Built MySQL schemas and wrote complex SQL queries for order and inventory management.',
      'Crafted mobile-first responsive UI with smooth scroll-driven animations and optimized grid layouts.',
    ],
    image: '/a7edc709-531a-4e4f-81b1-9ca84aeb4502.jpeg',
    colors: {
      gradient: 'from-blue-600 to-indigo-900',
      glow: 'bg-blue-500',
      ring: 'border-l-blue-500/50',
    },
    stats: { connectionStatus: 'Self-Employed', duration: '2023 - Present' },
    features: [
      { label: 'React / Next.js', value: 90, icon: Zap },
      { label: 'Full Stack', value: 85, icon: Wifi },
    ],
  },
  intern: {
    id: 'intern',
    label: 'Internship',
    title: 'Project Intern - Ra Pa Learning',
    description:
      'Configured YAML-based GitHub Actions, CI/CD pipelines automating markdown processing workflows.',
    techStack: 'Python, Shell, GitHub Actions, OpenAI API',
    bullets: [
      'Configured YAML-based GitHub Actions, CI/CD pipelines automating markdown processing workflows.',
      'Integrated OpenAI API for automated documentation generation and validation.',
      'Enforced code quality using ESLint and Prettier within CI/CD pipelines.',
      'Authored Python and Shell scripts for repository automation and workflow optimization.',
    ],
    image: '/a89ba803-0456-4845-95d0-235834f0aaff.png',
    colors: {
      gradient: 'from-emerald-600 to-teal-900',
      glow: 'bg-emerald-500',
      ring: 'border-r-emerald-500/50',
    },
    stats: { connectionStatus: 'Ra Pa Learning', duration: 'Feb 2025 - Aug 2025' },
    features: [
      { label: 'Teamwork', value: 92, icon: Bluetooth },
      { label: 'Delivery', value: 88, icon: Music },
    ],
  },
};

const ANIMATIONS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
  item: {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
    exit: { opacity: 0, y: -10, filter: 'blur(5px)' },
  },
  image: (isLeft: boolean): Variants => ({
    initial: {
      opacity: 0,
      scale: 1.5,
      filter: 'blur(15px)',
      rotate: isLeft ? -30 : 30,
      x: isLeft ? -80 : 80,
    },
    animate: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      rotate: 0,
      x: 0,
      transition: { type: 'spring', stiffness: 260, damping: 20 },
    },
    exit: {
      opacity: 0,
      scale: 0.6,
      filter: 'blur(20px)',
      transition: { duration: 0.25 },
    },
  }),
};

const BackgroundGradient = ({ isLeft }: { isLeft: boolean }) => (
  <div className="absolute inset-0 pointer-events-none">
    <motion.div
      animate={{
        background: isLeft
          ? 'radial-gradient(circle at 0% 50%, rgba(59, 130, 246, 0.15), transparent 50%)'
          : 'radial-gradient(circle at 100% 50%, rgba(16, 185, 129, 0.15), transparent 50%)',
      }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0"
    />
  </div>
);

const ExperienceVisual = ({ data, isLeft }: { data: ExperienceData; isLeft: boolean }) => (
  <motion.div layout="position" className="relative group shrink-0">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      className={`absolute inset-[-20%] rounded-full border border-dashed border-white/10 ${data.colors.ring}`}
    />
    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className={`absolute inset-0 rounded-full bg-gradient-to-br ${data.colors.gradient} blur-2xl opacity-40`}
    />

    <div className="relative h-80 w-80 md:h-[450px] md:w-[450px] flex items-center justify-center overflow-visible">
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="relative z-10 w-full h-full flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={data.id}
            src={data.image}
            alt={data.title}
            variants={ANIMATIONS.image(isLeft)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            draggable={false}
          />
        </AnimatePresence>
      </motion.div>
    </div>
  </motion.div>
);

const ExperienceDetails = ({ data, isLeft }: { data: ExperienceData; isLeft: boolean }) => {
  const alignClass = 'items-start text-left';
  const uniformBodyClass = 'max-w-xl text-zinc-200 text-lg md:text-xl font-normal leading-relaxed mr-auto';

  return (
    <motion.div
      variants={ANIMATIONS.container}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`flex flex-col ${alignClass}`}
    >
      <motion.h2
        variants={ANIMATIONS.item}
        className="text-base md:text-lg font-bold uppercase tracking-[0.22em] text-zinc-500 mb-2"
      >
        My Experiences
      </motion.h2>
      <motion.h1
        variants={ANIMATIONS.item}
        className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500"
      >
        {data.title}
      </motion.h1>
      {data.link && (
        <motion.div variants={ANIMATIONS.item} className="mb-4">
          <a
            href={data.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            <span className="text-lg md:text-xl font-semibold">Link</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300/50">
              <ExternalLink className="h-4 w-4" />
            </span>
          </a>
        </motion.div>
      )}
      {data.techStack && (
        <motion.p
          variants={ANIMATIONS.item}
          className={`${uniformBodyClass} mb-3`}
        >
          {data.techStack}
        </motion.p>
      )}
      <motion.p
        variants={ANIMATIONS.item}
        className={uniformBodyClass}
      >
        {data.description}
      </motion.p>
      {data.bullets && data.bullets.length > 0 && (
        <motion.ul
          variants={ANIMATIONS.item}
          className="mt-5 max-w-xl space-y-2 text-zinc-200 text-lg md:text-xl font-normal leading-relaxed mr-auto"
        >
          {data.bullets.map((point) => (
            <li key={point} className="flex gap-2 justify-start">
              <span className="text-zinc-400">•</span>
              <span>{point}</span>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.div>
  );
};

export default function SpatialExperienceShowcase() {
  const [activeExp, setActiveExp] = useState<ExperienceId>('freelance');
  const lastSwitchRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeExpRef = useRef<ExperienceId>('freelance');
  const currentData = EXPERIENCE_DATA[activeExp];
  const isLeft = activeExp === 'freelance';

  useEffect(() => {
    activeExpRef.current = activeExp;
  }, [activeExp]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();

      if (now < wheelLockUntilRef.current) {
        e.preventDefault();
        return;
      }

      if (now - lastSwitchRef.current < 650) {
        e.preventDefault();
        return;
      }

      if (e.deltaY > 0 && activeExpRef.current === 'freelance') {
        e.preventDefault();
        setActiveExp('intern');
        lastSwitchRef.current = now;
        // absorb momentum so section doesn't jump to the next page
        wheelLockUntilRef.current = now + 1400;
        return;
      }

      if (e.deltaY < 0 && activeExpRef.current === 'intern') {
        e.preventDefault();
        setActiveExp('freelance');
        lastSwitchRef.current = now;
        wheelLockUntilRef.current = now + 1400;
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full bg-black text-zinc-100 overflow-hidden selection:bg-zinc-800 flex flex-col items-center justify-center"
    >
      <BackgroundGradient isLeft={isLeft} />

      <main className="relative z-10 h-full w-full px-0 py-0 flex flex-col justify-center">
        <motion.div
          layout
          transition={{ type: 'spring', bounce: 0, duration: 0.9 }}
          className={`flex h-full w-full flex-col md:flex-row items-center justify-center gap-8 md:gap-20 lg:gap-28 ${
            isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
          }`}
        >
          <ExperienceVisual data={currentData} isLeft={isLeft} />

          <motion.div layout="position" className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <ExperienceDetails key={activeExp} data={currentData} isLeft={isLeft} />
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
