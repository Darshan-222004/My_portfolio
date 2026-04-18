import { BeamsBackground } from "@/components/ui/beams-background";
import { Preview as ParallaxFloatingPreview } from "@/components/ui/parallax-floating-demo";
import { ParticleTextEffect } from "@/components/ui/particle-text-effect";
import SpatialExperienceShowcase from "@/components/ui/spatial-product-showcase";
import { useEffect, useRef, useState } from "react";

export default function App() {
  const section2Ref = useRef<HTMLElement | null>(null);
  const projectsSectionRef = useRef<HTMLElement | null>(null);
  const [section2Visible, setSection2Visible] = useState(false);
  const [projectsVisible, setProjectsVisible] = useState(false);
  const projects = [
    {
      number: "01",
      title: "SynapseCredit",
      subtitle: "Intelligent Loan Decision Platform",
      tags: ["Java", "Spring Boot", "MongoDB", "REST APIs", "React"],
      link: "https://github.com/Darshan-222004/Synapse-credit.git",
      points: [
        "Built a rule-based credit engine evaluating 7+ financial parameters including EMI ratio and credit history.",
        "Implemented Spring Boot microservices with MongoDB for authentication and loan workflows.",
        "Delivered explainable APPROVED / REVIEW / REJECTED scoring with a React metrics dashboard.",
      ],
      accent: "#6366f1",
    },
    {
      number: "02",
      title: "Nipun AI",
      subtitle: "AI-Powered Placement Platform",
      tags: ["React", "Node.js", "MongoDB", "Ollama", "Piston API"],
      link: "https://github.com/Darshan-222004/NipunAi.git",
      points: [
        "Built an AI-first placement platform combining coding practice, ATS scoring, and mock interviews.",
        "Integrated Monaco Editor with Piston API for real-time multi-language code execution.",
        "Implemented LLM-based interview feedback pipelines with structured analytics dashboards.",
      ],
      accent: "#22c55e",
    },
    {
      number: "03",
      title: "AI Stock Advisor",
      subtitle: "Full Stack ML Application",
      tags: ["Streamlit", "Flask", "Random Forest", "Alpha Vantage API", "SQLite"],
      link: "https://github.com/Darshan-222004/AI-Stock-predictor-.git",
      points: [
        "Engineered an ML app delivering real-time Invest or Trash recommendations for Indian stocks.",
        "Implemented a Random Forest pipeline analyzing financial indicators and historical trends.",
        "Integrated Alpha Vantage live feeds with 30-day trend visualizations for decision support.",
      ],
      accent: "#f59e0b",
    },
  ];

  useEffect(() => {
    const section2 = section2Ref.current;
    if (!section2) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setSection2Visible(entry.isIntersecting);
      },
      { threshold: 0.55 }
    );

    observer.observe(section2);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const projectsSection = projectsSectionRef.current;
    if (!projectsSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProjectsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(projectsSection);

    return () => observer.disconnect();
  }, []);

  return (
    <BeamsBackground>
      <div className="page-snap w-full">
        {/* Hero Section with Particle Text Effect */}
        <section className="snap-section flex items-center justify-center px-4 relative">
          <div className="w-full h-screen">
            <ParticleTextEffect 
              words={["hello", "Im Darshan", "welcome to my page", "scroll down"]}
              canvasWidth={typeof window !== 'undefined' ? window.innerWidth : 1000}
              canvasHeight={typeof window !== 'undefined' ? window.innerHeight : 500}
            />
          </div>
        </section>

        {/* Section 2 */}
        <section ref={section2Ref} className="snap-section flex items-center justify-center px-4 py-6 lg:py-8">
          <div className="max-w-6xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-8 lg:gap-10 items-center">
              <div>
                <div
                  className={`waterfall-item flex items-center gap-3 ${section2Visible ? "is-visible" : ""}`}
                  style={{ transitionDelay: "120ms" }}
                >
                  <span className="h-px w-10 bg-white/60" />
                  <p className="text-sm md:text-base tracking-[0.28em] uppercase text-cyan-300/90">About Me</p>
                </div>

                <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[0.95] tracking-[0.02em]">
                  {["Darshan", "Bharadwaj"].map((line, index) => (
                    <span
                      key={line}
                      className={`waterfall-item block ${section2Visible ? "is-visible" : ""}`}
                      style={{ transitionDelay: `${260 + index * 260}ms` }}
                    >
                      {line}
                    </span>
                  ))}
                </h2>

                <p
                  className={`waterfall-item mt-7 max-w-2xl text-base leading-relaxed md:text-lg lg:text-[1.35rem] text-zinc-300 ${section2Visible ? "is-visible" : ""}`}
                  style={{ transitionDelay: "1240ms" }}
                >
                  I&apos;m a final-year Computer Science student with a passion for building things that actually work and work beautifully. My foundation is the MERN stack and Java, shaped through academic projects and a genuine love for full-stack development.
                </p>
                <p
                  className={`waterfall-item mt-4 max-w-2xl text-base leading-relaxed md:text-lg lg:text-[1.35rem] text-zinc-300 ${section2Visible ? "is-visible" : ""}`}
                  style={{ transitionDelay: "1520ms" }}
                >
                  Right now, I&apos;m exploring Generative AI and Data Analytics, driven by the belief that the most exciting software sits at the edge of what&apos;s familiar. I write code that solves problems, and I approach every project with the mindset to adapt, learn, and deliver.
                </p>
              </div>

              <div
                className={`waterfall-item relative ${section2Visible ? "is-visible" : ""}`}
                style={{ transitionDelay: "980ms" }}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/WhatsApp Image 2026-04-16 at 7.38.04 PM.jpeg"
                    alt="Darshan portrait"
                    className="w-full h-[52vh] min-h-[360px] max-h-[760px] lg:h-[74vh] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-white/5 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="snap-section flex items-center justify-center px-4">
          <div className="max-w-6xl w-full">
            <ParallaxFloatingPreview />
          </div>
        </section>

        {/* Section 4 */}
        <section className="snap-section flex items-center justify-center">
          <div className="h-full w-full">
            <SpatialExperienceShowcase />
          </div>
        </section>

        {/* Section 5 */}
        <section ref={projectsSectionRef} className="snap-section projects-section px-4">
          <div className="projects-shell">
            <div className="projects-label-row">
              <span className="projects-label-line" />
              <p className="projects-label">Projects</p>
            </div>

            <h2 className="projects-heading">Things I&apos;ve built.</h2>

            <div className="projects-grid">
              {projects.map((project, idx) => (
                <article
                  key={project.title}
                  className={`project-card ${projectsVisible ? "is-visible" : ""}`}
                  style={
                    {
                      "--project-accent": project.accent,
                      transitionDelay: `${idx * 120}ms`,
                    } as React.CSSProperties
                  }
                >
                  <span className="project-card-accent" />
                  <div className="project-card-inner">
                    <p className="project-number">{project.number}</p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>

                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={`${project.title}-${tag}`} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-divider" />

                    <ul className="project-points">
                      {project.points.map((point) => (
                        <li key={`${project.title}-${point}`} className="project-point">
                          <span className="project-point-dot" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-button"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 2C6.48 2 2 6.58 2 12.23C2 16.74 4.87 20.57 8.84 21.92C9.34 22.02 9.52 21.7 9.52 21.43C9.52 21.19 9.51 20.39 9.5 19.34C6.73 19.96 6.14 17.98 6.14 17.98C5.68 16.78 5.03 16.46 5.03 16.46C4.12 15.82 5.1 15.83 5.1 15.83C6.11 15.9 6.64 16.9 6.64 16.9C7.54 18.49 8.99 18.03 9.56 17.76C9.65 17.09 9.91 16.63 10.2 16.37C7.99 16.11 5.67 15.23 5.67 11.29C5.67 10.17 6.06 9.25 6.71 8.53C6.61 8.27 6.26 7.2 6.81 5.75C6.81 5.75 7.65 5.47 9.5 6.76C10.3 6.53 11.15 6.41 12 6.4C12.85 6.41 13.7 6.53 14.5 6.76C16.35 5.47 17.19 5.75 17.19 5.75C17.74 7.2 17.39 8.27 17.29 8.53C17.94 9.25 18.33 10.17 18.33 11.29C18.33 15.24 16 16.1 13.79 16.36C14.15 16.68 14.46 17.31 14.46 18.28C14.46 19.67 14.45 20.99 14.45 21.43C14.45 21.7 14.63 22.03 15.14 21.92C19.11 20.57 22 16.74 22 12.23C22 6.58 17.52 2 12 2Z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>View on GitHub</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </BeamsBackground>
  );
}
