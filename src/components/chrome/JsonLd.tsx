import { site } from "@/content/site";
import { faq } from "@/content/apply";

/**
 * Structured data. Only claims that are true go in here — no aggregateRating,
 * no invented review counts.
 */
export default function JsonLd() {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${site.url}#org`,
      name: site.brand,
      url: site.url,
      description: site.description,
      sameAs: [site.youtube.url, site.discord.invite],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}#site`,
      name: site.brand,
      url: site.url,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}#org` },
    },
    {
      "@type": "VideoGame",
      "@id": `${site.url}#game`,
      name: site.brand,
      alternateName: site.universe,
      description: site.description,
      url: site.url,
      gamePlatform: `Minecraft ${site.server.edition} ${site.server.version}`,
      genre: ["Survival", "Multiplayer", "Roleplay", "Fantasy"],
      playMode: "MultiPlayer",
      publisher: { "@id": `${site.url}#org` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        description: "Free to join — application required",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}#faq`,
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
