import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Section";
import { Reveal, SplitText } from "@/components/Reveal";
import { ProjectCover } from "@/components/ProjectCover";
import { CountUp } from "@/components/CountUp";
import { Flag } from "@/components/Flag";
import { ProjectChart } from "@/components/Charts";
import { MagneticButton } from "@/components/Magnetic";
import { JsonLd, PERSON_ID } from "@/components/JsonLd";
import { projects, site } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.summary,
    path: `/portfolio/${p.slug}`,
    image: `/img/og/${p.slug}.jpg`,
    imageAlt: `${p.title}: case study by ${site.name}`,
  });
}

const clean = (t: string) => t.replace(/\s*⚑.*$/, "");

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.title,
          headline: p.title,
          description: p.summary,
          url: `${site.url}/portfolio/${p.slug}`,
          image: `${site.url}/img/og/${p.slug}.jpg`,
          dateCreated: p.year,
          genre: p.category,
          keywords: p.stack.join(", "),
          creator: { "@id": PERSON_ID },
          author: { "@id": PERSON_ID },
        }}
      />
      <header className="pb-16 pt-36 md:pt-48">
        <Container>
          <Reveal>
            <Link href="/portfolio" className="link-u text-[14px] text-ink/60 hover:text-ink">
              ← All work
            </Link>
            <p className="mt-10 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-ink/50">
              <span className="h-px w-8 bg-cobalt" /> {p.category} · {p.year}
            </p>
          </Reveal>
          <h1 className="text-huge mt-6 max-w-5xl font-semibold">
            <SplitText text={p.title} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/65">{p.summary}</p>
            {(p.live || p.repo) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-cobalt"
                  >
                    Live site ↗
                  </a>
                )}
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 px-5 text-[15px] font-medium transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    View code ↗
                  </a>
                )}
              </div>
            )}
          </Reveal>
        </Container>
      </header>

      <Container>
        <Reveal y={60}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[32px]">
            <ProjectCover kind={p.cover} priority />
          </div>
        </Reveal>

        {/* Overview */}
        <div className="grid gap-8 border-b border-ink/10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Client", p.client],
            ["Role", p.role],
            ["Team · Time", `${p.team} · ${p.duration}`],
          ].map(([k, v]) => (
            <Reveal key={k}>
              <p className="text-[13px] uppercase tracking-[0.18em] text-ink/45">{k}</p>
              <p className="mt-3 text-[17px] font-medium leading-snug">{v}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.18em] text-ink/45">Stack</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full bg-ink/[0.05] px-3 py-1 text-[13px]">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Numbers */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-4 md:py-24">
          {p.stats.map((s, k) => (
            <Reveal key={s.label} delay={k * 0.08}>
              <p className="font-display text-5xl font-semibold tracking-tight text-cobalt md:text-6xl">
                <CountUp stat={s} />
              </p>
              <p className="mt-3 text-[15px] text-ink/60">{s.label}</p>
              {s.flag && <Flag className="mt-3">sample</Flag>}
            </Reveal>
          ))}
        </div>

        {/* Problem */}
        <section className="grid gap-8 border-t border-ink/10 py-16 md:grid-cols-[300px_1fr] md:py-24">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold">The problem</h2>
          </Reveal>
          <div className="space-y-6">
            {p.problem.map((t) => (
              <Reveal key={t}>
                <p className="text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug tracking-tight text-ink/85">{t}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="border-t border-ink/10 py-16 md:py-24">
          <Reveal>
            <h2 className="mb-12 font-display text-3xl font-semibold">The approach</h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {p.approach.map((a, k) => (
              <Reveal key={a.title} delay={(k % 2) * 0.08} className="group rounded-[28px] border border-ink/10 p-8 transition-colors duration-300 hover:border-cobalt">
                <p className="font-display text-[15px] tabular-nums text-cobalt">0{k + 1}</p>
                <h3 className="mt-6 font-display text-2xl font-semibold">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{a.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Chart */}
        <section className="pb-16 md:pb-24">
          <Reveal>
            <ProjectChart chart={p.chart} />
          </Reveal>
        </section>

        {/* Results */}
        <section className="grid gap-8 border-t border-ink/10 py-16 md:grid-cols-[300px_1fr] md:py-24">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold">The result</h2>
          </Reveal>
          <ul className="space-y-5">
            {p.results.map((r) => (
              <Reveal as="li" key={r} className="flex items-start gap-4 text-[clamp(1.15rem,1.6vw,1.4rem)] leading-snug">
                <span className="mt-2.5 size-2 shrink-0 rounded-full bg-cobalt" />
                <span>
                  {clean(r)} {r.includes("⚑") && <Flag>{r.split("⚑")[1].trim() || "confirm"}</Flag>}
                </span>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="border-t border-ink/10 py-20 md:py-32">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.2em] text-ink/45">What I learned</p>
            <blockquote className="text-big mt-6 max-w-4xl font-medium">“{p.learned}”</blockquote>
          </Reveal>
        </section>
      </Container>

      {/* Next */}
      <Link href={`/portfolio/${next.slug}`} className="group block border-t border-ink/10" data-cursor="hover">
        <Container className="grid items-center gap-10 py-20 md:grid-cols-[1fr_420px] md:py-28">
          <div>
            <p className="text-[13px] uppercase tracking-[0.2em] text-ink/45">Next project</p>
            <p className="text-huge mt-5 font-semibold transition-colors duration-300 group-hover:text-cobalt">{next.title}</p>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[28px] transition-transform duration-700 group-hover:scale-[1.03]">
            <ProjectCover kind={next.cover} />
          </div>
        </Container>
      </Link>
      <Container className="pb-24 text-center">
        <MagneticButton href="/contact">Work with me</MagneticButton>
      </Container>
    </article>
  );
}
