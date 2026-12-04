/* Makes the link-preview cards (1200x630) for every case study and blog post:
   public/img/og/<slug>.jpg. Run after adding or renaming a project or post:

     npm run og

   It draws each card as a small HTML page with the site's own fonts and covers,
   screenshots it with headless Chrome, then saves a compressed JPG.
   Needs Google Chrome installed (set CHROME=... if it is not in the default place). */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { projects } from "../lib/data.ts";
import { posts } from "../lib/posts.ts";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "public/img/og");
const CHROME =
  process.env.CHROME ||
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find(
    (p) => existsSync(p),
  );
if (!CHROME) throw new Error("Chrome not found. Set CHROME=/path/to/chrome");

const url = (p) => pathToFileURL(join(ROOT, p)).href;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const date = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const css = `
@font-face{font-family:Inter;src:url(${url("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")}) format("woff2");font-weight:100 900}
@font-face{font-family:"Inter Tight";src:url(${url("node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2")}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden;background:#fff;color:#111827;font-family:Inter,sans-serif}
.l{position:absolute;left:70px;top:64px;bottom:64px;width:var(--w);display:flex;flex-direction:column}
.name{font-size:21px;font-weight:500;letter-spacing:.06em;text-transform:uppercase}
.kind{margin-top:34px;font-size:17px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#2747F5}
h1{margin-top:16px;font-family:"Inter Tight";font-weight:600;font-size:var(--fs);line-height:1.06;letter-spacing:-.03em}
.sub{margin-top:20px;font-size:23px;line-height:1.4;color:rgba(17,24,39,.6)}
.pill{margin-top:auto;align-self:flex-start;background:#111827;color:#fff;border-radius:999px;padding:14px 30px;font-size:20px}
.cover{position:absolute;right:56px;top:50%;transform:translateY(-50%);width:468px;aspect-ratio:4/3;border-radius:22px;overflow:hidden;border:1px solid rgba(17,24,39,.1);box-shadow:0 30px 60px -30px rgba(17,24,39,.35);background:#f5f5f6}
.cover img{width:100%;height:100%;object-fit:cover;display:block}
.face{position:absolute;right:0;top:0;width:420px;height:630px;background:url(${url("public/img/og.jpg")}) right top/1200px 630px no-repeat}
`;

const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;
// Longer titles get a smaller size so they always fit in three lines.
const size = (t, big, small) => (t.length > 52 ? small : big);

const cards = [
  ...projects.map((p) => ({
    slug: p.slug,
    html: page(`
      <div class="l" style="--w:540px;--fs:${size(p.title, 54, 46)}px">
        <div class="name">Amit Hasan Nurnabi</div>
        <div class="kind">Case study · ${esc(p.category)} · ${esc(p.year)}</div>
        <h1>${esc(p.title)}</h1>
        <div class="pill">amithasannurnabi.com</div>
      </div>
      <div class="cover"><img src="${url(`public/img/work/${p.cover}.webp`)}"></div>`),
  })),
  ...posts.map((p) => ({
    slug: p.slug,
    html: page(`
      <div class="l" style="--w:660px;--fs:${size(p.title, 56, 48)}px">
        <div class="name">Amit Hasan Nurnabi</div>
        <div class="kind">Blog · ${esc(p.tag)} · ${date(p.date)}</div>
        <h1>${esc(p.title)}</h1>
        <div class="pill">amithasannurnabi.com/blog</div>
      </div>
      <div class="face"></div>`),
  })),
];

mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "og-"));
try {
  for (const c of cards) {
    const html = join(tmp, `${c.slug}.html`);
    const png = join(tmp, `${c.slug}.png`);
    writeFileSync(html, c.html);
    execFileSync(CHROME, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--user-data-dir=${join(tmp, "profile")}`,
      "--allow-file-access-from-files",
      "--window-size=1200,630",
      "--virtual-time-budget=3000",
      `--screenshot=${png}`,
      pathToFileURL(html).href,
    ], { stdio: "ignore" });
    await sharp(png).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(join(OUT, `${c.slug}.jpg`));
    console.log("made", `public/img/og/${c.slug}.jpg`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
