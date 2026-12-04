import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/Section";
import { Reveal, SplitText } from "@/components/Reveal";
import { CopyEmail } from "@/components/CopyEmail";
import { Social } from "@/components/Icons";
import { Flag } from "@/components/Flag";
import { OfficeHi } from "@/components/OfficeHi";
import { site } from "@/lib/data";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Hiring, or need AI, automation or a website? Email Amit Hasan Nurnabi or connect on LinkedIn.",
  path: "/contact",
});

const tracks = [
  {
    t: "Hiring?",
    b: "I'm open to full-time AI / ML and product engineering roles in Korea, Bangladesh or remote.",
    list: ["The role and team", "Location or remote setup", "Your timeline"],
  },
  {
    t: "Need my services?",
    b: "AI automation, custom AI tools and modern websites. I take on a few projects at a time, so each one gets real attention.",
    list: ["What you want to build or automate", "Who it is for", "Budget range and deadline"],
  },
];

export default function Contact() {
  return (
    <>
      <section className="pb-20 pt-40 md:pb-28 md:pt-52">
        <Container className="relative">
          <h1 className="text-mega font-semibold">
            <SplitText text="let's talk." highlight={["."]} />
          </h1>
          <Reveal delay={0.2}>
            <p className="text-big mt-10 max-w-3xl font-medium text-ink/80 lg:max-w-[52%]">
              The fastest way to reach me is email. I reply within <span className="text-cobalt">24 hours</span>.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-14">
            <p className="mb-3 text-[13px] uppercase tracking-[0.2em] text-ink/45">Email · click to copy</p>
            <CopyEmail big />
          </Reveal>
          <Reveal delay={0.4} className="mt-14 flex flex-wrap gap-3">
            {([
              ["linkedin", "LinkedIn", site.linkedin],
              ["github", "GitHub", site.github],
              ["mail", "Open mail app", `mailto:${site.email}`],
            ] as const).map(([icon, label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 items-center gap-3 rounded-full border border-ink/15 px-6 text-[15px] font-medium transition-colors duration-300 hover:border-cobalt hover:bg-cobalt hover:text-paper"
              >
                <Social name={icon} /> {label}
              </a>
            ))}
          </Reveal>
          <OfficeHi className="pointer-events-none mt-14 aspect-[5/4] w-full max-w-[560px] lg:absolute lg:right-0 lg:-top-[110px] lg:mt-0 lg:w-[46%] lg:max-w-[640px]" />
        </Container>
      </section>

      <section className="pb-28 md:pb-40">
        <Container className="grid gap-5 md:grid-cols-2">
          {tracks.map((t, i) => (
            <Reveal key={t.t} delay={i * 0.1} className={`rounded-[32px] p-8 md:p-12 ${i === 0 ? "bg-ink text-paper" : "bg-cobalt text-paper"}`}>
              <h2 className="text-big font-semibold">{t.t}</h2>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed opacity-75">{t.b}</p>
              <p className="mt-10 text-[13px] uppercase tracking-[0.2em] opacity-60">Helpful to include</p>
              <ul className="mt-4 space-y-3">
                {t.list.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-[16px]">
                    <span className="size-1.5 rounded-full bg-paper" /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </Container>
        <Container className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-3 text-[15px] text-ink/60">
          <span>📍 {site.location}</span>
          {site.locationFlag && <Flag>confirm location</Flag>}
          <span>Languages: English · Bangla · Korean</span>
        </Container>
      </section>
    </>
  );
}
