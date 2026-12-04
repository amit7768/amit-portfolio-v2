import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Section";
import { Reveal, SplitText } from "@/components/Reveal";
import { PostCard } from "@/components/PostCard";
import { posts, type Block } from "@/lib/posts";
import { site } from "@/lib/data";
import { JsonLd, PERSON_ID } from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.excerpt,
    path: `/blog/${p.slug}`,
    image: `/img/og/${p.slug}.jpg`,
    imageAlt: `${p.title}: blog post by ${site.name}`,
    article: { published: `${p.date}T09:00:00+09:00`, tags: [p.tag] }, // Seoul time
  });
}

function Render({ b }: { b: Block }) {
  if (b.t === "h2") return <h2>{b.c}</h2>;
  if (b.t === "ul")
    return (
      <ul>
        {b.c.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    );
  if (b.t === "quote") return <blockquote>{b.c}</blockquote>;
  if (b.t === "code")
    return (
      <pre>
        <code>{b.c}</code>
      </pre>
    );
  return <p>{b.c}</p>;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== slug);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url: `${site.url}/blog/${post.slug}`,
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          image: `${site.url}/img/og/${post.slug}.jpg`,
          datePublished: `${post.date}T09:00:00+09:00`,
          dateModified: `${post.date}T09:00:00+09:00`,
          keywords: post.tag,
          inLanguage: "en",
          author: { "@id": PERSON_ID, "@type": "Person", name: site.name, url: site.url },
          publisher: { "@id": PERSON_ID },
        }}
      />
      <header className="pb-14 pt-36 md:pt-48">
        <Container className="max-w-[900px]">
          <Reveal>
            <Link href="/blog" className="link-u text-[14px] text-ink/60 hover:text-ink">
              ← All posts
            </Link>
            <p className="mt-10 text-[14px] text-ink/50">
              <span className="text-cobalt">{post.tag}</span> ·{" "}
              {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {post.readMin} min read
            </p>
          </Reveal>
          <h1 className="text-huge mt-6 font-semibold">
            <SplitText text={post.title} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 text-xl leading-relaxed text-ink/60">{post.excerpt}</p>
          </Reveal>
        </Container>
      </header>
      <Container className="max-w-[900px]">
        <Reveal className="prose-amit border-t border-ink/10 pt-14">
          {post.body.map((b, i) => (
            <Render key={i} b={b} />
          ))}
        </Reveal>
        <div className="mt-16 flex items-center gap-4 rounded-[28px] bg-ink/[0.035] p-6">
          <span className="grid size-12 place-items-center rounded-full bg-ink font-display font-semibold text-paper">A</span>
          <div>
            <p className="font-medium">{site.name}</p>
            <p className="text-[14px] text-ink/55">AI product engineer & web designer</p>
          </div>
          <Link href="/contact" className="ml-auto rounded-full bg-cobalt px-5 py-2.5 text-[14px] font-medium text-paper transition-colors hover:bg-ink">
            Say hello
          </Link>
        </div>
      </Container>
      <section className="py-28">
        <Container>
          <p className="mb-10 text-[13px] uppercase tracking-[0.2em] text-ink/45">Keep reading</p>
          <div className="grid gap-5 md:grid-cols-2">
            {more.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </Container>
      </section>
    </article>
  );
}
