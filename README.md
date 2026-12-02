# CHARACTER Academy

Website resmi **CHARACTER Academy** — Lembaga pelatihan dan pengembangan sumber daya manusia yang berfokus pada *self-development*, *Emotional Intelligence*, dan pembentukan karakter profesional.

- **URL Pratinjau**: https://character-growth-academy.lovable.app
- **Situs Resmi**: www.characteracademy.id
- **WhatsApp**: +62 888 0990 1661 / +62 812 935 8585

## 5 Halaman Utama:
1. **Beranda (`src/routes/index.tsx`)**: Hero, Kategori Layanan, Signature Programs, Experiential Learning, Lead Trainers, FAQ, Kontak WhatsApp.
2. **Program & Layanan (`src/routes/programs.tsx`)**: Katalog 4 Layanan Utama, Specialized Support, dan 5 Signature Programs.
3. **Artikel & Wawasan (`src/routes/insights.tsx`)**: 4 Kategori wawasan dengan filter interaktif.
4. **Tentang Kami (`src/routes/about.tsx`)**: Profil lembaga, Visi, Misi, Filosofi, 5 Nilai Inti, dan Profil Pembimbing.
5. **Kontak (`src/routes/contact.tsx`)**: Informasi kontak lengkap, jam operasional, dan form inquiry otomatis via WhatsApp.

## Panduan Konversi ke WordPress:
File struktur HTML/JSX dan data teks dapat dipetakan langsung oleh developer ke:
- `header.php` & `footer.php` dari `src/components/site/site-components.tsx`
- Template Halaman dari `src/routes/`
- Data konten lengkap terpusat di `src/lib/character-academy.ts`
- Styling warna dan typography di `src/styles.css`
