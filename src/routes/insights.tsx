import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ArticleCards, PageIntro } from "@/components/site/site-components";
import { articles, insightCategories, type InsightCategory } from "@/lib/character-academy";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Artikel & Wawasan | CHARACTER Academy" },
      { name: "description", content: "Artikel reflektif tentang karakter inti, mindset, resiliensi, kinerja, kepemimpinan, dan relasi profesional." },
      { property: "og:title", content: "Artikel & Wawasan | CHARACTER Academy" },
      { property: "og:description", content: "Gagasan dan tugas refleksi untuk dibawa ke dalam kehidupan kerja." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState<InsightCategory | "Semua">("Semua");
  const filteredArticles = activeCategory === "Semua"
    ? articles
    : articles.filter((article) => article.category === activeCategory);

  return (
    <>
      <PageIntro
        eyebrow="Artikel & Wawasan"
        title="Gagasan untuk memahami diri dan cara kita bekerja"
        description="Bacaan singkat dengan pertanyaan refleksi tentang karakter, resiliensi, kinerja, dan relasi profesional."
      />
      <section className="section-space">
        <div className="page-container">
          <div className="article-filters" aria-label="Filter kategori artikel">
            <Button
              type="button"
              variant={activeCategory === "Semua" ? "default" : "outline"}
              className="min-h-11"
              aria-pressed={activeCategory === "Semua"}
              onClick={() => setActiveCategory("Semua")}
            >
              Semua
            </Button>
            {insightCategories.map((category) => (
              <Button
                key={category}
                type="button"
                variant={activeCategory === category ? "default" : "outline"}
                className="min-h-11"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          <p className="mb-5 text-sm text-muted-foreground" aria-live="polite">
            {filteredArticles.length} artikel · {activeCategory}
          </p>
          <ArticleCards items={filteredArticles} />
          <div className="mt-14 border-t border-border pt-8">
            <h2 className="text-2xl font-semibold">Bawa gagasan ini ke percakapan tim</h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">
              Diskusikan topik yang relevan untuk tim atau organisasi Anda bersama CHARACTER Academy.
            </p>
            <Button asChild className="mt-5 min-h-12 px-5">
              <Link to="/contact">Diskusi program <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
