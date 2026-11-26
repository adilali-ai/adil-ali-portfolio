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
    <section id="work" className="bg-[#F8F7F3] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
                Selected Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2040] sm:text-4xl">
                Recent Client Engagements
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#526077]">
                A curated selection of web platforms, SaaS builds, AI video pipelines,
                and automation systems delivered for international clients.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-300 ${
                      active
                        ? "bg-[#0F2040] text-white"
                        : "border border-[#0F2040]/12 bg-white text-[#0F2040]/80 hover:border-[#C9A227] hover:text-[#0F2040]"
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
          {filtered.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#0F2040]/10 bg-white transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(15,32,64,0.08)]">
                {/* Image Container with subtle zoom on hover */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F3F5]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0F2040] shadow-sm backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-[#526077]">
                    <span>{project.client}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[#0F2040]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#526077]">
                    {project.summary}
                  </p>

                  {project.outcome && (
                    <div className="mt-4 rounded-lg border border-[#C9A227]/30 bg-[#F8F7F3] px-3 py-2 text-xs font-medium text-[#0F2040]">
                      Outcome: <span className="text-[#0F2040] font-semibold">{project.outcome}</span>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#0F2040]/8 pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F2F3F5] px-2.5 py-1 text-[11px] font-medium text-[#0F2040]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
