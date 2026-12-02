import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CheckCircle2, Clock3, Globe2, MapPin, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PageIntro } from "@/components/site/site-components";
import { createWhatsAppUrl, signaturePrograms, siteDetails } from "@/lib/character-academy";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontak | Konsultasi CHARACTER Academy" },
      { name: "description", content: "Hubungi CHARACTER Academy untuk berkonsultasi tentang pelatihan perusahaan, program pengembangan, atau dukungan individual." },
      { property: "og:title", content: "Kontak | Konsultasi CHARACTER Academy" },
      { property: "og:description", content: "Mulai percakapan tentang kebutuhan program atau dukungan individual." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Masukkan nama minimal 2 karakter.").max(100, "Nama maksimal 100 karakter."),
  email: z.string().trim().email("Masukkan alamat email yang valid.").max(254, "Email maksimal 254 karakter."),
  organization: z.string().trim().max(120, "Nama organisasi maksimal 120 karakter."),
  program: z.string().trim().max(120, "Pilihan program maksimal 120 karakter."),
  message: z.string().trim().min(10, "Ceritakan kebutuhan Anda minimal 10 karakter.").max(1000, "Pesan maksimal 1.000 karakter."),
});

type InquiryValues = z.infer<typeof inquirySchema>;

const initialValues: InquiryValues = {
  name: "",
  email: "",
  organization: "",
  program: "",
  message: "",
};

function ContactPage() {
  const [values, setValues] = useState<InquiryValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof InquiryValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = inquirySchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Partial<Record<keyof InquiryValues, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in initialValues) {
          nextErrors[field as keyof InquiryValues] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const message = [
      "Halo CHARACTER Academy, saya ingin berkonsultasi.",
      `Nama: ${result.data.name}`,
      `Email: ${result.data.email}`,
      result.data.organization ? `Organisasi: ${result.data.organization}` : "",
      result.data.program ? `Minat program: ${result.data.program}` : "",
      `Kebutuhan: ${result.data.message}`,
    ].filter(Boolean).join("\n");

    window.open(createWhatsAppUrl(siteDetails.phones[0].digits, message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <>
      <PageIntro
        eyebrow="Kontak"
        title="Mari mulai dengan percakapan"
        description="Ceritakan kebutuhan organisasi atau dukungan individual Anda. Kami akan membahas konteks dan langkah berikutnya bersama."
      />
      <section className="section-space">
        <div className="page-container contact-layout">
          <div className="contact-details">
            <h2>Informasi kontak</h2>
            <p>Untuk konsultasi dan penjadwalan program, hubungi kami melalui WhatsApp atau kirimkan inquiry berikut.</p>
            <div className="contact-methods">
              {siteDetails.phones.map((phone, index) => (
                <a className="contact-method" href={createWhatsAppUrl(phone.digits, "Halo CHARACTER Academy, saya ingin berkonsultasi.")} target="_blank" rel="noreferrer" key={phone.digits}>
                  <MessageCircle aria-hidden="true" />
                  <div>
                    <strong>WhatsApp {index === 0 ? "1" : "2"}</strong>
                    <span>{phone.display}</span>
                  </div>
                </a>
              ))}
              <div className="contact-method">
                <MapPin aria-hidden="true" />
                <div><strong>Alamat & lokasi</strong><span>{siteDetails.officeAddress} {siteDetails.location}</span></div>
              </div>
              <div className="contact-method">
                <Clock3 aria-hidden="true" />
                <div><strong>Jam operasional</strong><span>{siteDetails.officeHours}</span></div>
              </div>
              <a className="contact-method" href={`https://${siteDetails.website}`} target="_blank" rel="noreferrer">
                <Globe2 aria-hidden="true" />
                <div><strong>Situs</strong><span>{siteDetails.website}</span></div>
              </a>
            </div>
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
            <h2>Kirim inquiry</h2>
            <p>Formulir ini menyiapkan pesan untuk dikirim melalui WhatsApp Anda.</p>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="inquiry-name">Nama lengkap</label>
                <Input id="inquiry-name" name="name" autoComplete="name" required maxLength={100} value={values.name} onChange={(event) => updateField("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "error-name" : undefined} />
                {errors.name ? <span id="error-name" className="form-error">{errors.name}</span> : null}
              </div>
              <div className="form-field">
                <label htmlFor="inquiry-email">Email</label>
                <Input id="inquiry-email" name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={(event) => updateField("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "error-email" : undefined} />
                {errors.email ? <span id="error-email" className="form-error">{errors.email}</span> : null}
              </div>
              <div className="form-field">
                <label htmlFor="inquiry-organization">Organisasi <span className="text-muted-foreground">(opsional)</span></label>
                <Input id="inquiry-organization" name="organization" autoComplete="organization" maxLength={120} value={values.organization} onChange={(event) => updateField("organization", event.target.value)} aria-invalid={Boolean(errors.organization)} aria-describedby={errors.organization ? "error-organization" : undefined} />
                {errors.organization ? <span id="error-organization" className="form-error">{errors.organization}</span> : null}
              </div>
              <div className="form-field">
                <label htmlFor="inquiry-program">Minat program <span className="text-muted-foreground">(opsional)</span></label>
                <select id="inquiry-program" name="program" className="rounded-md border border-input bg-background px-3 text-sm text-foreground" value={values.program} onChange={(event) => updateField("program", event.target.value)} aria-invalid={Boolean(errors.program)} aria-describedby={errors.program ? "error-program" : undefined}>
                  <option value="">Pilih program</option>
                  {signaturePrograms.map((program) => <option value={program.name} key={program.name}>{program.name}</option>)}
                  <option value="Corporate Training">Corporate Training</option>
                  <option value="Specialized Individual Support Services">Specialized Individual Support Services</option>
                </select>
                {errors.program ? <span id="error-program" className="form-error">{errors.program}</span> : null}
              </div>
              <div className="form-field form-field-full">
                <label htmlFor="inquiry-message">Apa yang ingin dibicarakan?</label>
                <Textarea id="inquiry-message" name="message" required minLength={10} maxLength={1000} value={values.message} onChange={(event) => updateField("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "error-message" : undefined} />
                {errors.message ? <span id="error-message" className="form-error">{errors.message}</span> : null}
              </div>
            </div>
            <Button type="submit" className="form-submit w-full">
              Siapkan pesan WhatsApp <MessageCircle aria-hidden="true" />
            </Button>
            {submitted ? (
              <p className="form-success" role="status"><CheckCircle2 aria-hidden="true" /> Pesan telah disiapkan. Lanjutkan pengiriman di WhatsApp.</p>
            ) : null}
          </form>
        </div>
      </section>
    </>
  );
}