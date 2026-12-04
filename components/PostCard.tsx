import Link from "next/link";
import type { Post } from "@/lib/posts";
import { Arrow } from "./Icons";

export function PostCard({ post, index }: { post: Post; index: number }) {
  const d = new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col justify-between rounded-[28px] border border-ink/10 p-7 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper md:p-8">
      <div>
        <div className="flex items-center justify-between text-[13px] text-ink/50 transition-colors group-hover:text-paper/60">
          <span>{post.tag}</span>
          <span className="font-display tabular-nums">0{index + 1}</span>
        </div>
        <h3 className="mt-10 font-display text-[24px] font-semibold leading-snug tracking-tight">{post.title}</h3>
        <p className="mt-4 leading-relaxed text-ink/60 transition-colors group-hover:text-paper/65">{post.excerpt}</p>
      </div>
      <div className="mt-10 flex items-center justify-between text-[13px] text-ink/50 transition-colors group-hover:text-paper/60">
        <span>
          {d} · {post.readMin} min read
        </span>
        <span className="grid size-10 place-items-center rounded-full border border-ink/15 transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-paper">
          <Arrow />
        </span>
      </div>
    </Link>
  );
}
