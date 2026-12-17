export const identity = {
  name: 'Risas Daud Ibrahim',
  phone: '62895335826505',
  email: 'daudibrahim12390@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/risasdi/',
  cv: '/CV-Risas-Daud-Ibrahim.pdf',
  project: 'Nusantara Indah Property',
  domain: 'nusantaraindahproperty.my.id',
  role: { web: 'Web Developer', ai: 'AI Product', builder: 'Builder' },
  builder: 'UTM & WA Lead Link Builder',
  credit: 'Built with Astro',
};

export const samples = {
  url: 'https://' + identity.domain,
  source: 'instagram',
  medium: 'cpc',
  campaign: 'open_house',
  phone: '0895-3358-26505',
};

const property = {
  role: 'Digital Marketing & Full-Stack Web Developer',
  company: identity.project,
  city: 'Bandung',
};
const sig = {
  role: 'Web Developer Intern (Backend)',
  company: 'PT Semen Indonesia (Persero) Tbk (SIG)',
  city: 'Tuban',
};
const utsg = {
  role: 'IT Support Intern',
  company: 'PT United Tractors Semen Gresik',
  city: 'Tuban',
};
const iris = {
  name: 'IRIS Official',
  domain: 'irisofc.my.id',
  role: 'Backend Developer',
};

const propertyPeriod = {
  en: 'June 2026 – December 2026',
  id: 'Juni 2026 – Desember 2026',
};

function credentials(degree: string, dates: [string, string, string]) {
  return [
    { name: degree, issuer: 'Telkom University · Bandung', date: '2021–2026' },
    { name: 'Laravel & MySQL Certification', issuer: 'BNSP', date: dates[0] },
    { name: 'JFO Java Foundations Learner', issuer: 'Oracle Academy', date: dates[1] },
    { name: 'MikroTik Certified Network Associate (MTCNA)', issuer: 'MikroTik', date: dates[2] },
  ];
}

function capabilities(funnel: string) {
  return [
    ['Web & Frontend', 'Astro, Next.js, React, WordPress, Tailwind CSS · HTML5, CSS3, JavaScript, TypeScript, Technical SEO, i18n'],
    ['Backend & Database', 'Laravel, Supabase, PostgreSQL, MySQL, REST API, Cloudflare R2 · PHP, SQL, Python, Java, Rust'],
    ['Growth & Tracking', `Meta Ads, Meta Pixel, UTM Attribution, ${funnel}, A/B Testing, WhatsApp Lead Automation`],
    ['AI & Automation', 'RAG, Prompt & Context Engineering, AI Chatbots, AI Agents & API Orchestration, Vibe Coding (MCP), CRM Automation'],
  ];
}

const common = {
  propertyRole: property.role,
  status: 'Bandung · Full-Time WFO',
  sections: ['Case Study', 'Mini-App', 'About', 'Contact'],
  capabilities: 'Capabilities',
  summary: 'Capabilities & Experience',
  profileLabel: 'Profile & Approach',
  workLabel: 'Work Experience',
  profile: 'Profile',
  menu: 'Menu',
  language: 'Language',
  nav: 'Main navigation',
  skip: 'Skip to content',
  email: 'Email',
  copyEmail: 'Copy email', emailCopied: 'Email copied!', openMail: 'Open Mail',
  copyError: 'Copy manually',
  wa: 'WhatsApp',
};

const builder = {
  web: 'Web UTM Link', wa: 'WA Lead Link', source: 'Source', medium: 'Medium',
  campaign: 'Campaign', copy: 'Copy Link', test: 'Test Link', preview: 'Live preview URL',
};

const en = {
  ...common,
  seo: {
    home: {
      title: 'Risas Daud Ibrahim — Web Developer & AI Product Builder',
      description: 'Explore the work of Risas Daud Ibrahim, a Bandung-based developer building websites and AI products for digital marketing teams.',
    },
    'case-study': {
      title: 'Nusantara Indah Property Case Study — Risas Daud Ibrahim',
      description: 'How I built a property website with a 24/7 AI chatbot, tested landing pages for Meta Ads and developed the backend for IRIS Official.',
    },
    'mini-app': {
      title: 'UTM & WhatsApp Lead Link Builder — Risas Daud Ibrahim',
      description: 'Build a campaign URL with UTM tags or create a WhatsApp link with a prefilled message. Preview, test and copy your link in the browser.',
    },
    about: {
      title: 'About Risas Daud Ibrahim — Approach & Work Experience',
      description: 'Explore my work in full-stack development, digital marketing and AI in Bandung, review my education and certifications or download my CV.',
    },
  },
  back: 'Back to Home',
  caseCta: 'Read the Full Case Study',
  demoCta: 'Try the Interactive Tool',
  aboutCta: 'Explore My Approach & Experience',
  propertyPeriod: propertyPeriod.en,
  caseSummary: 'I built the property site in Next.js, managed Meta Ads and ran A/B tests on the landing page. A RAG-based AI chatbot answers buyer questions and qualifies leads 24/7.',
  guide: 'Quick guide',
  steps: [
    'For a web campaign, enter the landing page URL and use the same source, medium and campaign names as in your ad plan.',
    'For WhatsApp, enter the sales number and a greeting that mentions the property or offer in the ad.',
    'Use Test Link to check the destination and message. Copy the link into your ad once both are correct.',
  ],
  aboutTitle: 'About & Experience',
  experienceTitle: 'Work Experience',
  approach: 'I’m Risas Daud Ibrahim, a full-stack web developer and digital marketer based in Bandung. My background in paid ads shapes how I build websites, from the promise in an ad to the first message a buyer sends.',
  principles: [
    ['Conversion-first', 'I start with the action a customer should take. Then I work back through the sales funnel to align the landing page with the ad and decide what to measure.'],
    ['Pragmatic engineering', 'I choose Astro, Next.js, WordPress, Laravel, Java or Rust based on the work at hand. I use AI and vibe coding to prototype quickly, then review and test the code before release.'],
  ],
  download: 'Download CV',
  credentialsTitle: 'Education & Certifications',
  credentials: credentials('Bachelor of Information Systems (S.Kom.)', ['Aug 2024', 'Jan 2023', 'Apr 2021']),
  experience: [
    {
      ...property,
      period: propertyPeriod.en,
      summary: 'I built the property website in Next.js, managed Meta Ads and ran A/B tests on the landing page. I connected Meta Pixel and UTM tags to the WhatsApp enquiry flow and built a 24/7 AI chatbot to answer questions and qualify leads.',
    },
    {
      ...sig,
      period: 'June 2024 – September 2024',
      summary: 'I developed backend services with Laravel and MySQL. I built an employee attendance app that synced records directly from fingerprint scanners.',
    },
    {
      ...utsg,
      period: 'July 2019 – September 2019',
      summary: 'I maintained office computers and diagnosed hardware, operating system and network issues. I also helped the IT team monitor server uptime and manage network cabling.',
    },
  ],
  bio: 'With a background in digital marketing and paid ads, I build websites and AI products that turn clicks into conversations on WhatsApp.',
  mobileBio: 'With a background in digital marketing and paid ads, I build websites and AI products that turn clicks into conversations.',
  read: 'View Case Study', chat: 'Chat on WhatsApp',
  greeting: 'Hi Risas, I saw your portfolio and would like to discuss a project. Are you available?',
  alt: 'Nusantara Indah Property homepage with a featured Bandung home and mortgage calculator',
  metadata: [
    ['Role', property.role], ['Period', propertyPeriod.en], ['Framework', 'Next.js'],
    ['Tracking', 'Meta Pixel'], ['Attribution', 'UTM'], ['Conversion', 'Form to WhatsApp'],
  ],
  story: [
    ['From ad to WhatsApp', 'I built the site with Next.js and Tailwind CSS. UTM tags identify the campaign behind each visit, while Meta Pixel tracks page views and clicks. A form routes buyer enquiries to the sales team on WhatsApp.'],
    ['24/7 AI chatbot', 'I built and integrated an AI chatbot using retrieval-augmented generation (RAG). I used prompt and context engineering and API orchestration to retrieve current property details, answer questions and automatically qualify leads based on buyer preferences.'],
    ['Meta Ads & A/B testing', 'I managed Meta Ads campaigns and tracked the path from an ad click to a WhatsApp enquiry. I ran A/B tests on landing page elements to find ways to attract more leads at a lower cost per acquisition.'],
  ],
  selected: {
    ...iris,
    label: 'Selected Project 02',
    alt: 'IRIS Official homepage featuring the #GEMINTANG banner for the Nur Intan fan community',
    metadata: [
      ['Role', iris.role], ['Period', 'April – August 2026'], ['Framework', 'Next.js'],
      ['Database', 'Supabase & PostgreSQL'], ['Architecture', 'REST API'], ['Storage', 'Cloudflare R2'],
    ],
    story: [
      ['Architecture & REST API', 'I designed the backend and built REST API endpoints with Next.js and Supabase to serve event schedules, performance maps, news recaps and organisation profiles.'],
      ['Database & Registration', 'I designed the PostgreSQL schema and built secure endpoints to handle member registration and serve structured community data.'],
      ['Cloudflare R2 & Media', 'I integrated Cloudflare R2 object storage to host static assets and deliver media quickly while keeping costs down.'],
    ],
  },
  demo: {
    ...builder,
    intro: 'I built this demo with AI-assisted vibe coding. Tag a URL to track ad campaigns or create a WhatsApp link with a message ready to send.',
    type: 'Link type', url: 'Destination URL', phone: 'WhatsApp number', message: 'Default message',
    example: 'Hi, I’m interested in the property. Could we arrange a viewing?',
    copied: 'Copied!', failed: 'Select and copy the link manually.',
    invalidUrl: 'Enter a valid website address.', invalidPhone: 'Enter a valid phone number, including the country code or starting with 08.',
  },
  skills: capabilities('Funnel Analysis'),
  invitation: 'Let’s work together.',
};

const id: typeof en = {
  ...common,
  copyEmail: 'Salin email', emailCopied: 'Email tersalin!', openMail: 'Buka Mail',
  copyError: 'Salin manual',
  language: 'Bahasa', nav: 'Navigasi utama', skip: 'Lewati ke konten',
  seo: {
    home: {
      title: 'Risas Daud Ibrahim — Pengembang Web & Produk AI di Bandung',
      description: 'Portofolio Risas Daud Ibrahim. Jelajahi studi kasus pemasaran properti, alat pembuat tautan iklan, dan pengalaman saya membangun web dan produk AI.',
    },
    'case-study': {
      title: 'Studi Kasus Nusantara Indah Property — Risas Daud Ibrahim',
      description: 'Cara saya membangun situs properti dengan chatbot AI 24/7, menguji landing page untuk Meta Ads, dan mengembangkan backend IRIS Official.',
    },
    'mini-app': {
      title: 'Pembuat Tautan UTM & WhatsApp — Risas Daud Ibrahim',
      description: 'Buat tautan kampanye dengan parameter UTM atau tautan WhatsApp berisi pesan pembuka. Periksa dan salin hasilnya langsung di browser.',
    },
    about: {
      title: 'Tentang Risas Daud Ibrahim — Pendekatan & Pengalaman Kerja',
      description: 'Kenali pengalaman saya dalam pengembangan web, digital marketing, dan AI. Lihat riwayat pendidikan, sertifikasi, dan unduh CV saya.',
    },
  },
  back: 'Kembali ke Beranda',
  caseCta: 'Baca Studi Kasus Lengkap',
  demoCta: 'Coba Tool Interaktif',
  aboutCta: 'Lihat Pendekatan Kerja & Pengalaman',
  propertyPeriod: propertyPeriod.id,
  caseSummary: 'Saya membangun situs properti dengan Next.js, mengelola Meta Ads, dan melakukan A/B testing pada landing page. Chatbot AI berbasis RAG menjawab pertanyaan calon pembeli dan menyaring prospek 24/7.',
  guide: 'Cara Pakai Singkat',
  steps: [
    'Untuk kampanye web, isi URL tujuan. Samakan nama source, medium, dan campaign dengan yang digunakan di rencana iklan.',
    'Untuk WhatsApp, isi nomor tim sales dan pesan pembuka yang menyebut properti atau penawaran dalam iklan.',
    'Klik Test Link untuk memeriksa tujuan dan isi pesan. Setelah sesuai, salin tautan ke iklan Anda.',
  ],
  aboutTitle: 'Tentang Saya & Pengalaman',
  experienceTitle: 'Pengalaman Kerja',
  approach: 'Saya Risas Daud Ibrahim, pengembang web full-stack dan praktisi digital marketing di Bandung. Pengalaman mengelola iklan berbayar membentuk cara saya merancang web, dari janji di iklan hingga pesan pertama calon pembeli.',
  principles: [
    ['Conversion-first', 'Saya mulai dari tindakan yang diharapkan dari calon pelanggan. Dari sana saya menelusuri funnel penjualan, menyelaraskan landing page dengan iklan, dan menentukan apa yang perlu diukur.'],
    ['Pragmatic engineering', 'Saya memilih Astro, Next.js, WordPress, Laravel, Java, atau Rust sesuai kebutuhan. AI dan vibe coding mempercepat pembuatan prototipe, lalu saya meninjau dan menguji kode sebelum rilis.'],
  ],
  download: 'Unduh CV',
  credentialsTitle: 'Pendidikan & Sertifikasi',
  credentials: credentials('Sarjana Sistem Informasi (S.Kom.)', ['Agu 2024', 'Jan 2023', 'Apr 2021']),
  experience: [
    {
      ...property,
      period: propertyPeriod.id,
      summary: 'Saya membangun situs properti dengan Next.js, mengelola Meta Ads, dan melakukan A/B testing pada landing page. Saya melacak asal prospek WhatsApp dengan Meta Pixel dan UTM serta membangun chatbot AI yang menjawab pertanyaan dan menyaring prospek 24/7.',
    },
    {
      ...sig,
      period: 'Juni 2024 – September 2024',
      summary: 'Saya mengembangkan layanan backend dengan Laravel dan MySQL. Saya juga membangun aplikasi web absensi karyawan yang menyinkronkan data langsung dari mesin pemindai sidik jari.',
    },
    {
      ...utsg,
      period: 'Juli 2019 – September 2019',
      summary: 'Saya merawat komputer kantor dan menangani gangguan perangkat keras, sistem operasi, serta jaringan. Saya juga membantu tim TI memantau ketersediaan server dan menata kabel jaringan.',
    },
  ],
  bio: 'Berlatar belakang digital marketing dan iklan, saya membangun web dan produk AI yang membantu tim mengubah klik iklan menjadi percakapan di WhatsApp.',
  mobileBio: 'Berlatar belakang digital marketing dan iklan, saya membangun web dan produk AI untuk mengubah klik menjadi percakapan.',
  read: 'Lihat Case Study', chat: 'Hubungi via WhatsApp',
  greeting: 'Halo Risas, saya sudah melihat portofolio Anda. Apakah Anda berkenan berdiskusi tentang sebuah proyek?',
  alt: 'Halaman utama Nusantara Indah Property dengan hunian unggulan di Bandung dan simulasi KPR',
  metadata: [
    ['Peran', property.role], ['Periode', propertyPeriod.id], ['Framework', 'Next.js'],
    ['Pelacakan', 'Meta Pixel'], ['Atribusi', 'UTM'], ['Konversi', 'Formulir ke WhatsApp'],
  ],
  story: [
    ['Dari iklan ke WhatsApp', 'Saya membangun situs dengan Next.js dan Tailwind CSS. Parameter UTM menandai sumber setiap kampanye, sedangkan Meta Pixel mencatat kunjungan dan klik. Formulir di situs meneruskan pertanyaan calon pembeli ke tim penjualan melalui WhatsApp.'],
    ['Chatbot AI 24/7', 'Saya membangun dan mengintegrasikan chatbot berbasis retrieval-augmented generation (RAG). Dengan rekayasa prompt dan konteks serta orkestrasi API, chatbot mengambil detail properti terkini, menjawab pertanyaan, dan menyaring prospek secara otomatis berdasarkan preferensi pembeli.'],
    ['Meta Ads & A/B testing', 'Saya mengelola kampanye Meta Ads dan menelusuri alur calon pembeli dari klik iklan hingga kontak lewat WhatsApp. Saya melakukan A/B testing pada elemen landing page untuk mencari cara mendapatkan lebih banyak prospek dengan biaya akuisisi lebih rendah.'],
  ],
  selected: {
    ...iris,
    label: 'Proyek Pilihan 02',
    alt: 'Beranda IRIS Official dengan banner #GEMINTANG untuk komunitas penggemar Nur Intan',
    metadata: [
      ['Peran', iris.role], ['Periode', 'April – Agustus 2026'], ['Framework', 'Next.js'],
      ['Database', 'Supabase & PostgreSQL'], ['Arsitektur', 'REST API'], ['Storage', 'Cloudflare R2'],
    ],
    story: [
      ['Arsitektur & REST API', 'Saya merancang arsitektur backend dan membangun endpoint REST API dengan Next.js dan Supabase untuk menyajikan jadwal kegiatan, peta penampilan, rekap berita, serta profil organisasi.'],
      ['Basis Data & Pendaftaran', 'Saya menyusun skema basis data PostgreSQL dan membangun endpoint yang aman untuk mengelola pendaftaran anggota serta menyajikan data komunitas secara terstruktur.'],
      ['Cloudflare R2 & Media', 'Saya mengintegrasikan penyimpanan objek Cloudflare R2 untuk menyimpan aset statis dan mendistribusikan media dengan cepat dan hemat biaya.'],
    ],
  },
  demo: {
    ...builder,
    intro: 'Demo interaktif hasil vibe coding — uji langsung untuk membuat link tracking iklan atau pesan leads WhatsApp.',
    type: 'Jenis tautan', url: 'URL tujuan', phone: 'Nomor WhatsApp', message: 'Pesan default',
    example: 'Halo, saya tertarik dengan properti ini. Apakah saya bisa menjadwalkan kunjungan?',
    copied: 'Tersalin!', failed: 'Pilih dan salin tautan secara manual.',
    invalidUrl: 'Masukkan alamat situs yang valid.', invalidPhone: 'Masukkan nomor yang valid dengan kode negara atau awalan 08.',
  },
  skills: capabilities('Analisis Funnel'),
  invitation: 'Mari bekerja sama.',
};

export const translations = { en, id };
export type Locale = keyof typeof translations;
export type Copy = typeof en;
