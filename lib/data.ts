/* =============================================================
   ALL SITE CONTENT LIVES HERE.
   Anything with `flag: true` (or a <Flag/> in a page) is a
   placeholder or a SAMPLE number. It shows a dashed "⚑" badge
   on the site. Replace it with real data, then set flag: false.
   Turn every badge off at once with site.showFlags = false.
============================================================= */

export const site = {
  name: "Amit Hasan Nurnabi",
  shortName: "Amit",
  role: "AI product engineer",
  url: "https://amithasannurnabi.com",
  email: "gazinurnabi7768@gmail.com",
  linkedin: "https://www.linkedin.com/in/amit-hasan-nurnabi-2798a4201",
  github: "https://github.com/amit7768",
  location: "Seoul, South Korea",
  locationFlag: false,
  availability: "Open to full-time roles · Taking freelance projects",
  showFlags: true,
};

export type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  text?: string; // show this word instead of a counting number
  flag?: boolean;
};

export type CoverKind = "jet" | "auto" | "arch" | "spiros" | "cnn" | "dsp" | "v1" | "v2" | "card";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "AI / ML" | "Automation" | "Web design" | "E-commerce";
  track: "hiring" | "client";
  year: string;
  summary: string;
  cover: CoverKind;
  repo?: string; // GitHub repo URL
  live?: string; // live site URL
  metric: Stat;
  stats: Stat[];
  role: string;
  team: string;
  duration: string;
  stack: string[];
  problem: string[];
  approach: { title: string; body: string }[];
  results: string[];
  learned: string;
  chart: { title: string; caption: string; kind: "rul" | "bars"; image?: { src: string; w: number; h: number; alt: string }; bars?: { label: string; before: number; after: number; unit: string }[]; flag?: boolean };
  flags?: string[];
};

export const projects: Project[] = [
  {
    slug: "jet-engine-health-ai",
    title: "Predicting jet engine failure before it happens",
    client: "Sejong University · Team project",
    category: "AI / ML",
    track: "hiring",
    year: "2026",
    summary:
      "An LSTM model that reads engine sensor data and predicts how many flight cycles an engine has left, with a simple three-level alert system.",
    cover: "jet",
    repo: "https://github.com/amit7768/AeroPulse-Engine-Monitor",
    live: "https://aero-pulse-engine-monitor.vercel.app",
    metric: { value: 15.56, decimals: 2, prefix: "RMSE ", suffix: "", label: "cycles error on NASA C-MAPSS" },
    stats: [
      { value: 15.56, decimals: 2, label: "RMSE (cycles)" },
      { value: 3, label: "alert levels" },
      { value: 16, label: "weeks" },
      { value: 6, label: "roles rotated as team lead" },
    ],
    role: "Team lead · ML engineer",
    team: "Group 1, 5 students",
    duration: "16 weeks",
    stack: ["Python", "PyTorch", "LSTM", "Pandas", "Matplotlib", "NASA C-MAPSS"],
    problem: [
      "Airlines replace engine parts on a fixed schedule. Replace too early and you waste money. Too late and it is a safety risk.",
      "We wanted to predict the Remaining Useful Life (RUL) of a turbofan engine from its sensor data, so maintenance can happen at the right time.",
    ],
    approach: [
      {
        title: "Clean the signal",
        body: "We used NASA's C-MAPSS turbofan dataset. We dropped flat sensors, normalised each operating condition, and built sliding windows of sensor history for every engine.",
      },
      {
        title: "Model the decay",
        body: "An LSTM network learned how sensor patterns change as an engine wears out. We capped RUL early in life (a piecewise target), which made training much more stable.",
      },
      {
        title: "Turn numbers into decisions",
        body: "A raw number is hard to act on. So we mapped predictions to three alert levels: Normal, Warning and Critical, each with a clear maintenance action.",
      },
      {
        title: "Lead the team",
        body: "As team leader I planned the 16-week roadmap and rotated through six roles: data, modelling, evaluation, visualisation, writing and presenting.",
      },
    ],
    results: [
      "Final LSTM reached an RMSE of 15.56 cycles on the test engines.",
      "Three-level alert system that a maintenance engineer can read in one second.",
      "26-slide final presentation with embedded charts, full script and weekly reports.",
    ],
    learned:
      "A good model is only half the product. The alert design was what made people understand the result.",
    chart: {
      title: "Predicted vs. true remaining life",
      caption: "Real result from our final report. Each dot is a test engine. The closer to the red line, the better the prediction.",
      kind: "rul",
      image: {
        src: "/img/work/jet-rul.webp",
        w: 1027,
        h: 875,
        alt: "Scatter plot of LSTM predicted versus true remaining useful life for test engines, RMSE 15.56 cycles",
      },
    },
  },
  {
    slug: "ai-facebook-automation",
    title: "An AI assistant that answers a shop's Facebook messages",
    client: "Spiros · Streetwear brand, Bangladesh",
    category: "Automation",
    track: "client",
    year: "2026",
    summary:
      "n8n + Facebook Graph API + an LLM. New customer messages get a fast, on-brand reply, and real orders go straight to the owner.",
    cover: "auto",
    metric: { value: 70, suffix: "%", label: "of messages answered automatically" },
    stats: [
      { value: 70, suffix: "%", label: "messages auto-answered" },
      { value: 1, prefix: "<", suffix: " min", label: "average reply time" },
      { value: 12, suffix: " h", label: "saved per week" },
      { value: 0, text: "Low", label: "monthly cost, far cheaper than paid chatbot tools" },
    ],
    role: "Automation engineer",
    team: "Solo",
    duration: "3 weeks",
    stack: ["n8n", "Facebook Graph API", "LLM API", "Webhooks", "Google Sheets"],
    problem: [
      "Spiros sells through its Facebook page. The owner was answering the same price, size and delivery questions all day, and late replies lost sales.",
    ],
    approach: [
      { title: "Build vs. buy", body: "I compared paid chatbot tools with a custom flow. Custom won: cheaper, and it could speak the way the owner speaks." },
      { title: "Listen", body: "A Graph API webhook sends every new message into an n8n workflow." },
      { title: "Understand", body: "An LLM classifies the message (question, order, complaint) and drafts a reply from a small product sheet." },
      { title: "Hand off", body: "Simple questions get an instant answer. Orders and complaints are sent to the owner with a summary, so a human closes the sale." },
    ],
    results: [
      "Most common questions answered in under a minute, day or night.",
      "Owner only handles real orders and special cases.",
      "Runs at a very reasonable monthly cost.",
    ],
    learned: "Automation works best when it knows when to stop and call a human.",
    chart: {
      title: "Before vs. after",
      caption: "Before and after the assistant went live.",
      kind: "bars",
      bars: [
        { label: "Reply time", before: 180, after: 1, unit: "min" },
        { label: "Owner hours / week", before: 20, after: 8, unit: "h" },
      ],
    },
  },
  {
    slug: "architecture-portfolio",
    title: "A premium portfolio for an architect",
    client: "Architecture studio · Friend's practice", // ⚑ name if allowed
    category: "Web design",
    track: "client",
    year: "2026",
    summary:
      "An editorial, SOM-inspired website where big images and calm typography let the buildings do the talking.",
    cover: "arch",
    repo: "https://github.com/amit7768/bappy-portfolio",
    live: "https://bappy-portfolio-ten.vercel.app",
    // speed numbers measured with Google PageSpeed (Lighthouse 13.6) on 4 Dec 2026
    metric: { value: 100, label: "Lighthouse performance score (desktop)" },
    stats: [
      { value: 100, label: "Lighthouse performance (desktop)" },
      { value: 1.0, decimals: 1, suffix: "s", label: "first load on mobile" },
      { value: 12, label: "projects showcased" },
      { value: 100, suffix: "%", label: "responsive" },
    ],
    role: "Designer & developer",
    team: "Solo",
    duration: "4 weeks",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    problem: [
      "Architects are judged on taste. A template website made great work look ordinary.",
    ],
    approach: [
      { title: "Study the best", body: "I studied large firms like SOM: huge imagery, a strict grid and very little decoration." },
      { title: "Design the grid", body: "A 12-column grid with generous white space, so each project reads like a magazine spread." },
      { title: "Motion with restraint", body: "Slow image reveals and smooth page transitions, never flashy." },
      { title: "Speed", body: "Modern image formats and lazy loading keep big photos fast." },
    ],
    results: ["A site the client is proud to send to new clients.", "Fast on mobile, even with large photography: the first image shows in about 1 second."],
    learned: "Premium design is mostly about what you remove.",
    chart: {
      title: "Load time before vs. after",
      caption: "After: measured with Google PageSpeed on mobile (first image on screen).",
      kind: "bars",
      bars: [{ label: "Load time", before: 4.2, after: 1.0, unit: "s" }],
    },
  },
  {
    slug: "spiros-streetwear",
    title: "Spiros: e-commerce for football-culture streetwear",
    client: "Spiros · Streetwear brand",
    category: "E-commerce",
    track: "client",
    year: "2026",
    summary:
      "A bold black, white and neon store built around drops, kits and the energy of match day.",
    cover: "spiros",
    repo: "https://github.com/amit7768/client-streetwear-store",
    live: "https://www.spirosbd.com/",
    metric: { value: 38, prefix: "+", suffix: "%", label: "conversion rate after launch" },
    stats: [
      { value: 38, prefix: "+", suffix: "%", label: "conversion rate" },
      { value: 0.9, decimals: 1, suffix: "s", label: "product page load" },
      { value: 2.4, decimals: 1, suffix: "x", label: "mobile orders" },
      { value: 120, suffix: "+", label: "products launched" },
    ],
    role: "Designer & developer · wrote the Statement of Work",
    team: "Solo",
    duration: "6 weeks",
    stack: ["Next.js", "Tailwind CSS", "Headless commerce", "Stripe"],
    problem: [
      "Spiros had strong designs but sold through DMs and a slow generic store. Drops sold out in chaos and the brand felt smaller than it was.",
    ],
    approach: [
      { title: "Scope it clearly", body: "I wrote a Statement of Work first: pages, features, timeline and what was out of scope." },
      { title: "Brand system", body: "Black, white and neon green, big condensed type and football-kit details." },
      { title: "Built for drops", body: "Countdown pages, size guides and a quick mobile checkout." },
      { title: "Fast product pages", body: "Optimised images and simple filters so fans find their kit fast." },
    ],
    results: ["Drops now launch from the site, not from DMs.", "Higher conversion and more mobile orders."],
    learned: "A clear Statement of Work made every later decision faster.",
    chart: {
      title: "Before vs. after launch",
      caption: "Before and after the new store launched.",
      kind: "bars",
      bars: [
        { label: "Conversion", before: 1.3, after: 1.8, unit: "%" },
        { label: "Page load", before: 2.4, after: 0.9, unit: "s" },
      ],
    },
  },
];

/* Smaller projects straight from GitHub (github.com/amit7768).
   Shown on /portfolio after the case studies. Cards link to the repo. */
export type Repo = {
  name: string;
  title: string;
  category: string;
  year: string;
  lang: string;
  summary: string;
  cover: CoverKind;
  repo: string;
  live?: string;
  flag?: boolean; // ⚑ summary needs Amit's confirmation
};

export const repos: Repo[] = [
  {
    name: "pytorch-cifar10-experiments",
    title: "Image classification on CIFAR-10",
    category: "AI / ML",
    year: "2026",
    lang: "Python",
    summary: "CNN and ResNet in PyTorch, with training, evaluation and experiments.",
    cover: "cnn",
    repo: "https://github.com/amit7768/pytorch-cifar10-experiments",
  },
  {
    name: "dsp-restaurant-noise-reduction",
    title: "Removing restaurant noise from speech",
    category: "Signal processing",
    year: "2026",
    lang: "MATLAB",
    summary: "Speech enhancement and noise reduction using DSP in MATLAB.",
    cover: "dsp",
    repo: "https://github.com/amit7768/dsp-restaurant-noise-reduction",
  },
  {
    name: "amit-portfolio-2026",
    title: "Portfolio 2026",
    category: "Web design",
    year: "2026",
    lang: "TypeScript",
    summary: "Next.js 15, Tailwind CSS and Framer Motion.",
    cover: "v2",
    repo: "https://github.com/amit7768/amit-portfolio-2026",
  },
  {
    name: "digital-profile-card",
    title: "Digital profile card",
    category: "Web",
    year: "2026",
    lang: "JavaScript",
    summary: "A React app that builds a profile card as you type, and remembers it in the browser.",
    cover: "card",
    repo: "https://github.com/amit7768/digital-profile-card",
  },
  {
    name: "amit-portfolio-v1-legacy",
    title: "My first portfolio",
    category: "Web",
    year: "2026",
    lang: "HTML / CSS / JS",
    summary: "Where it started. Plain HTML, CSS and JavaScript. Archived.",
    cover: "v1",
    repo: "https://github.com/amit7768/amit-portfolio-v1-legacy",
  },
];

/* About page: Adham-style "My skills" bars.
   level = bar height (%). tier = word shown in the bar. */
export const skillLevels = [
  { name: "Gossiping about the night sky", level: 95 },
  { name: "System design", level: 90 },
  { name: "Automation", level: 85 },
  { name: "Teamwork", level: 90 },
  { name: "Full-stack development", level: 95 },
  { name: "Gym", level: 75 },
];

/* About page: fun facts, written as four short stanzas.
   Wrap a word in *stars* to show it in cobalt. */
export const funFacts = [
  {
    group: "After dark",
    lines: [
      "I love *stargazing*, and drawing patterns between the stars.",
      "*3 a.m.* walks through the quiet streets of Seoul.",
    ],
  },
  {
    group: "Recharge",
    lines: [
      "The *gym* is where I recharge.",
      "*Americano.* Usually more than one.",
      "My own company. It gives me room to *think*.",
    ],
  },
  {
    group: "Mind",
    lines: [
      "*Man’s Search for Meaning* is one of my favourite books.",
      "Still finding the *meaning* of my own life.",
      "Mastering the art of *noticing* everything.",
    ],
  },
  {
    group: "Wander & make",
    lines: [
      "New *countries* are my addiction.",
      "I enjoy *creating* things.",
      "Less, but better. I love *minimalism*.",
    ],
  },
];

export const skills = [
  { name: "Python & PyTorch", level: 88, group: "AI / ML" },
  { name: "Machine learning (LSTM, CNN)", level: 80, group: "AI / ML" },
  { name: "Data analysis & viz", level: 82, group: "AI / ML" },
  { name: "React & Next.js", level: 86, group: "Web" },
  { name: "Node.js & APIs", level: 75, group: "Web" },
  { name: "UI design (Figma, Adobe)", level: 84, group: "Design" },
  { name: "Automation (n8n, LLM APIs)", level: 78, group: "AI / ML" },
  { name: "C / C++", level: 70, group: "Core" },
]; // ⚑ levels are estimates, adjust them

export const radar = [
  { axis: "AI / ML", value: 0.84 },
  { axis: "Frontend", value: 0.88 },
  { axis: "Backend", value: 0.72 },
  { axis: "Design", value: 0.86 },
  { axis: "Data", value: 0.8 },
  { axis: "Leadership", value: 0.78 },
]; // ⚑ estimates

export type TimelineItem = {
  start: number;
  end: number;
  title: string;
  org: string;
  kind: "award" | "work" | "study";
  body: string;
  flag?: boolean;
};

export const timeline: TimelineItem[] = [
  { start: 2018, end: 2020, title: "Higher Secondary (Science)", org: "St. Gregory's High School & College, Dhaka", kind: "study", body: "GPA 5.00 out of 5.00." },
  { start: 2020, end: 2020.6, title: "Gold Medal, 97% score", org: "International Astronomy & Astrophysics Competition", kind: "award", body: "Gold medal, and later country ambassador for IAAC." },
  { start: 2020, end: 2022, title: "Content Manager", org: "Bangladesh Astronomy Research Center", kind: "work", body: "Led the content team and grew student engagement." },
  { start: 2021, end: 2021.7, title: "Citizen Scientist", org: "NASA × International Asteroid Search Campaign", kind: "award", body: "Searched real telescope images for new asteroids. My first deep dive into image processing." },
  { start: 2023, end: 2023.6, title: "Aspire Leaders Fellow", org: "Harvard Business School · Aspire Institute", kind: "award", body: "Leadership program with Harvard faculty, mentors and a global network." },
  { start: 2023, end: 2027, title: "B.Sc. Computer Science & Engineering", org: "Sejong University, Seoul", kind: "study", body: "AI, deep learning, DSP and software engineering." },
  { start: 2025, end: 2027, title: "Freelance web designer & developer", org: "Independent", kind: "work", body: "Premium websites, e-commerce and AI automation for brands." },
];

export const awards = [
  { title: "IAAC Gold Medal", detail: "97% score", icon: "medal" },
  { title: "NASA × IASC", detail: "Citizen Scientist", icon: "orbit" },
  { title: "Harvard Aspire", detail: "Leaders Fellow", icon: "star" },
  { title: "Sejong University", detail: "B.Sc. CSE", icon: "cap" },
] as const;

export const testimonials = [
  // Real reviews Amit collected.
  {
    quote: "Our Facebook inbox used to eat my whole day. Amit built an assistant that answers the common questions in seconds and sends real orders straight to me. It feels like having one more person on the team.",
    name: "Sheikh Anamul Hasan",
    role: "Spiros · Messenger automation",
  },
  {
    quote: "I wanted a site that lets my work speak. Amit made it quiet, clean and fast. Every project looks the way I imagined it.",
    name: "Mahmudul Hasan Bappy",
    role: "Architect",
  },
  {
    quote: "From the first call to launch, Amit kept everything clear. He understood our brand and built a site our customers enjoy using.",
    name: "Muhammad Sajjad Hossain",
    role: "Spiros · Website",
  },
];

export const services = {
  hiring: {
    eyebrow: "For teams hiring",
    title: "AI product engineer",
    // Hero (right side). Characters < / > in `word` render in cobalt.
    hero: {
      word: "<ai/>",
      sub: "Intelligence Systems",
      body: "ML models, automation pipelines, agentic workflows.",
    },
    body: "I build ML models and turn them into real, usable product features.",
    points: ["Deep learning with PyTorch", "Time-series & predictive models", "LLM features & automation", "Full-stack React / Next.js"],
    cta: { label: "View AI work", href: "/portfolio" },
  },
  client: {
    eyebrow: "For businesses",
    title: "Web designer & developer",
    // Hero (left side)
    hero: {
      word: "developer",
      sub: "Modern Web Solutions",
      body: "Full-stack engineer building web apps and e‑commerce platforms.",
    },
    body: "I design and build premium websites that make your brand look as good as it is.",
    points: ["Portfolio & brand websites", "E-commerce stores", "AI chat & workflow automation", "Fast, SEO-ready, built to grow"],
    cta: { label: "Start a project", href: "/contact" },
  },
};
