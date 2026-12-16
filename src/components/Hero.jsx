"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "AI Video Creator",
  "Shorts & Reels Producer",
  "Social Media Manager",
  "AI Creator",
  "Next.js Developer",
];

/**
 * Hero typewriter: cycles the four roles, typing then deleting each
 * one, with a blinking gold caret. Lightweight — one interval, no
 * dependencies. With prefers-reduced-motion the first role is shown
 * statically and no timer runs. The heading, paragraph and CTAs keep
 * their existing fade-in entrance.
 */
function useTypewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // setState in a callback, not synchronously in the effect body
      // (react-hooks/set-state-in-effect).
      const frameId = requestAnimationFrame(() => setText(ROLES[0]));
      return () => cancelAnimationFrame(frameId);
    }

    let role = 0;
    let pos = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = ROLES[role];
      if (!deleting) {
        pos += 1;
        setText(current.slice(0, pos));
        if (pos === current.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 70);
      } else {
        pos -= 1;
        setText(current.slice(0, pos));
        if (pos === 0) {
          deleting = false;
          role = (role + 1) % ROLES.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 35);
      }
    };

    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, []);

  return { text };
}

export default function Hero() {
  const { text } = useTypewriter();

  return (
    <section
      id="top"
      className="relative scroll-mt-20 overflow-hidden bg-bg pt-12 pb-16 sm:pt-24 sm:pb-28"
    >
      {/* Lightweight background motion: CSS-only floating gradient orbs.
          Hidden on mobile (<768px) and with prefers-reduced-motion. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="orb orb-gold left-[-5%] top-[-10%] h-72 w-72" />
        <span className="orb orb-navy right-[-8%] top-[20%] h-96 w-96" />
        <span className="orb orb-soft bottom-[-15%] left-[30%] h-80 w-80" />
      </div>

      <div className="relative mx-auto grid max-w-6xl min-w-0 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <div className="min-w-0 lg:col-span-7">
          <div className="animate-hero-fade">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium tracking-wide text-ink">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span className="min-w-0 break-words">AI Creator in Mansehra, Pakistan · Working Worldwide</span>
            </span>

            <h1 className="mt-6 text-[1.9rem] font-semibold leading-[1.15] tracking-tight text-ink break-words sm:text-5xl sm:leading-[1.12] lg:text-[54px]">
              Adil Ali Creates AI Videos, Shorts &amp; Social Content.
            </h1>

            {/* Gold line grows under heading */}
            <div className="mt-5 h-[2.5px] w-28 overflow-hidden rounded-full bg-line">
              <div className="animate-gold-line h-full w-full bg-gold" />
            </div>

            {/* Typing roles line */}
            <p className="mt-5 min-h-7 text-lg font-semibold text-gold sm:text-xl" aria-live="polite">
              {text}
              <span className="typewriter-caret" aria-hidden="true">|</span>
              <span className="sr-only">AI Video Creator, Shorts and Reels Producer, Social Media Manager, AI Creator, Next.js Developer</span>
            </p>
          </div>

          <p className="animate-hero-fade-delay mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            <strong className="font-semibold text-ink">Adil Ali</strong> is an AI
            creator and digital entrepreneur based in Mansehra, Pakistan. He
            produces AI videos, YouTube Shorts and Reels, manages social media
            content, and builds websites and automation — available for remote
            projects in Pakistan, the USA, the UK, Canada, Australia and worldwide.
          </p>

          <div className="animate-hero-fade-delay-2 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#work"
              className="btn-anim inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-navy-deep transition-colors duration-300 hover:bg-gold-soft sm:w-auto"
            >
              View Selected Work
            </a>
            <a
              href="https://wa.me/923475141026"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-anim inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-gold sm:w-auto"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Right Executive Summary Card */}
        <div className="animate-hero-fade-delay-2 min-w-0 lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-[0_18px_50px_rgba(0,0,0,0.4)] sm:p-7">
            <div className="flex min-w-0 items-center justify-between gap-3 border-b border-line pb-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Core Disciplines
                </p>
                <p className="mt-1 text-lg font-semibold text-ink">
                  End-to-End Execution
                </p>
              </div>
              <span className="shrink-0 rounded-md bg-surface-2 px-2.5 py-1 text-xs font-medium text-ink">
                Remote Projects
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {[
                {
                  title: "AI Video & Promotional Videos",
                  desc: "Google Flow moving scenes, voiceovers in English and Urdu, captions and editing.",
                },
                {
                  title: "Shorts, Reels & Social Media",
                  desc: "Monthly short-form content and posting for YouTube, Instagram, Facebook and TikTok.",
                },
                {
                  title: "Websites & AI Automation",
                  desc: "Next.js portfolio/business websites and n8n, Make and ChatGPT workflow automation.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-line bg-surface-2 p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                    <h2 className="text-sm font-semibold text-ink">{item.title}</h2>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-xs text-muted">
              <span className="shrink-0">Direct Response</span>
              <a
                href="mailto:adilpst2020@gmail.com"
                className="min-w-0 font-medium break-all text-ink transition-colors duration-300 hover:text-gold"
              >
                adilpst2020@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
