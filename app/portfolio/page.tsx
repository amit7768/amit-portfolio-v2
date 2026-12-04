import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/Section";
import { Reveal, SplitText } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, repos, site } from "@/lib/data";

export const metadata: Metadata = pageMeta({
  title: "Portfolio",
  description:
    "Case studies and code by Amit Hasan Nurnabi: jet engine failure prediction with an LSTM, AI chat automation, and fast, premium websites for brands.",
  path: "/portfolio",
});

const isAI = (c: string) => c === "AI / ML" || c === "Automation" || c === "Signal processing";

export default function PortfolioPage() {
  const all = [...projects.map((p) => p.category), ...repos.map((r) => r.category)];
  const stats = [
    { n: all.length, l: "projects" },
    { n: all.filter(isAI).length, l: "AI & data" },
    { n: all.filter((c) => !isAI(c)).length, l: "web" },
  ];

  return (
    <>
      <section className="pb-16 pt-36 md:pb-20 md:pt-44">
        <Container className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <h1 className="text-[clamp(3.2rem,7.5vw,7rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              <SplitText text="portfolio." highlight={["."]} />
            </h1>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-lg text-[clamp(1.3rem,1.8vw,1.6rem)] font-medium leading-snug text-ink/85">
                Some of my latest AI and web case studies.
              </p>
              <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-ink/55">
                University research teams, small businesses and growing brands. Every project starts by understanding the real problem.
              </p>
            </Reveal>
          </div>

          {/* simple stats + GitHub link */}
          <Reveal delay={0.25} className="md:justify-self-end">
            <div className="grid grid-cols-3 gap-6 border-t border-ink/10 pt-6 md:min-w-[380px]">
              {stats.map((s) => (
                <div key={s.l}>
                  <p className="font-display text-5xl font-semibold tracking-tight">{s.n}</p>
                  <p className="mt-1 text-[14px] text-ink/55">{s.l}</p>
                </div>
              ))}
            </div>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full border border-ink/15 px-5 text-[15px] font-medium transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
            >
              <span className="size-2 rounded-full bg-cobalt" />
              All code on GitHub
              <span className="text-ink/40 transition-colors group-hover:text-paper">↗</span>
            </a>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink/[0.06] bg-ink/[0.025] py-16 md:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} index={i} href={`/portfolio/${p.slug}`} title={p.title} meta={`${p.category} · ${p.year}`} cover={p.cover} tag="Case study" />
            ))}
            {repos.map((r, i) => (
              <ProjectCard
                key={r.name}
                index={projects.length + i}
                href={r.repo}
                external
                title={r.title}
                meta={`${r.category} · ${r.lang}`}
                cover={r.cover}
                tag="GitHub"
                flag={r.flag}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
