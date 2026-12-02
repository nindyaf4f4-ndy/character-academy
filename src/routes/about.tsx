import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, TrainerCards, WhatsAppButton } from "@/components/site/site-components";
import { coreValues } from "@/lib/character-academy";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Tentang Kami | CHARACTER Academy" },
      { name: "description", content: "Kenali filosofi, visi, misi, nilai inti, dan lead trainers CHARACTER Academy." },
      { property: "og:title", content: "Tentang Kami | CHARACTER Academy" },
      { property: "og:description", content: "Mengenal pendekatan pengembangan manusia dan experiential learning CHARACTER Academy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Tentang CHARACTER Academy"
        title="Membangun manusia utuh, bukan hanya kompetensi kerja"
        description="Lembaga pelatihan dan pengembangan sumber daya manusia yang berfokus pada self-development, Emotional Intelligence, dan pembentukan karakter profesional."
      />
      <section className="section-space">
        <div className="page-container about-split">
          <div className="about-copy">
            <span className="section-kicker">Profil kami</span>
            <h2 className="mt-3 text-3xl font-semibold">Karakter yang tumbuh dalam keseharian kerja</h2>
            <p>
              CHARACTER Academy mendampingi perusahaan swasta, BUMN dan anak perusahaan, institusi
              pendidikan, organisasi profesional, tim HR/L&D, serta individu profesional dalam
              proses pengembangan diri dan karakter.
            </p>
            <p>
              Fokus kami mencakup kesadaran diri, kematangan emosional, resiliensi, integritas,
              kepemimpinan, dan keterampilan manusia yang membantu kerja bersama menjadi lebih bermakna.
            </p>
            <p>
              Program berangkat dari konteks peserta. Pengalaman kerja, refleksi, dan percakapan
              menjadi bagian penting agar pembelajaran terasa dekat dengan situasi yang benar-benar dihadapi.
            </p>
          </div>
          <div className="about-highlight">
            <h2>Filosofi Experiential Learning</h2>
            <p className="leading-7 text-muted-foreground">
              Pengalaman nyata membuka ruang untuk melihat pola diri dan hubungan kerja. Refleksi
              mendalam membantu peserta memahami pengalaman tersebut, lalu menerjemahkan konsep
              menjadi pilihan yang bisa diterapkan langsung di dunia kerja.
            </p>
            <div className="mt-5 grid gap-3">
              {[
                "Mengalami situasi dan tantangan yang relevan",
                "Merefleksikan respons, asumsi, dan dampaknya",
                "Menghubungkan pembelajaran dengan tindakan berikutnya",
              ].map((item) => (
                <div className="flex items-start gap-2 text-sm leading-6" key={item}>
                  <Check className="mt-1 shrink-0 text-brand-sky" aria-hidden="true" />{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space muted-band">
        <div className="page-container">
          <div className="about-split">
            <div>
              <span className="section-kicker">Arah kami</span>
              <h2 className="mt-3 text-3xl font-semibold">Visi</h2>
              <p className="leading-8 text-muted-foreground">
                Membangun manusia yang utuh dan karakter profesional yang mendukung kinerja berkelanjutan.
              </p>
            </div>
            <div>
              <span className="section-kicker">Langkah kami</span>
              <h2 className="mt-3 text-3xl font-semibold">Misi</h2>
              <p className="leading-8 text-muted-foreground">
                Menghadirkan ruang belajar yang menguatkan self-awareness, Emotional Intelligence,
                resiliensi, dan integritas melalui pengalaman serta refleksi yang terhubung dengan konteks kerja.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <span className="section-kicker">Nilai inti</span>
            <h2 className="mt-3 text-3xl font-semibold">Prinsip dalam proses belajar</h2>
            <div className="value-grid">
              {coreValues.map((value) => (
                <article className="value-card" key={value.title}>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-container">
          <span className="section-kicker">Lead Trainers</span>
          <h2 className="mt-3 text-3xl font-semibold">Perspektif yang mendampingi proses</h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Profil ringkas para pembimbing yang memadukan perspektif pengembangan diri, pendidikan, kehidupan, dan relasi.
          </p>
          <TrainerCards />
          <div className="mt-10 flex flex-wrap gap-3">
            <WhatsAppButton message="Halo CHARACTER Academy, saya ingin mengenal lebih lanjut pendekatan dan program Anda." className="min-h-12 px-5">
              Kenali program kami <ArrowRight aria-hidden="true" />
            </WhatsAppButton>
            <Button asChild variant="outline" className="min-h-12 px-5">
              <Link to="/contact">Hubungi CHARACTER Academy</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}