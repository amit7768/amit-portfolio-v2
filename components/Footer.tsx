import Link from "next/link";
import { site } from "@/lib/data";

/* Small footer. Email, LinkedIn and the "let's talk" call live only on /contact. */
export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-14 md:px-10 md:pt-16">
        <div className="flex flex-col gap-8">
          <div>
            <p className="font-display text-xl font-semibold">{site.name}</p>
            <p className="mt-2 max-w-sm text-paper/55">AI product engineer. I build AI, automation and the web products around them.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-paper/70">
              {[["/", "Home"], ["/portfolio", "Portfolio"], ["/about", "About"], ["/blog", "Blog"], ["/contact", "Contact"]].map(([h, l]) => (
                <li key={h}>
                  <Link href={h} className="link-u hover:text-paper">{l}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-4 border-t border-paper/10 pt-6 text-[13px] text-paper/45">
          <p>© {new Date().getFullYear()} {site.name}. Designed &amp; built by me.</p>
          <a href="#top" className="link-u hover:text-paper">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
