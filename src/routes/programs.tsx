import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import {
  PageIntro,
  ProgramCards,
  SectionHeading,
  WhatsAppButton,
} from "@/components/site/site-components";
import {
  services,
  signaturePrograms,
  siteDetails,
  specializedSupport,
} from "@/lib/character-academy";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Program & Layanan | CHARACTER Academy" },
      { name: "description", content: "Jelajahi pelatihan perusahaan, pengembangan pemimpin, workshop self-development, program budaya, dan signature programs CHARACTER Academy." },
      { property: "og:title", content: "Program & Layanan | CHARACTER Academy" },
      { property: "og:description", content: "Program pembelajaran yang disesuaikan dengan kebutuhan individu dan organisasi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Program & Layanan"
        title="Ruang belajar yang relevan bagi manusia dan organisasi"
        description="Setiap program dimulai dari percakapan tentang kebutuhan, peserta, dan konteks kerja. Format serta investasi disepakati melalui konsultasi."
      />
      <section className="section-space">
        <div className="page-container">
          <div className="program-category-heading">
            <h2>Layanan utama</h2>
            <p>Pelatihan dan pengembangan sesuai konteks organisasi.</p>
          </div>
          <div className="service-catalog-grid">
            {services.map((service) => (
              <article className="service-detail-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="program-meta">
                  <small><strong>Target peserta:</strong> {service.audience}</small>
                  <small><strong>Durasi:</strong> {service.duration}</small>
                  <small><strong>Format:</strong> {service.format}</small>
                  <small><strong>Investasi:</strong> {siteDetails.investmentPlaceholder}</small>
                </div>
                <WhatsAppButton
                  className="program-cta"
                  message={`Halo CHARACTER Academy, saya ingin berkonsultasi tentang layanan ${service.title}.`}
                >
                  Konsultasi Program via WhatsApp <ArrowRight aria-hidden="true" />
                </WhatsAppButton>
              </article>
            ))}
          </div>

          <div className="program-category-heading">
            <h2>{specializedSupport.title}</h2>
            <p>Dukungan individual yang rahasia dan berbasis perjanjian.</p>
          </div>
          <article className="service-detail-card">
            <h3>Emotional Regulation & Performance Support</h3>
            <p>{specializedSupport.description}</p>
            <div className="program-meta">
              <small><strong>Target peserta:</strong> {specializedSupport.audience}</small>
              <small><strong>Durasi:</strong> {specializedSupport.duration}</small>
              <small><strong>Format:</strong> {specializedSupport.format}</small>
              <small><strong>Investasi:</strong> {siteDetails.investmentPlaceholder}</small>
            </div>
            <WhatsAppButton
              className="program-cta self-start"
              message="Halo CHARACTER Academy, saya ingin berkonsultasi secara rahasia tentang Specialized Individual Support Services."
            >
              Konsultasi layanan individual <ArrowRight aria-hidden="true" />
            </WhatsAppButton>
          </article>

          <div className="program-category-heading">
            <h2>Signature Programs</h2>
            <p>{signaturePrograms.length} program sebagai titik awal rancangan pembelajaran.</p>
          </div>
          <ProgramCards />
          <div className="mt-10 border-t border-border pt-8">
            <SectionHeading
              eyebrow="Dirancang bersama"
              title="Belum yakin program mana yang sesuai?"
              description="Ceritakan konteks tim, tujuan belajar, dan format yang sedang dipertimbangkan. Kami akan membahas langkah awal bersama Anda."
            />
            <WhatsAppButton
              className="mt-5 min-h-12 px-5"
              message="Halo CHARACTER Academy, saya ingin mendiskusikan kebutuhan program."
            >
              Mulai konsultasi <ArrowRight aria-hidden="true" />
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </>
  );
}
