"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import Reveal from "./Reveal";

const categories = ["All", "AI Video", "Social Media", "Concept Demos"];

/**
 * 3D tilt wrapper for project cards: rotateX/rotateY follow the cursor
 * (max ~6deg, perspective 900px), smooth reset on mouse leave.
 * Disabled on touch devices, mobile widths (<768px) and with
 * prefers-reduced-motion — the card then renders flat, no JS transform.
 */
function TiltCard({ children }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState("");
  const [resetting, setResetting] = useState(true);

  const tiltEnabled = () =>
    typeof window !== "undefined" &&
    window.innerWidth >= 768 &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMove = (e) => {
    if (!tiltEnabled() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setResetting(false);
    setTransform(
      `rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`
    );
  };

  const handleLeave = () => {
    setResetting(true);
    setTransform("");
  };

  return (
    <div className="tilt-wrap h-full">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ transform: transform || undefined }}
        className={`tilt-card h-full ${resetting ? "tilt-reset" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}

export default function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-20 bg-bg py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Selected Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
                Own Projects & Concept Demonstrations
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Adil Ali&apos;s own channels and projects, plus clearly labelled
                concept demonstrations showing the format of each service. Concept
                demonstrations are not client work.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex min-w-0 flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={active}
                    className={`btn-anim min-h-11 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                      active
                        ? "bg-gold text-navy-deep"
                        : "border border-line bg-surface text-ink/80 hover:border-gold hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => {
            // Own-project cards may link to a case study; concept
            // demonstrations link to #contact. Every card renders a
            // real, visible link.
            const isExternal = project.link?.startsWith("http");
            return (
              <Reveal key={project.id} delay={index * 60} className="h-full">
                <TiltCard>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
                  {/* Media: playable concept demo video, or project image */}
                  <div className={`relative w-full overflow-hidden bg-surface-2 ${project.video ? "h-[440px] sm:h-[500px]" : "aspect-[16/10]"}`}>
                    {project.video ? (
                      <video
                        src={project.video}
                        poster={project.poster}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`${project.title}. Concept demonstration — not a client project.`}
                        className="h-full w-full object-contain bg-navy-deep"
                      />
                    ) : (
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${project.category} portfolio project by Adil Ali`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      unoptimized
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                    />
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    {!project.video && (
                      <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
                        {project.category}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                      <span className="min-w-0 break-words font-semibold text-gold">{project.kind}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug text-ink">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>

                    {project.note && (
                      <div className="mt-4 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-xs font-medium text-ink">
                        {project.note}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-ink/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.link || "#contact"}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      aria-label={
                        isExternal
                          ? `View live project: ${project.title}`
                          : `Discuss a project like ${project.title}`
                      }
                      className="btn-anim mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-gold hover:text-gold"
                    >
                      {isExternal ? "View live project" : project.link?.startsWith("/case-studies") ? "Read case study" : "Discuss a similar project"}
                      <span aria-hidden="true">{isExternal ? "↗" : "→"}</span>
                    </a>
                  </div>
                </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
