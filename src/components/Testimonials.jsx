import Reveal from "./Reveal";

const testimonials = [
  {
    region: "USA",
    country: "United States",
    quote:
      "Adil delivered our multi-tenant SaaS dashboard ahead of schedule with clean Next.js architecture and zero hand-holding. His communication and reliability feel like having a senior partner in-house.",
    name: "Daniel Mercer",
    role: "Founder, Meridian Analytics · Austin, TX",
  },
  {
    region: "UK",
    country: "United Kingdom",
    quote:
      "Our corporate website redesign transformed how institutional clients perceive our firm. Page speed, typography, and consultation conversions improved within the first two weeks of launch.",
    name: "Charlotte Hayes",
    role: "Managing Partner, Kensington Advisory · London",
  },
  {
    region: "UAE",
    country: "United Arab Emirates",
    quote:
      "Adil built our multilingual AI video pipeline and automated our CRM follow-ups. We scaled investor briefings across English and Arabic while saving our operations team over 30 hours weekly.",
    name: "Tariq Al-Mansoor",
    role: "Director of Growth, Aurelia Properties · Dubai",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#F2F3F5] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
              Client Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2040] sm:text-4xl">
              Trusted by International Teams
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526077]">
              Long-term partnerships across North America, the United Kingdom, and the
              Middle East.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.region} delay={index * 75}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-[#0F2040]/10 bg-white p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#0F2040] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white">
                      {item.region}
                    </span>
                    <span className="text-xs font-medium text-[#526077]">
                      {item.country}
                    </span>
                  </div>

                  <blockquote className="mt-6 text-sm leading-relaxed text-[#0F2040]/90">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#0F2040]/8 pt-5">
                  <div className="text-sm font-semibold text-[#0F2040]">{item.name}</div>
                  <div className="mt-0.5 text-xs text-[#526077]">{item.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
