"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import Reveal from "./Reveal";

const categories = ["All", "Web Development", "SaaS", "AI Video", "Automation"];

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
                Recent Client Engagements
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                A curated selection of web platforms, SaaS builds, AI video pipelines,
                and automation systems delivered for international clients.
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
                    className={`min-h-11 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-300 ${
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
            // Projects under NDA link to #contact; live projects link out.
            // Either way the card now has a real, visible link — previously
            // project.link existed in the data but was never rendered.
            const isExternal = project.link?.startsWith("http");
            return (
              <Reveal key={project.id} delay={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
                  {/* Image Container with subtle zoom on hover */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-2">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                      <span className="min-w-0 break-words">{project.client}</span>
                      <span className="shrink-0">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug text-ink">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>

                    {project.outcome && (
                      <div className="mt-4 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-xs font-medium text-ink">
                        Outcome: <span className="font-semibold text-ink">{project.outcome}</span>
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
                      className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-gold hover:text-gold"
                    >
                      {isExternal ? "View live project" : "Discuss a similar project"}
                      <span aria-hidden="true">{isExternal ? "↗" : "→"}</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
