"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bluetooth,
  Calendar,
  Music,
  type LucideIcon,
  Wifi,
  Zap,
} from "lucide-react";

type ExperienceId = "freelance" | "intern";

interface ExperienceData {
  id: ExperienceId;
  label: string;
  title: string;
  description: string;
  duration: string;
  image: string;
  colors: {
    gradient: string;
    glow: string;
    ring: string;
  };
  stats: { connectionStatus: string; duration: string };
  features: Array<{ label: string; value: number; icon: LucideIcon }>;
}

const EXPERIENCE_DATA: Record<ExperienceId, ExperienceData> = {
  freelance: {
    id: "freelance",
    label: "Freelance",
    title: "Freelance Developer",
    description:
      "Built and deployed dehalishstore - a full-stack e-commerce platform. Handled everything from UI design to backend integration, independently.",
    duration: "2023 - Present",
    image: "/WhatsApp Image 2026-04-16 at 7.38.04 PM.jpeg",
    colors: {
      gradient: "from-blue-600 to-indigo-900",
      glow: "bg-blue-500",
      ring: "border-l-blue-500/50",
    },
    stats: { connectionStatus: "Self-Employed", duration: "2023 - Present" },
    features: [
      { label: "React / Next.js", value: 90, icon: Zap },
      { label: "Full Stack", value: 85, icon: Wifi },
    ],
  },
  intern: {
    id: "intern",
    label: "Internship",
    title: "Project Intern",
    description:
      "Interned at RaPa Learning Pvt Ltd. Contributed to building educational tools and internal platforms in a collaborative team environment.",
    duration: "Jun - Aug 2024",
    image: "/31b466714f934977b768741248838ec4.jpg",
    colors: {
      gradient: "from-emerald-600 to-teal-900",
      glow: "bg-emerald-500",
      ring: "border-r-emerald-500/50",
    },
    stats: { connectionStatus: "RaPa Learning Pvt Ltd", duration: "Jun - Aug 2024" },
    features: [
      { label: "Teamwork", value: 92, icon: Bluetooth },
      { label: "Delivery", value: 88, icon: Music },
    ],
  },
};

const experiences: ExperienceId[] = ["freelance", "intern"];

function BackgroundGradient({ isLeft, gradient }: { isLeft: boolean; gradient: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 opacity-35 ${
        isLeft ? "bg-gradient-to-tr" : "bg-gradient-to-tl"
      } ${gradient}`}
    />
  );
}

function Switcher({
  activeId,
  onToggle,
}: {
  activeId: ExperienceId;
  onToggle: (id: ExperienceId) => void;
}) {
  return (
    <div className="pointer-events-auto fixed bottom-8 left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/20 bg-black/50 p-1 backdrop-blur-md">
      <div className="flex items-center gap-1">
        {experiences.map((id) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              onClick={() => onToggle(id)}
              className={`rounded-full px-4 py-2 text-xs tracking-[0.16em] uppercase transition ${
                isActive ? "bg-white text-black" : "text-zinc-300 hover:text-white"
              }`}
              type="button"
            >
              {EXPERIENCE_DATA[id].label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ExperienceShowcase() {
  const [activeExp, setActiveExp] = useState<ExperienceId>("freelance");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollY = el.scrollTop;
      const height = el.clientHeight;
      const index = Math.round(scrollY / height);
      setActiveExp(experiences[Math.max(0, Math.min(index, experiences.length - 1))]);
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggle = (id: ExperienceId) => {
    const index = experiences.indexOf(id);
    const targetHeight = containerRef.current?.clientHeight ?? window.innerHeight;
    containerRef.current?.scrollTo({ top: index * targetHeight, behavior: "smooth" });
  };

  const sections = useMemo(() => experiences.map((id) => EXPERIENCE_DATA[id]), []);

  return (
    <div className="relative h-full w-full">
      <div
        ref={containerRef}
        className="h-full overflow-y-scroll snap-y snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((data, index) => {
          const isFirst = index === 0;
          return (
            <div
              key={data.id}
              className={`snap-start h-full w-full relative overflow-hidden flex items-center justify-center px-6 md:px-10 ${
                data.colors.ring
              } ${isFirst ? "border-l-2" : "border-r-2"}`}
            >
              <BackgroundGradient isLeft={isFirst} gradient={data.colors.gradient} />

              <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                <div className={`${isFirst ? "lg:order-1" : "lg:order-2"}`}>
                  <p className="text-sm tracking-[0.24em] uppercase text-zinc-400">{data.label}</p>
                  <h3 className="mt-3 text-4xl font-semibold text-white md:text-6xl">{data.title}</h3>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300 md:text-xl">
                    {data.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-zinc-300">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${data.colors.glow}`} />
                      <span>{data.stats.connectionStatus}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{data.stats.duration}</span>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    {data.features.map((feature) => {
                      const Icon = feature.icon;
                      return (
                        <div key={feature.label}>
                          <div className="mb-2 flex items-center justify-between text-sm text-zinc-300">
                            <span className="inline-flex items-center gap-2">
                              <Icon className="h-4 w-4" />
                              {feature.label}
                            </span>
                            <span>{feature.value}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${data.colors.gradient}`}
                              style={{ width: `${feature.value}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className="mt-8 rounded-full border border-white/30 px-6 py-3 text-sm tracking-[0.14em] uppercase text-white transition hover:bg-white hover:text-black"
                  >
                    View Details
                  </button>
                </div>

                <div className={`${isFirst ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/30">
                    <img
                      src={data.image}
                      alt={data.title}
                      className="h-[42vh] w-full object-cover md:h-[52vh] lg:h-[64vh]"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-tr ${data.colors.gradient} opacity-25`} />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <div className="rounded-xl border border-white/15 bg-black/50 p-4 backdrop-blur-md">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">{data.label}</p>
                        <p className="mt-1 text-lg text-white">{data.duration}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Switcher activeId={activeExp} onToggle={handleToggle} />
    </div>
  );
}
