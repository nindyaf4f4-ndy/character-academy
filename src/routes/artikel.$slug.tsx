import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/site/site-components";
import { articles } from "@/lib/character-academy";

export const Route = createFileRoute("/artikel/$slug")({
  head: ({ params }) => {
    const article = articles.find((item) => item.slug === params.slug);
    const title = article ? `${article.title} | Artikel CHARACTER Academy` : "Artikel tidak ditemukan | CHARACTER Academy";
    const description = article?.excerpt ?? "Artikel CHARACTER Academy tentang karakter dan pengembangan diri.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) throw notFound();

  return (
    <article className="section-space">
      <div className="page-container article-reader">
        <Button asChild variant="ghost" className="mb-8 min-h-11 px-2">
          <Link to="/insights"><ArrowLeft aria-hidden="true" /> Kembali ke artikel</Link>
        </Button>
        <span className="section-kicker">{article.category} · {article.readTime}</span>
        <h1>{article.title}</h1>
        <p className="article-lede">{article.excerpt}</p>
        <div className="article-reader-body">
          {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <section className="reflection-panel" aria-labelledby="reflection-heading">
          <h2 id="reflection-heading">Ruang refleksi</h2>
          <ol>
            {article.reflections.map((reflection) => <li key={reflection}>{reflection}</li>)}
          </ol>
        </section>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton message={`Halo CHARACTER Academy, saya ingin berdiskusi tentang artikel ${article.title} dan kemungkinan pembelajaran untuk tim.`} className="min-h-12 px-5">
            Diskusi pelatihan via WhatsApp <ArrowRight aria-hidden="true" />
          </WhatsAppButton>
          <Button asChild variant="outline" className="min-h-12 px-5">
            <Link to="/insights">Artikel lainnya</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
