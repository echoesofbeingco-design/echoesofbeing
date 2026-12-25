import type { FAQItem } from "@/data/faqs";
import FAQList from "@/components/FAQList";

/**
 * Accessible, SEO/AEO-friendly FAQ block.
 *
 * Two things matter for answer-engine optimisation and both are done here:
 *   1. The question/answer text is in the server-rendered HTML — the accordion
 *      (FAQList) is a client component, but Next renders its markup on the
 *      server too, so crawlers see every full answer, collapsed or not.
 *   2. A FAQPage JSON-LD block is emitted so Google AI Overviews, Perplexity,
 *      Bing and others can extract the Q&A as structured data. This stays in
 *      the server component so it is always in the initial HTML.
 *
 * Emit the schema on ONE indexable page per question set only — never on a
 * noindex or duplicated page — so pass `schema={false}` where the same copy is
 * shown somewhere that should not carry the structured data.
 */
export default function FAQSection({
  items,
  title = "Common questions",
  eyebrow = "Questions",
  schema = true,
  className = "",
}: {
  items: FAQItem[];
  title?: string;
  eyebrow?: string;
  schema?: boolean;
  className?: string;
}) {
  if (!items || items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className={`py-16 md:py-24 ${className}`}>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-10 md:mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 block mb-4">
            {eyebrow}
          </span>
          <h2 className="display text-3xl md:text-4xl">{title}</h2>
        </div>

        <FAQList items={items} />
      </div>
    </section>
  );
}
