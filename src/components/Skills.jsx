import Reveal from "./Reveal";

/**
 * Capability cards with the tools actually used in Adil Ali's own
 * projects. No percentage levels: skill percentages are unverifiable
 * and previously rendered as 0% before scrolling.
 */
const capabilities = [
  {
    name: "AI Video Production",
    detail:
      "Promotional, educational and storytelling videos with Google Flow and moving AI clips, directed scene by scene.",
    tools: ["Google Flow", "Prompt Engineering", "CapCut"],
  },
  {
    name: "YouTube Shorts & Reels",
    detail:
      "Vertical short-form production with strong opening hooks, synced captions and platform-ready formats.",
    tools: ["Remotion", "FFmpeg", "Whisper captions"],
  },
  {
    name: "Social Media Management",
    detail:
      "Content planning, posting and comment handling across his own YouTube, Facebook, Instagram, TikTok and LinkedIn accounts.",
    tools: ["Content calendars", "Captions & hashtags", "Analytics review"],
  },
  {
    name: "Voiceover & Urdu/English Content",
    detail:
      "AI voiceovers in English and Urdu, with pronunciation checked against the script before publishing.",
    tools: ["ElevenLabs", "Kokoro voices", "Urdu subtitles"],
  },
  {
    name: "Portfolio & Business Websites",
    detail:
      "Fast Next.js websites with technical SEO, structured data and search/AI-search readiness — this site is the working example.",
    tools: ["Next.js", "React", "Tailwind CSS", "SEO / GEO / AEO"],
  },
  {
    name: "AI Workflow Automation",
    detail:
      "ChatGPT workflows and n8n/Make automations for repetitive content, lead-handling and notification tasks.",
    tools: ["n8n", "Make", "ChatGPT workflows"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-bg py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              AI Video, Shorts, Social Media &amp; Web Skills
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              What Adil Ali actually uses every week on his own channels and
              projects — AI video production, short-form content, social media
              operations, websites and automation.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.name} delay={(index % 3) * 70}>
              <article className="h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold">
                <h3 className="text-base font-semibold text-ink">
                  {capability.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {capability.detail}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {capability.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-ink/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
