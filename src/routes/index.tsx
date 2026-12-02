import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3, MapPin, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ArticlePreviewByCategory,
  ProgramCards,
  SectionHeading,
  ServiceCards,
  TrainerCards,
  WhatsAppButton,
} from "@/components/site/site-components";
import {
  coreValues,
  createWhatsAppUrl,
  frequentlyAskedQuestions,
  siteDetails,
} from "@/lib/character-academy";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CHARACTER Academy | Where Self-Development Meets Character" },
      { name: "description", content: "Membangun manusia utuh melalui penguatan karakter profesional, kedewasaan emosional, dan kesadaran diri." },
      { property: "og:title", content: "CHARACTER Academy | Where Self-Development Meets Character" },
      { property: "og:description", content: "Membangun manusia utuh melalui penguatan karakter profesional, kedewasaan emosional, dan kesadaran diri." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="hero-section">
        <div className="page-container hero-layout">
          <div className="hero-copy">
            <span className="section-kicker">Pengembangan manusia dan organisasi</span>
            <h1>
              Where Self-Development Meets Character
              <span>— Membangun Manusia Utuh dan Kinerja Berkelanjutan</span>
            </h1>
            <p>
              Menguatkan karakter profesional, kedewasaan emosional, dan kesadaran diri untuk
              menghadirkan cara kerja yang lebih manusiawi dan berkelanjutan.
            </p>
            <div className="hero-actions">
              <WhatsAppButton message="Halo CHARACTER Academy, saya ingin berkonsultasi tentang program pengembangan diri dan karakter." className="min-h-12 px-5">
                Konsultasi via WhatsApp <MessageCircle aria-hidden="true" />
              </WhatsAppButton>
              <Button asChild variant="outline" className="min-h-12 px-5">
                <Link to="/programs">Lihat Program <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
          <figure className="hero-media">
            <img
              src="/images/character-workshop.jpg"
              alt="Fasilitator dan profesional berdiskusi dalam sesi refleksi kelompok di ruang kerja modern"
              fetchPriority="high"
            />
            <figcaption className="hero-image-caption"><span aria-hidden="true" />Belajar melalui pengalaman, refleksi, dan dialog.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-space muted-band">
        <div className="page-container">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="Layanan utama"
              title="Pengembangan yang berangkat dari manusia"
              description="Program untuk organisasi dan individu yang ingin mengembangkan karakter, kecerdasan emosional, dan relasi kerja."
            />
            <Button asChild variant="outline" className="min-h-11 shrink-0">
              <Link to="/programs">Jelajahi layanan <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section className="section-space">
        <div className="page-container">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="Signature Programs"
              title="Program yang dapat disesuaikan dengan kebutuhan"
              description="Lima titik awal percakapan untuk merancang pembelajaran yang relevan bagi individu maupun organisasi."
            />
            <Button asChild variant="outline" className="min-h-11 shrink-0">
              <Link to="/programs">Semua program <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <ProgramCards />
        </div>
      </section>

      <section className="section-space muted-band">
        <div className="page-container method-layout">
          <div className="method-panel">
            <span className="section-kicker">Cara kami belajar bersama</span>
            <h3>Experiential Learning</h3>
            <p>
              Pengalaman nyata menjadi titik berangkat. Melalui refleksi mendalam dan dialog,
              peserta menghubungkan konsep dengan situasi yang mereka hadapi sehari-hari di tempat kerja.
            </p>
            <div className="method-principles">
              <div><Check aria-hidden="true" /> Pengalaman yang relevan</div>
              <div><Check aria-hidden="true" /> Refleksi yang terarah</div>
              <div><Check aria-hidden="true" /> Penerapan dalam konteks kerja</div>
            </div>
          </div>
          <div>
            <div className="section-header-row">
              <SectionHeading
                eyebrow="Artikel & wawasan"
                title="Gagasan untuk dibawa ke ruang kerja"
                description="Bacaan reflektif tentang karakter, resiliensi, kinerja, dan relasi profesional."
              />
            </div>
            <ArticlePreviewByCategory />
            <Button asChild variant="outline" className="mt-5 min-h-11">
              <Link to="/insights">Jelajahi semua artikel <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-container">
          <SectionHeading
            eyebrow="Nilai inti"
            title="Karakter sebagai dasar pertumbuhan"
            description="Nilai yang membingkai proses belajar dan cara kami memandang pengembangan profesional."
          />
          <div className="value-grid">
            {coreValues.map((value) => (
              <article className="value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Lead Trainers"
              title="Mendampingi proses belajar"
              description="Dua perspektif yang berangkat dari pengembangan diri, pendidikan, kehidupan, dan relasi."
            />
            <TrainerCards />
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Pertanyaan umum"
              title="Sebelum memulai percakapan"
              description="Mekanisme program dan dukungan dapat dibicarakan sesuai kebutuhan."
            />
            <div className="faq-list">
              {frequentlyAskedQuestions.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="contact-info-grid">
            {siteDetails.phones.map((phone) => (
              <div className="contact-info-item" key={phone.digits}>
                <MessageCircle aria-hidden="true" />
                <a href={createWhatsAppUrl(phone.digits, "Halo CHARACTER Academy, saya ingin berkonsultasi.")} target="_blank" rel="noreferrer">
                  {phone.display}
                </a>
              </div>
            ))}
            <div className="contact-info-item"><MapPin aria-hidden="true" /><span>{siteDetails.location}</span></div>
            <div className="contact-info-item"><Clock3 aria-hidden="true" /><span>{siteDetails.officeHours}</span></div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton message="Halo CHARACTER Academy, saya ingin berkonsultasi dan menjadwalkan program." className="min-h-12 px-5">
              Mulai konsultasi <MessageCircle aria-hidden="true" />
            </WhatsAppButton>
            <a className="text-link" href={`https://${siteDetails.website}`} target="_blank" rel="noreferrer">
              {siteDetails.website} <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
