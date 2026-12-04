import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/Section";
import { Reveal, SplitText } from "@/components/Reveal";
import { Arrow } from "@/components/Icons";
import { posts } from "@/lib/posts";

export const metadata: Metadata = pageMeta({
  title: "Blog",
  description: "Notes by Amit Hasan Nurnabi on AI, machine learning, automation and web design, written from real projects.",
  path: "/blog",
});

export default function Blog() {
  return (
    <>
      <section className="pb-16 pt-40 md:pb-24 md:pt-52">
        <Container>
          <h1 className="text-mega font-semibold">
            <SplitText text="blog." highlight={["."]} />
          </h1>
          <Reveal delay={0.2}>
            <p className="text-big mt-10 max-w-3xl font-medium text-ink/80">Notes from building AI products and websites.</p>
          </Reveal>
        </Container>
      </section>
      <section className="pb-28 md:pb-40">
        <Container>
          <ul className="border-t border-ink/10">
            {posts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.06} className="border-b border-ink/10">
                <Link href={`/blog/${p.slug}`} className="group grid gap-4 py-10 md:grid-cols-[160px_1fr_48px] md:items-center md:gap-10" data-cursor="hover">
                  <div className="text-[14px] text-ink/50">
                    <p>{new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                    <p className="text-cobalt">{p.tag}</p>
                  </div>
                  <div>
                    <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-semibold leading-tight transition-colors duration-300 group-hover:text-cobalt">
                      {p.title}
                    </h2>
                    <p className="mt-3 max-w-2xl leading-relaxed text-ink/60">{p.excerpt}</p>
                  </div>
                  <span className="hidden size-12 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-paper md:grid">
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
