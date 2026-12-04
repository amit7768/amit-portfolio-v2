export type Block =
  | { t: "p"; c: string }
  | { t: "h2"; c: string }
  | { t: "ul"; c: string[] }
  | { t: "quote"; c: string }
  | { t: "code"; c: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readMin: number;
  tag: string;
  body: Block[];
};

/* Drafts written from Amit's real projects. Plain paragraphs only (Amit asked
   for simple text, no sub-headings). Review the wording before publishing. */
export const posts: Post[] = [
  {
    slug: "how-i-started-astronomy",
    title: "How I started in astronomy",
    excerpt:
      "A postponed exam, a content team and a mentor who taught me a lot. The story of how I found my way into astronomy, and what I took with me when I left.",
    date: "2026-12-03",
    readMin: 5,
    tag: "Story",
    body: [
      { t: "p", c: "People sometimes ask how a computer science student ended up so deep in astronomy. The honest answer is that it started with an exam that did not happen." },
      { t: "p", c: "In 2020 I was a grade 12 student in Bangladesh, getting ready for my higher secondary exam. Then corona arrived, and the exam was postponed. Suddenly there were no classes, no exam date and a lot of empty days in front of me." },
      { t: "p", c: "I did not want to waste that time. I had been writing blogs about astronomy since 2018. Mostly I wrote for myself, because I loved reading about stars and planets and then trying to explain them in my own words. So when I saw that the Bangladesh Astronomy Research Center was building a content creation team, I applied." },
      { t: "p", c: "I got in. The center later changed its name to Astronomy Pathshala, but the idea stayed the same: help more people in Bangladesh look up and get curious about the sky." },
      { t: "p", c: "On the content team I worked under the supervision of Rubaiat Rahman Khan. Over time he taught me a lot of things, about astronomy and about doing good work. For a student who had only written alone, working with someone more experienced changed how I saw my own writing. I started to care less about sounding smart and more about being clear." },
      { t: "p", c: "Because I already had a few years of writing behind me, things moved quickly. Soon I got the chance to work as a content manager. My work grew from writing my own pieces to looking after what the team published." },
      { t: "p", c: "That role taught me something I still use every day. An idea is not finished when you understand it. It is finished when someone else understands it too. Astronomy is full of huge numbers and strange ideas, and the only way to share them is to make them simple without making them wrong." },
      { t: "p", c: "In 2022 I left Astronomy Pathshala. I was heading to South Korea to study Computer Science and Engineering at Sejong University, and it was time to start a new chapter." },
      { t: "p", c: "I don't work in astronomy anymore, but I never really left it. I still look up at night. And when I build an AI model or design a website, I still think like that content team: who is going to read this, and what do they need to understand?" },
      { t: "p", c: "All of it started with a postponed exam and a decision to use the empty days well. I am glad I did." },
    ],
  },
  {
    slug: "predicting-jet-engine-failure-with-lstm",
    title: "How I predicted jet engine failure with an LSTM",
    excerpt:
      "What I learned building a remaining-useful-life model on NASA's C-MAPSS data, and why the alert design mattered more than the last decimal of accuracy.",
    date: "2026-11-24",
    readMin: 5,
    tag: "AI / ML",
    body: [
      { t: "p", c: "Every jet engine wears out a little on every flight. The question airlines care about is simple: how many flights are left before this engine needs maintenance? That number is called Remaining Useful Life, or RUL. For 16 weeks my team at Sejong University tried to predict it." },
      { t: "p", c: "We used NASA's C-MAPSS dataset. It simulates turbofan engines that run until they fail, with 21 sensor readings per flight cycle: temperatures, pressures, fan speeds and more. Some sensors never change, so the first job was to find the useful ones." },
      { t: "p", c: "First we dropped the sensors that barely moved. Then we normalised each reading by operating condition, because altitude and speed change every number. Finally we cut each engine's history into sliding windows, so the model sees a short story, not one moment." },
      { t: "p", c: "Wear is a trend over time. A single reading can look healthy while the trend is clearly going down. LSTMs are built to remember patterns across a sequence, so they fit this problem well. Our model was small: two LSTM layers with 64 units each, and one final layer that gives the predicted number of remaining cycles." },
      { t: "p", c: "One trick helped a lot. Early in its life an engine is simply \"healthy\", and the exact RUL does not matter. So we capped the target at a fixed value. This removed noise and made training much more stable." },
      { t: "p", c: "Our final model reached an RMSE of 15.56 cycles on the test engines. In plain words: on average, the prediction was about 15 flights away from the truth." },
      { t: "p", c: "But a number like 47 cycles does not tell an engineer what to do. A red light does. So we added a three-level alert system: Normal, Warning and Critical. Each level comes with one clear action. This was the part our professors and classmates understood instantly, and it changed how I think about ML work. The model is the engine. The product is what people can act on." },
      { t: "p", c: "If I take this project further, I want to try a small Transformer and compare it fairly with the LSTM. I want the system to show uncertainty, so it can say \"I am not sure\". And I want to wrap it in a simple dashboard that a maintenance team could really use." },
    ],
  },
  {
    slug: "automating-facebook-business-with-n8n-and-llm",
    title: "Automating a Facebook business with n8n and an LLM",
    excerpt:
      "A streetwear brand was losing sales to slow replies. Here is how I built an assistant that answers fast and still hands real orders to a human.",
    date: "2026-11-10",
    readMin: 4,
    tag: "Automation",
    body: [
      { t: "p", c: "In Bangladesh, a lot of business happens inside Facebook Messenger. Spiros, a streetwear brand I work with, sells this way. The problem was not the product. It was time. The same questions came in all day: price, size, delivery. A slow reply often meant a lost sale." },
      { t: "p", c: "I first looked at paid chatbot tools. They worked, but they were expensive for a growing brand and sounded robotic. A custom flow with n8n was cheaper and could speak in the owner's own tone." },
      { t: "p", c: "The flow is simple. Every new message arrives in n8n through a Facebook webhook. An LLM reads it, decides if it is a question, an order or a complaint, and drafts a reply. It can only answer from a small sheet of prices and policies that the owner approved. Orders and complaints go straight to the owner with a one-line summary." },
      { t: "p", c: "The most important rule is that the bot must know when to stop and call a human. An assistant that invents a price is worse than no assistant. So anything unclear goes to the owner, and every reply is logged, so mistakes are easy to find and fix." },
      { t: "p", c: "Now simple questions get an answer in seconds, even at night. The owner spends time on real customers instead of copy-pasting the same message. And it runs at a very reasonable monthly cost." },
      { t: "p", c: "If you run a business on Facebook or Instagram and feel buried in messages, this kind of setup is often a weekend of work, not a big software project." },
    ],
  },
  {
    slug: "what-astronomy-taught-me-about-data",
    title: "What astronomy taught me about data",
    excerpt:
      "Before I trained neural networks, I searched telescope images for asteroids. The habits I learned there still shape how I build AI.",
    date: "2026-10-28",
    readMin: 3,
    tag: "Story",
    body: [
      { t: "p", c: "My first real dataset was the night sky. As a teenager in Dhaka I joined astronomy competitions, and in 2020 I won a gold medal at the International Astronomy and Astrophysics Competition. A year later I joined a NASA-partnered campaign to search for new asteroids." },
      { t: "p", c: "In asteroid search, you compare images of the same patch of sky taken minutes apart. Almost everything you see is noise: hot pixels, cosmic rays, satellites. The real asteroid is a tiny dot that moves in a straight line. Learning to ignore noise was my first lesson in data cleaning." },
      { t: "p", c: "A single image tells you nothing. The movement across several images tells you everything. Years later, the same idea is why I used an LSTM for jet engine data. The story is in the sequence." },
      { t: "p", c: "As content manager at the Bangladesh Astronomy Research Center, my job was to make hard ideas exciting for students. That is the same job I do now when I turn a model into a product: make the result clear enough to act on." },
      { t: "p", c: "Stars and sensors are not so different. Both are just signals waiting for someone patient enough to read them. That is also why the 3D scene on my home page is a neural network that looks like a constellation. It is where I started, and where I am going." },
    ],
  },
];
