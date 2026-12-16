import Link from "next/link";
import Reveal from "./Reveal";
import { articles } from "@/data/articles";

export default function Blog() {
  return (
    <section id="blog" className="scroll-mt-20 bg-bg py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Blog
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              AI, Websites &amp; Automation Insights
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Practical articles by Adil Ali on AI video, social media, websites and
              business automation — written for founders and small businesses.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={(index % 2) * 70}>
              <article className="group h-full rounded-2xl border border-line bg-surface p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  {article.category} · {article.readingTime}
                </p>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-ink">
                  <Link href={`/blog/${article.slug}/`} className="transition-colors duration-300 hover:text-gold">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {article.description}
                </p>
                <Link
                  href={`/blog/${article.slug}/`}
                  className="mt-5 inline-block text-sm font-semibold text-gold transition-colors duration-300 hover:text-gold-soft"
                >
                  Read article →
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
