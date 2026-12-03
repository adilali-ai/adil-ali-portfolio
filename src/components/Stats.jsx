"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const stats = [
  { value: 45, suffix: "+", label: "Projects Delivered" },
  { value: 14, suffix: "+", label: "Countries Served" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
  { value: 600, suffix: "+", label: "Hours Automated Monthly" },
];

function CountUpNumber({ target, suffix, started }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const frameId = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(frameId);
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, target]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Key Metrics"
      className="scroll-mt-20 border-y border-line bg-navy-deep py-14 text-white"
    >
      <Reveal>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              <CountUpNumber
                target={stat.value}
                suffix={stat.suffix}
                started={started}
              />
            </div>
            <div className="mt-1.5 h-[2px] w-8 bg-gold mx-auto sm:mx-0" />
            <p className="mt-2.5 text-sm font-normal text-white/75">{stat.label}</p>
          </div>
        ))}
      </div>
      </Reveal>
    </section>
  );
}
