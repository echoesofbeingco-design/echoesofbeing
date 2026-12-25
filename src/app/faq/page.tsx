import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionBg from "@/components/SectionBg";
import FAQSection from "@/components/FAQSection";
import { bookingFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Booking, payment, cancellations, confidentiality and how online counselling sessions work at Echoes of Being.",
  alternates: { canonical: "https://www.echoesofbeing.co.in/faq" },
  openGraph: {
    title: "Frequently Asked Questions | Echoes of Being",
    description:
      "Booking, payment, cancellations, confidentiality and how online counselling sessions work at Echoes of Being.",
    type: "website",
  },
};

export default function FAQPage() {
  return (
    <>
      {/* ──────────  Header  ────────── */}
      <section className="relative isolate overflow-hidden border-b border-border py-20 md:py-28">
        <SectionBg variant="sage" />
        <span
          aria-hidden
          className="ghost-heading absolute top-0 left-1/2 -translate-x-1/2 text-[24vw] md:text-[16vw] whitespace-nowrap"
        >
          FAQ
        </span>
        <Reveal className="relative max-w-3xl mx-auto px-6 text-center">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 block mb-5">
            Good to know
          </span>
          <h1 className="display text-4xl md:text-6xl mb-6">
            Frequently asked questions
          </h1>
          <p className="text-muted max-w-xl mx-auto">
            How booking, payment, cancellations and sessions work. If your
            question isn&apos;t here, you&apos;re welcome to email{" "}
            <a
              href="mailto:echoesofbeing.co@gmail.com"
              className="text-sage-600 underline hover:text-sage-700"
            >
              echoesofbeing.co@gmail.com
            </a>
            .
          </p>
        </Reveal>
      </section>

      {/* ──────────  Booking & session questions (carries the schema)  ────────── */}
      <FAQSection
        items={bookingFaqs}
        eyebrow="Booking & sessions"
        title="Booking, payment and sessions"
      />

      {/* ──────────  CTA  ────────── */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Link href="/book" className="btn-pill">
            Book a session
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
