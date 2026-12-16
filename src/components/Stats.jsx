import Reveal from "./Reveal";

/**
 * Verified, dated metrics only — rendered statically so the real
 * numbers are in the HTML before any JavaScript or scrolling.
 * Update the values and the "recorded" note together.
 */
const stats = [
  {
    value: "17,897",
    label: "Views on one Facebook Reel (winter daylight explainer)",
  },
  {
    value: "99.2%",
    label: "Of those Reel views came from non-followers",
  },
  {
    value: "5",
    label: "Platforms operated: YouTube, Facebook, Instagram, TikTok, LinkedIn",
  },
  {
    value: "9",
    label: "Google certificates with public verification links",
  },
];

export default function Stats() {
  return (
    <section
      aria-label="Verified metrics"
      className="scroll-mt-20 border-y border-line bg-navy-deep py-14 text-white"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mx-auto mt-1.5 h-[2px] w-8 bg-gold sm:mx-0" />
                <p className="mt-2.5 text-sm font-normal text-white/75">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-white/55">
            Reel analytics recorded on 15 December 2026 from Adil Ali&apos;s own
            Facebook account. These are his own channel results, shown as
            portfolio evidence — not client results.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
