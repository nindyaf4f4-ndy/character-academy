import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Compass,
  Layers3,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  articles,
  createWhatsAppUrl,
  leadTrainers,
  navigationLinks,
  services,
  signaturePrograms,
  siteDetails,
  specializedSupport,
} from "@/lib/character-academy";

const serviceIcons = {
  building: Building2,
  compass: Compass,
  sparkles: Sparkles,
  layers: Layers3,
} as const;

export function BrandLockup() {
  return (
    <Link to="/" aria-label="CHARACTER Academy — Beranda" className="brand-lockup">
      <span className="brand-mark" aria-hidden="true">
        <Sparkles />
      </span>
      <span className="brand-name">
        CHARACTER
        <small>Academy</small>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const linkClass = (to: string) =>
    `site-nav-link${pathname === to || (to !== "/" && pathname.startsWith(`${to}/`)) ? " is-active" : ""}`;

  return (
    <header className="site-header">
      <div className="page-container">
        <div className="site-header-inner">
          <BrandLockup />
          <nav className="desktop-navigation" aria-label="Navigasi utama">
            {navigationLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={linkClass(item.to)}
                aria-current={pathname === item.to || (item.to !== "/" && pathname.startsWith(`${item.to}/`)) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button asChild className="header-cta-desktop min-h-11 px-4">
            <a href={createWhatsAppUrl(siteDetails.phones[0].digits, "Halo CHARACTER Academy, saya ingin berkonsultasi tentang program.")} target="_blank" rel="noreferrer">
              Konsultasi <MessageCircle aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mobile-menu-toggle min-h-11 min-w-11"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <nav
          id="mobile-site-navigation"
          className="mobile-navigation"
          data-open={menuOpen}
          aria-label="Navigasi utama"
        >
          {navigationLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass(item.to)}
              aria-current={pathname === item.to || (item.to !== "/" && pathname.startsWith(`${item.to}/`)) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="min-h-11 justify-start px-3">
            <a href={createWhatsAppUrl(siteDetails.phones[0].digits, "Halo CHARACTER Academy, saya ingin berkonsultasi tentang program.")} target="_blank" rel="noreferrer">
              Konsultasi via WhatsApp <MessageCircle aria-hidden="true" />
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-layout">
        <div>
          <BrandLockup />
          <p className="mt-3">Pengembangan manusia, karakter, dan kinerja berkelanjutan.</p>
        </div>
        <nav className="footer-links" aria-label="Navigasi footer">
          {navigationLinks.slice(1).map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p>{siteDetails.website}</p>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-kicker">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="page-container">
        <span className="section-kicker">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function WhatsAppButton({
  children,
  message,
  phoneDigits = siteDetails.phones[0].digits,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  message: string;
  phoneDigits?: string;
  variant?: "default" | "outline" | "secondary" | "ghost";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} className={className}>
      <a href={createWhatsAppUrl(phoneDigits, message)} target="_blank" rel="noreferrer">
        {children}
      </a>
    </Button>
  );
}

export function ServiceCards() {
  return (
    <>
      <div className="service-grid">
        {services.map((service) => {
          const Icon = serviceIcons[service.icon];
          return (
            <article key={service.title} className="service-card">
              <span className="service-icon" aria-hidden="true">
                <Icon />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-audience">{service.audience}</div>
            </article>
          );
        })}
      </div>
      <div className="support-strip">
        <div>
          <h3>{specializedSupport.title}</h3>
          <p>{specializedSupport.description}</p>
        </div>
        <Button asChild variant="outline" className="min-h-11 shrink-0">
          <Link to="/contact">Tanyakan layanan <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </div>
    </>
  );
}

export function ProgramCards({ limit }: { limit?: number }) {
  const listedPrograms = limit ? signaturePrograms.slice(0, limit) : signaturePrograms;

  return (
    <div className="program-grid">
      {listedPrograms.map((program, index) => (
        <article className="program-card" key={program.name}>
          <span className="program-index">SIGNATURE PROGRAM · 0{index + 1}</span>
          <h3>{program.name}</h3>
          <p className="program-subtitle">{program.subtitle}</p>
          <p className="program-description">{program.description}</p>
          <div className="program-meta">
            <small><strong>Peserta:</strong> {program.audience}</small>
            <small><strong>Durasi:</strong> {program.duration}</small>
            <div className="program-formats">
              {program.formats.map((format) => <span className="format-pill" key={format}>{format}</span>)}
            </div>
            <small><strong>Investasi:</strong> {siteDetails.investmentPlaceholder}</small>
          </div>
          <WhatsAppButton
            className="program-cta"
            message={`Halo CHARACTER Academy, saya ingin berkonsultasi tentang program ${program.name}.`}
          >
            Konsultasi Program <ArrowRight aria-hidden="true" />
          </WhatsAppButton>
        </article>
      ))}
    </div>
  );
}

export function ArticleCards({
  limit,
  items = articles,
}: {
  limit?: number;
  items?: typeof articles;
}) {
  const listedArticles = limit ? items.slice(0, limit) : items;

  return (
    <div className="article-grid">
      {listedArticles.map((article) => (
        <article className="article-card" key={article.slug}>
          <span className="article-category">{article.category}</span>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <Link className="text-link" to="/artikel/$slug" params={{ slug: article.slug }}>
            Baca artikel <ArrowRight aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function TrainerCards() {
  return (
    <div className="trainer-grid">
      {leadTrainers.map((trainer) => (
        <article className="trainer-card" key={trainer.name}>
          <span className="trainer-avatar" aria-hidden="true">{trainer.initials}</span>
          <div>
            <h3>{trainer.name}</h3>
            <p className="trainer-role">{trainer.role}</p>
            <p>{trainer.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ArticlePreviewByCategory() {
  const featuredArticles = ["the-integrity-gap", "stoikisme-modern", "deep-work", "self-leadership"]
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article) => article !== undefined);

  return (
    <div className="article-grid">
      {featuredArticles.map((article) => (
        <article className="article-card" key={article.slug}>
          <span className="article-category">{article.category}</span>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <Link className="text-link" to="/artikel/$slug" params={{ slug: article.slug }}>
            Baca artikel <ArrowRight aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}