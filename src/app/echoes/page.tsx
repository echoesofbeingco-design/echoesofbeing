import type { Metadata } from "next";
import { getPosts, getCategories } from "@/lib/sanity-queries";
import BlogListClient from "./BlogListClient";
import FAQSection from "@/components/FAQSection";
import { echoesFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Echoes",
  description:
    "A voice that stays. Honest reflections on the thoughts we replay, the feelings we don't always have words for, and the small things that shape how we see ourselves.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
  const category = params.category || "";
  const search = params.q || "";

  const [postsResult, categories] = await Promise.all([
    getPosts(page, 6, category || undefined, search || undefined),
    getCategories(),
  ]);

  return (
    <>
      <BlogListClient
        initialPosts={postsResult}
        categories={categories}
        initialSearch={search}
        initialCategory={category}
      />
      <FAQSection
        items={echoesFaqs}
        title="About the Echoes journal"
        className="border-t border-border"
      />
    </>
  );
}
