import Image from "next/image";
import type { CoverKind } from "@/lib/data";

/* Project cover: a real screenshot of the project where possible. Files: public/img/work/<kind>.webp.
   v2 = screenshot of the live amithasannurnabi.com (old site). dsp = Amit's own image.
   v1 = Unsplash photo (Unsplash license). cnn = Wikimedia Commons, CC BY 4.0: needs the credit below.
   "auto" is a diagram of the Messenger flow until Amit sends an n8n screenshot. */
/* image credits that the license requires */
const CREDIT: Partial<Record<CoverKind, string>> = {
  cnn: "Image: Irisbox, CC BY 4.0",
};

const ALT: Record<CoverKind, string> = {
  jet: "AeroPulse jet engine health monitor, home page",
  auto: "Messenger auto-reply flow built with n8n and an LLM",
  arch: "Mahmudul Hasan Bappy architecture portfolio, home page",
  spiros: "Spiros streetwear store, home page",
  cnn: "Diagram of a convolutional neural network classifying an image",
  dsp: "A sound wave shown over time and as frequencies",
  v2: "Portfolio 2026 at amithasannurnabi.com, home page",
  card: "Digital profile card app with a filled-in card",
  v1: "A laptop showing code",
};

export function ProjectCover({ kind, priority = false }: { kind: CoverKind; priority?: boolean }) {
  return (
    <div className="relative size-full">
      <Image
        src={`/img/work/${kind}.webp`}
        alt={ALT[kind]}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top"
      />
      {CREDIT[kind] && (
        <span className="absolute bottom-2 right-2 whitespace-nowrap rounded-full bg-paper/85 px-2 py-0.5 text-[10px] text-ink/50">{CREDIT[kind]}</span>
      )}
    </div>
  );
}
