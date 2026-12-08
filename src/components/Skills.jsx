"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const skills = [
  { name: "Next.js & React", level: 95, detail: "App Router, SSR, dashboards" },
  { name: "Tailwind CSS & UI Systems", level: 92, detail: "Design systems, responsive layouts" },
  { name: "SaaS & Stripe Billing", level: 90, detail: "Multi-tenant apps, subscriptions" },
  { name: "AI Video & Voice Synthesis", level: 88, detail: "Google Flow, ElevenLabs & CapCut" },
  { name: "Workflow Automation (n8n / Make)", level: 90, detail: "ChatGPT workflows, CRM & AI agents" },
  { name: "SEO, GEO, AEO & Performance", level: 93, detail: "Technical SEO, structured data & Core Web Vitals" },
];

/**
 * One animated skill bar: fills 0% -> target width (~1.2s ease-out)
 * and counts 0 -> target % when scrolled into view (IntersectionObserver,
 * once). With prefers-reduced-motion it jumps straight to the target.
 * Accessible: role="progressbar" with aria-valuenow/min/max.
 */
function SkillBar({ name, level, detail }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // setState in a callback, not synchronously in the effect body
      // (react-hooks/set-state-in-effect).
      const frameId = requestAnimationFrame(() => setCount(level));
      return () => cancelAnimationFrame(frameId);
    }
    const duration = 1200;
    const startTime = performance.now();
    let frameId;
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * level));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, level]);

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-semibold text-ink">{name}</h3>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-gold">
          {count}%
        </span>
      </div>
      <p className="mt-0.5 text-xs text-muted">{detail}</p>
      <div
        className="mt-2.5 h-2 overflow-hidden rounded-full bg-surface-2"
        role="progressbar"
        aria-label={name}
        aria-valuenow={started ? level : 0}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="skill-bar-fill h-full rounded-full bg-gold"
          style={{ width: started ? `${level}%` : "0%" }}
        />
      </div>
      <span className="sr-only">{`${name}: ${level}%`}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-bg py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Skills
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              Next.js, AI Video, Automation, SEO, GEO &amp; AEO Skills
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Adil Ali&apos;s core stack for AI websites, SaaS products, Google Flow
              videos, ElevenLabs voiceovers, ChatGPT workflows, and search visibility.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {skills.map((skill, index) => (
            <Reveal key={skill.name} delay={(index % 2) * 80}>
              <SkillBar {...skill} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
