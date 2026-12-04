import { site } from "@/lib/data";

/** Structured data (schema.org JSON-LD). Google reads this to understand who the
    site is about and what each page is. Nothing here is shown on the page. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the JSON can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

/** Who Amit is. Used once, site-wide, from the root layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: site.name,
      url: site.url,
      image: `${site.url}/img/og.jpg`,
      jobTitle: "AI Product Engineer",
      description:
        "AI product engineer and freelance web designer in Seoul. Builds machine learning products, AI automation and premium websites.",
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Seoul", addressCountry: "KR" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Sejong University", url: "https://en.sejong.ac.kr" },
      award: ["IAAC Gold Medal (International Astronomy and Astrophysics Competition)"],
      knowsAbout: [
        "Machine learning",
        "Deep learning",
        "Predictive maintenance",
        "AI automation",
        "Digital signal processing",
        "Next.js",
        "Web design",
      ],
      sameAs: [site.github, site.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
  ],
};
