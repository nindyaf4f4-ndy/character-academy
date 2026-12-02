export const siteDetails = {
  name: "CHARACTER Academy",
  website: "www.characteracademy.id",
  officeAddress: "Alamat kantor resmi akan dilengkapi.",
  officeHours: "Jam operasional dapat dikonfirmasi saat konsultasi.",
  location: "Lokasi pertemuan menyesuaikan kebutuhan program.",
  investmentPlaceholder: "Investasi disesuaikan dengan kebutuhan dan format program.",
  phones: [
    { display: "+62 888 0990 1661", digits: "6288809901661" },
    { display: "+62 812 935 8585", digits: "628129358585" },
  ],
} as const;

export const navigationLinks = [
  { label: "Beranda", to: "/" },
  { label: "Program & Layanan", to: "/programs" },
  { label: "Artikel & Wawasan", to: "/insights" },
  { label: "Tentang Kami", to: "/about" },
  { label: "Kontak", to: "/contact" },
] as const;

export function createWhatsAppUrl(phoneDigits: string, message: string) {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const services = [
  {
    title: "Corporate Training",
    description:
      "Pembelajaran terarah untuk menguatkan kecerdasan emosional, komunikasi, dan karakter profesional dalam konteks kerja nyata.",
    audience: "Karyawan, supervisor, dan tim lintas fungsi",
    duration: "Dirancang berdasarkan tujuan dan kebutuhan organisasi",
    format: "In-house training · offline, online, atau hybrid",
    icon: "building",
  },
  {
    title: "Leader Development",
    description:
      "Ruang tumbuh bagi pemimpin yang ingin memimpin dengan kesadaran diri dan kedewasaan emosional.",
    audience: "Supervisor, manajemen, dan calon pemimpin",
    duration: "Disepakati sesuai cakupan pembelajaran",
    format: "In-house training · offline, online, atau hybrid",
    icon: "compass",
  },
  {
    title: "Self-Development Workshops",
    description:
      "Sesi interaktif untuk membaca pola diri, mengelola respons, dan melatih keterampilan manusia.",
    audience: "Individu profesional dan kelompok kerja",
    duration: "Workshop 2–4 jam atau sesuai kebutuhan",
    format: "Workshop · offline, online, atau hybrid",
    icon: "sparkles",
  },
  {
    title: "Culture & Values Programs",
    description:
      "Percakapan dan pengalaman bersama untuk menerjemahkan nilai organisasi menjadi perilaku sehari-hari.",
    audience: "Organisasi, HR, dan tim Learning & Development",
    duration: "Rangkaian program disepakati bersama",
    format: "In-house · offline, online, atau hybrid",
    icon: "layers",
  },
] as const;

export const specializedSupport = {
  title: "Specialized Individual Support Services",
  description:
    "Dukungan individual yang rahasia untuk Emotional Regulation & Performance Support. Clinical Hypnotherapy tersedia berdasarkan perjanjian atau rujukan.",
  audience: "Individu profesional",
  duration: "Berdasarkan konsultasi dan kesepakatan",
  format: "Sesi individual melalui konsultasi awal",
} as const;

export const signaturePrograms = [
  {
    name: "Core Self",
    subtitle: "Self-Development & Emotional Intelligence at Work",
    description:
      "Mengenali pola diri, memahami emosi, dan memilih respons yang lebih sadar di lingkungan kerja.",
    audience: "Karyawan, profesional, dan tim",
    duration: "Workshop 2–4 jam atau rancangan in-house sesuai kebutuhan",
    formats: ["In-house training · offline, online, atau hybrid", "Workshop 2–4 jam"],
  },
  {
    name: "Work Character",
    subtitle: "Building Professional Character & Human Skills",
    description:
      "Mengembangkan integritas, tanggung jawab, dan keterampilan manusia yang mendukung kolaborasi.",
    audience: "Karyawan, supervisor, dan organisasi",
    duration: "Workshop 2–4 jam atau rancangan in-house sesuai kebutuhan",
    formats: ["In-house training · offline, online, atau hybrid", "Workshop 2–4 jam"],
  },
  {
    name: "Emotional Leadership",
    subtitle: "Leading with Emotional Maturity",
    description:
      "Melatih kepemimpinan yang hadir, reflektif, dan matang dalam menghadapi dinamika tim.",
    audience: "Supervisor, manajemen, dan pemimpin tim",
    duration: "Workshop 2–4 jam atau rancangan in-house sesuai kebutuhan",
    formats: ["In-house training · offline, online, atau hybrid", "Workshop 2–4 jam"],
  },
  {
    name: "Resilient Mind",
    subtitle: "Mental Resilience & Stress Management",
    description:
      "Membangun cara pandang dan kebiasaan yang membantu profesional menghadapi tekanan dengan lebih terarah.",
    audience: "Karyawan, pemimpin, dan tim dengan ritme kerja dinamis",
    duration: "Workshop 2–4 jam atau rancangan in-house sesuai kebutuhan",
    formats: ["In-house training · offline, online, atau hybrid", "Workshop 2–4 jam"],
  },
  {
    name: "Character Culture",
    subtitle: "Building Values-Based Workplace Culture",
    description:
      "Menyelaraskan nilai dan perilaku agar budaya kerja tercermin dalam interaksi sehari-hari.",
    audience: "Organisasi, manajemen, dan tim HR/L&D",
    duration: "Workshop 2–4 jam atau rangkaian in-house sesuai kebutuhan",
    formats: ["In-house training · offline, online, atau hybrid", "Workshop 2–4 jam"],
  },
] as const;

export const insightCategories = [
  "Core Character",
  "Mindset & Resilience",
  "High Performance",
  "Leadership & Social",
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export const articles: {
  slug: string;
  title: string;
  category: InsightCategory;
  excerpt: string;
  readTime: string;
  paragraphs: string[];
  reflections: string[];
}[] = [
  {
    slug: "the-integrity-gap",
    title: "The Integrity Gap",
    category: "Core Character",
    excerpt: "Jarak antara nilai yang kita yakini dan tindakan yang kita pilih sering kali terlihat dalam keputusan kecil.",
    readTime: "5 menit baca",
    paragraphs: [
      "Integritas bukan hanya tentang keputusan besar. Ia tampak dalam hal-hal sederhana: bagaimana kita menyampaikan perkembangan pekerjaan, menjaga kesepakatan, dan mengakui bagian yang belum selesai.",
      "The integrity gap muncul ketika nilai yang kita ucapkan belum sepenuhnya hadir dalam kebiasaan. Mengamatinya tidak perlu dimulai dengan menyalahkan diri, melainkan dengan rasa ingin tahu: situasi apa yang membuat kita menjauh dari standar yang kita anggap penting?",
      "Kesadaran itu memberi ruang untuk memilih satu tindakan yang lebih selaras. Kepercayaan profesional bertumbuh melalui konsistensi yang dapat dilihat dan dirasakan orang lain.",
    ],
    reflections: [
      "Nilai profesional apa yang paling ingin Anda jaga minggu ini?",
      "Kapan tindakan Anda terasa kurang selaras dengan nilai tersebut?",
      "Apa satu langkah kecil yang dapat Anda lakukan berikutnya?",
    ],
  },
  {
    slug: "radical-honesty",
    title: "Radical Honesty",
    category: "Core Character",
    excerpt: "Kejujuran yang berani tetap membutuhkan empati, ketepatan waktu, dan tanggung jawab atas dampaknya.",
    readTime: "4 menit baca",
    paragraphs: [
      "Berbicara jujur bukan berarti mengatakan semuanya tanpa pertimbangan. Dalam relasi profesional, kejujuran yang membangun menggabungkan fakta, niat baik, dan perhatian terhadap waktu serta cara penyampaian.",
      "Sebelum memberi umpan balik, pisahkan pengamatan dari tafsir. Sampaikan dampak yang terlihat, lalu buka ruang untuk mendengar sudut pandang lain. Kejelasan dapat hadir tanpa merendahkan.",
      "Radical honesty yang matang membantu percakapan penting berlangsung lebih terbuka, sekaligus menjaga martabat orang-orang yang terlibat.",
    ],
    reflections: [
      "Percakapan apa yang sedang Anda tunda?",
      "Fakta apa yang dapat Anda sampaikan tanpa menambahkan asumsi?",
      "Bagaimana Anda dapat menjaga kejujuran sekaligus rasa hormat?",
    ],
  },
  {
    slug: "stoikisme-modern",
    title: "Stoikisme Modern",
    category: "Mindset & Resilience",
    excerpt: "Membedakan hal yang berada dalam kendali dari yang tidak dapat membantu kita merespons tekanan dengan lebih jernih.",
    readTime: "5 menit baca",
    paragraphs: [
      "Di tempat kerja, banyak hal tidak dapat kita atur: keputusan yang sudah dibuat, perubahan prioritas, atau respons orang lain. Namun, kita tetap memiliki ruang untuk memilih perhatian, sikap, dan tindakan berikutnya.",
      "Prinsip stoikisme dapat digunakan sebagai jeda refleksi, bukan sebagai tuntutan untuk menekan emosi. Mengakui kecewa atau cemas tetap penting; setelah itu, kita dapat bertanya: bagian mana yang dapat saya pengaruhi sekarang?",
      "Latihan ini mengarahkan energi dari kekhawatiran tanpa akhir menuju respons yang lebih disengaja.",
    ],
    reflections: [
      "Hal apa yang paling menyita perhatian Anda saat ini?",
      "Bagian mana yang berada dalam kendali Anda?",
      "Tindakan apa yang paling membantu untuk dilakukan hari ini?",
    ],
  },
  {
    slug: "antifragile-mindset",
    title: "Antifragile Mindset",
    category: "Mindset & Resilience",
    excerpt: "Belajar dari perubahan dan ketidakpastian tanpa menganggap tekanan sebagai sesuatu yang harus selalu dicari.",
    readTime: "6 menit baca",
    paragraphs: [
      "Ketahanan membantu kita bertahan ketika keadaan berubah. Sebuah antifragile mindset menambahkan pertanyaan lain: pelajaran apa yang bisa diambil dari gangguan yang sudah terjadi?",
      "Itu bukan ajakan untuk mencari tekanan atau mengabaikan batas pribadi. Pemulihan, dukungan, dan refleksi tetap dibutuhkan. Perubahan kecil yang dipelajari dengan aman dapat memperkuat cara kita bekerja.",
      "Mulailah dari pengalaman yang sudah berlalu: identifikasi asumsi yang perlu diperiksa, sumber dukungan yang tersedia, dan kebiasaan yang ingin dibawa ke situasi berikutnya.",
    ],
    reflections: [
      "Perubahan apa yang baru-baru ini mengganggu rencana Anda?",
      "Apa yang Anda pelajari tentang cara kerja dan batas diri?",
      "Dukungan apa yang akan Anda siapkan sebelum menghadapi situasi serupa?",
    ],
  },
  {
    slug: "growth-mindset-vs-fixed-mindset",
    title: "Growth Mindset vs. Fixed Mindset",
    category: "Mindset & Resilience",
    excerpt: "Mengenali kalimat dalam diri yang membatasi percobaan dan menggantinya dengan pertanyaan yang membuka proses belajar.",
    readTime: "5 menit baca",
    paragraphs: [
      "Fixed mindset sering terdengar seperti kesimpulan final: 'Saya memang tidak bisa.' Growth mindset tidak menyangkal kesulitan; ia menambahkan ruang untuk belajar, latihan, dan meminta umpan balik.",
      "Perubahan dapat dimulai dengan mengamati kata-kata yang kita gunakan setelah melakukan kesalahan. Mengganti 'Saya gagal' dengan 'Bagian mana yang belum saya pahami?' mengubah penilaian menjadi penyelidikan.",
      "Belajar tidak selalu berarti bergerak lebih cepat. Terkadang ia berarti memperjelas sasaran, meminta bantuan, atau memberi waktu untuk berlatih.",
    ],
    reflections: [
      "Area kerja apa yang sedang terasa sulit bagi Anda?",
      "Kesimpulan apa yang muncul tentang kemampuan diri?",
      "Pertanyaan belajar apa yang dapat menggantikan kesimpulan itu?",
    ],
  },
  {
    slug: "deep-work",
    title: "Deep Work",
    category: "High Performance",
    excerpt: "Menciptakan waktu fokus yang terlindungi agar pekerjaan penting mendapat perhatian yang utuh.",
    readTime: "4 menit baca",
    paragraphs: [
      "Pekerjaan yang membutuhkan pertimbangan mendalam sulit dilakukan ketika perhatian terus terpecah. Deep work dimulai dengan keputusan yang sederhana: menetapkan satu hasil yang jelas untuk satu rentang waktu yang realistis.",
      "Sebelum memulai, tutup gangguan yang tidak diperlukan dan tentukan kapan Anda akan memeriksa pesan kembali. Beri tahu rekan kerja jika ada waktu tertentu yang perlu Anda jaga.",
      "Fokus tidak mengharuskan kita bekerja tanpa jeda. Istirahat terencana membantu mempertahankan kualitas perhatian sepanjang hari.",
    ],
    reflections: [
      "Pekerjaan penting apa yang memerlukan perhatian utuh Anda?",
      "Gangguan apa yang paling mudah Anda ubah atau batasi?",
      "Kapan Anda akan meluangkan waktu fokus berikutnya?",
    ],
  },
  {
    slug: "manajemen-stres-untuk-high-performers",
    title: "Manajemen Stres untuk High-Performers",
    category: "High Performance",
    excerpt: "Mengenali sinyal beban kerja sejak awal dan merancang respons yang tetap manusiawi dan berkelanjutan.",
    readTime: "6 menit baca",
    paragraphs: [
      "Standar kerja yang tinggi dapat berjalan berdampingan dengan perhatian terhadap kondisi diri. Kesulitan muncul ketika tanda-tanda beban berlebih diabaikan terus-menerus.",
      "Perhatikan perubahan pada konsentrasi, pola istirahat, atau cara Anda merespons rekan kerja. Catatan singkat dapat membantu menemukan situasi yang berulang dan menentukan dukungan yang tepat.",
      "Mengelola stres dapat berarti menyusun ulang prioritas, berbicara dengan atasan, beristirahat, atau mencari dukungan profesional sesuai kebutuhan. Tidak semua hal harus diselesaikan sendiri.",
    ],
    reflections: [
      "Apa tanda awal stres yang paling sering Anda abaikan?",
      "Percakapan apa yang dapat membantu memperjelas prioritas?",
      "Dukungan atau jeda apa yang akan Anda izinkan untuk diri sendiri?",
    ],
  },
  {
    slug: "self-leadership",
    title: "Self-Leadership",
    category: "Leadership & Social",
    excerpt: "Sebelum memengaruhi arah tim, pemimpin dapat mengamati bagaimana dirinya mengelola perhatian, emosi, dan komitmen.",
    readTime: "5 menit baca",
    paragraphs: [
      "Self-leadership adalah praktik memimpin diri sendiri dalam pekerjaan sehari-hari. Ia meliputi kesadaran terhadap nilai, pengelolaan respons, dan konsistensi menjalankan komitmen.",
      "Saat menghadapi tekanan, seorang pemimpin dapat mengambil jeda singkat sebelum merespons, memperjelas keputusan yang harus dibuat, lalu berkomunikasi dengan tim secara terbuka tentang langkah berikutnya.",
      "Kepemimpinan diri bukan tentang selalu memiliki jawaban. Ia juga tampak dalam kemauan untuk belajar, mengakui keterbatasan, dan memperbaiki dampak tindakan.",
    ],
    reflections: [
      "Komitmen apa yang paling ingin Anda jaga dalam pekerjaan?",
      "Situasi apa yang paling sering menguji komitmen tersebut?",
      "Respons apa yang ingin Anda latih saat situasi itu muncul lagi?",
    ],
  },
  {
    slug: "komunikasi-asertif",
    title: "Komunikasi Asertif",
    category: "Leadership & Social",
    excerpt: "Menyampaikan kebutuhan dan batas dengan jelas, tanpa mengabaikan kebutuhan orang lain.",
    readTime: "4 menit baca",
    paragraphs: [
      "Komunikasi asertif berada di antara diam demi menghindari konflik dan berbicara dengan cara yang menyerang. Tujuannya adalah menyatakan kebutuhan secara jujur sambil tetap menghargai pihak lain.",
      "Salah satu cara praktis adalah menjelaskan situasi yang terlihat, dampaknya, lalu menyampaikan permintaan yang spesifik. Kalimat 'Saya perlu waktu sampai besok untuk meninjau ini dengan cermat' lebih jelas daripada diam atau menyetujui tanpa ruang.",
      "Asertif tidak menjamin semua orang sepakat. Namun, ia membuat percakapan lebih terang dan membuka peluang menemukan langkah bersama.",
    ],
    reflections: [
      "Kebutuhan apa yang perlu Anda sampaikan dengan lebih jelas?",
      "Fakta dan dampak apa yang dapat Anda jelaskan dengan tenang?",
      "Permintaan spesifik apa yang dapat membantu percakapan itu?",
    ],
  },
];

export const coreValues = [
  {
    title: "Character First",
    description: "Menempatkan karakter sebagai dasar pilihan dan tindakan profesional.",
  },
  {
    title: "Self-Awareness",
    description: "Mengenali pola diri, kekuatan, batas, dan dampak perilaku.",
  },
  {
    title: "Emotional Maturity",
    description: "Mengelola emosi dengan jernih dan merespons secara bertanggung jawab.",
  },
  {
    title: "Professional Integrity",
    description: "Menjaga keselarasan antara nilai, ucapan, dan tindakan kerja.",
  },
  {
    title: "Sustainable Growth",
    description: "Membangun pertumbuhan yang dapat dijalani secara konsisten.",
  },
] as const;

export const leadTrainers = [
  {
    name: "Jufri Anthony",
    role: "LifeDesigner Coach, CEO",
    description:
      "Membawa perspektif LifeDesign ke dalam percakapan tentang pengembangan diri dan karakter profesional.",
    initials: "JA",
  },
  {
    name: "Herawati Thahir",
    role: "Education, Life & Relationship Coach, Clinical Hypnotherapist",
    description:
      "Menghadirkan perspektif pendidikan, kehidupan, relasi, dan pendampingan individual dalam proses belajar.",
    initials: "HT",
  },
] as const;

export const frequentlyAskedQuestions = [
  {
    question: "Bagaimana proses merancang pelatihan untuk perusahaan?",
    answer:
      "Kami memulai dengan konsultasi kebutuhan, peserta, dan konteks organisasi. Rancangan, durasi, serta format dibahas bersama sebelum program dijadwalkan.",
  },
  {
    question: "Apakah program dapat diselenggarakan secara online atau hybrid?",
    answer:
      "Ya. Program dapat dibahas dalam format offline, online, atau hybrid sesuai kebutuhan dan kesepakatan bersama.",
  },
  {
    question: "Bagaimana memulai sesi dukungan individual?",
    answer:
      "Hubungi kami untuk percakapan awal yang rahasia. Kebutuhan, ruang lingkup dukungan, dan langkah berikutnya dibahas berdasarkan kesepakatan.",
  },
  {
    question: "Bagaimana layanan Clinical Hypnotherapy tersedia?",
    answer:
      "Clinical Hypnotherapy dilakukan berdasarkan perjanjian atau rujukan. Silakan berkonsultasi lebih dulu untuk membahas kesesuaian layanan.",
  },
] as const;