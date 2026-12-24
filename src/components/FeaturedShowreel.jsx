import Reveal from "./Reveal";

/**
 * Featured Showreel — 73-second studio showreel (approved 2026-12-17).
 * Prepared locally for the planned 23 December 2026 Netlify deployment;
 * do not deploy separately (Netlify credit freeze until 26 Dec reset).
 * Concept demonstrations inside the video are labelled on screen and
 * are not client projects.
 */
export default function FeaturedShowreel() {
  return (
    <section id="showreel" className="scroll-mt-20 bg-navy-deep py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Featured Showreel
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white break-words sm:text-4xl">
              See what Adil Ali Digital Studio can make for your business
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              AI-powered advertisements, Reels and Shorts, social media
              campaigns, websites and AI automation — in 73 seconds.
              Demonstrations shown are labelled concept work, not client
              projects.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-gold/40 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <video
              src="/videos/studio-showreel.mp4"
              poster="/videos/studio-showreel-poster.jpg"
              controls
              playsInline
              preload="metadata"
              aria-label="Adil Ali Digital Studio showreel: AI advertisements, Reels and Shorts, social media campaigns, websites and AI automation. Concept demonstrations are labelled in the video and are not client projects."
              className="aspect-video h-full w-full bg-navy-deep object-contain"
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="btn-anim inline-flex min-h-11 items-center justify-center rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-navy-deep transition-colors duration-300 hover:bg-gold-soft"
            >
              Start Your Project Today
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
