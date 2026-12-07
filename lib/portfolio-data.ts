export type Language = "id" | "en";

export type BilingualText = {
  id: string;
  en: string;
};

export type ProjectCategory = "personal" | "academic" | "team";

export type PortfolioProject = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: BilingualText;
  role: BilingualText;
  contributions: BilingualText[];
  technologies: string[];
  status?: BilingualText;
  url?: string;
  image?: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "porto-taxi",
    title: "Porto Taxi Analytics Dashboard",
    category: "team",
    description: {
      id: "Dashboard analitik untuk menyajikan distribusi perjalanan taksi Porto, ringkasan statistik, hasil eksperimen machine learning, serta perbandingan performa database SQL dan NoSQL.",
      en: "An analytics dashboard presenting Porto taxi trip distributions, summary statistics, machine learning experiment results, and SQL versus NoSQL database performance.",
    },
    role: {
      id: "Pengembangan Dashboard",
      en: "Dashboard Development",
    },
    contributions: [
      { id: "Mengembangkan antarmuka dashboard untuk menyajikan informasi analitik.", en: "Developed the dashboard interface to present analytical insights." },
      { id: "Mengintegrasikan data dari database SQL dan NoSQL.", en: "Integrated data from SQL and NoSQL databases." },
      { id: "Membuat visualisasi grafik dan ringkasan statistik.", en: "Created charts and statistical summaries." },
      { id: "Menyajikan hasil eksperimen machine learning agar mudah dipahami.", en: "Presented machine learning experiment results in an accessible way." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MySQL", "MongoDB", "Recharts"],
    image: "/assets/projects/porto-taxi-dashboard.webp",
  },
  {
    id: "sdn-turi-2",
    title: "Website Profil SDN Turi 2",
    category: "team",
    description: {
      id: "Website informasi sekolah untuk membantu masyarakat mengenal profil SDN Turi 2, berita, prestasi, ekstrakurikuler, dan penerimaan peserta didik baru (PPDB).",
      en: "A school information website that helps the community explore SDN Turi 2, its news, achievements, extracurricular activities, and new student admissions.",
    },
    role: {
      id: "Frontend Developer",
      en: "Frontend Developer",
    },
    contributions: [
      { id: "Mengembangkan antarmuka website menggunakan React.", en: "Developed the website interface using React." },
      { id: "Membuat dan menyesuaikan komponen serta layout halaman.", en: "Created and adapted page components and layouts." },
      { id: "Mengatur tampilan agar responsif di berbagai ukuran perangkat.", en: "Made the interface responsive across device sizes." },
      { id: "Menyesuaikan visual website dengan kebutuhan sekolah.", en: "Adapted the website visuals to the school's needs." },
    ],
    technologies: ["React.js", "Vite", "JavaScript", "CSS"],
    image: "/assets/projects/sdn-turi-2-screenshot.webp",
  },
  {
    id: "fancost",
    title: "Fancost App",
    category: "personal",
    description: {
      id: "Aplikasi web untuk membantu mahasiswa dan penghuni kos mencatat pemasukan serta pengeluaran, lalu memantau kondisi keuangan sehari-hari.",
      en: "A web app that helps students and boarding-house residents track income and expenses and monitor their day-to-day finances.",
    },
    role: {
      id: "Proyek Personal",
      en: "Personal Project",
    },
    contributions: [
      { id: "Mengembangkan aplikasi secara mandiri dari rancangan antarmuka hingga fitur utama.", en: "Independently developed the app, from interface design through its core features." },
      { id: "Membuat dashboard dan fitur pencatatan pemasukan serta pengeluaran.", en: "Built the dashboard and income and expense tracking features." },
      { id: "Menyusun fitur agar transaksi lebih mudah dikelola.", en: "Organized features to make transactions easier to manage." },
      { id: "Menyempurnakan fitur aplikasi selama proses pengembangan.", en: "Refined app features throughout development." },
    ],
    technologies: ["Next.js", "React", "JavaScript"],
    image: "/assets/projects/fancost-screenshot.webp",
    status: {
      id: "Dalam pengembangan; UI dan fitur utama sudah berjalan.",
      en: "In development; the UI and core features are working.",
    },
  },
  {
    id: "coffee-shop-kalcer",
    title: "CoffeeShop Kalcer",
    category: "personal",
    description: {
      id: "Aplikasi pemesanan produk coffee shop berbasis mobile untuk melihat katalog menu, menambahkan produk ke keranjang, dan melakukan pemesanan.",
      en: "A mobile coffee shop ordering app for browsing the menu, adding products to a cart, and placing orders.",
    },
    role: {
      id: "Proyek Personal",
      en: "Personal Project",
    },
    contributions: [
      { id: "Mengembangkan aplikasi secara mandiri menggunakan Flutter.", en: "Independently developed the app using Flutter." },
      { id: "Membuat tampilan katalog dan daftar menu produk.", en: "Created the catalog and product menu screens." },
      { id: "Mengimplementasikan keranjang belanja dan alur pemesanan.", en: "Implemented the shopping cart and ordering flow." },
      { id: "Menyesuaikan antarmuka agar mudah digunakan.", en: "Refined the interface to make it easy to use." },
    ],
    technologies: ["Flutter", "Dart"],
    image: "/assets/projects/coffee-shop-kalcer-screenshot.webp",
  },
  {
    id: "sistem-pengaduan-warga",
    title: "Sistem Pengaduan Warga Berbasis SLA",
    category: "team",
    description: {
      id: "Aplikasi web untuk mengelola laporan warga dari pengajuan dan verifikasi hingga penugasan, pengerjaan, dan penyelesaian, dengan pemantauan Service Level Agreement (SLA).",
      en: "A web app for managing citizen reports from submission and verification through assignment and resolution, with Service Level Agreement (SLA) monitoring.",
    },
    role: {
      id: "Quality Assurance (QA)",
      en: "Quality Assurance (QA)",
    },
    contributions: [
      { id: "Menguji fitur dan alur pengelolaan pengaduan.", en: "Tested features and complaint-management workflows." },
      { id: "Memvalidasi perubahan status berdasarkan hak akses pengguna.", en: "Validated status changes against user permissions." },
      { id: "Menguji pemantauan dan eskalasi SLA.", en: "Tested SLA monitoring and escalation." },
      { id: "Melaporkan bug dan melakukan pengujian ulang setelah perbaikan.", en: "Reported bugs and retested fixes." },
    ],
    technologies: ["Next.js", "React", "JavaScript / TypeScript", "Supabase", "SQL"],
    image: "/assets/projects/sistem-pengaduan-warga-screenshot.webp",
  },
  {
    id: "nesafood",
    title: "NesaFood",
    category: "team",
    description: {
      id: "Platform pemesanan makanan berbasis web untuk membantu mahasiswa dan civitas akademika melihat menu serta memesan makanan di lingkungan kampus.",
      en: "A web-based food ordering platform that helps students and campus communities browse menus and order food on campus.",
    },
    role: {
      id: "Kontributor Frontend",
      en: "Frontend Contributor",
    },
    contributions: [
      { id: "Memperbarui tampilan frontend dan menyesuaikan komponen antarmuka.", en: "Updated the frontend and adapted interface components." },
      { id: "Memperbaiki tampilan halaman sesuai kebutuhan proyek.", en: "Refined page layouts to meet project needs." },
      { id: "Berkolaborasi dengan anggota tim dalam pengembangan website.", en: "Collaborated with teammates on website development." },
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/assets/projects/nesafood-screenshot.webp",
  },
  {
    id: "warga-connect",
    title: "WARGA CONNECT",
    category: "team",
    description: {
      id: "Aplikasi mobile untuk mendukung interaksi dan kebutuhan layanan masyarakat melalui platform digital.",
      en: "A mobile app supporting community interaction and access to local services through a digital platform.",
    },
    role: {
      id: "Kontributor UI Flutter",
      en: "Flutter UI Contributor",
    },
    contributions: [
      { id: "Mengembangkan dan menyesuaikan tampilan beberapa halaman aplikasi dengan Flutter.", en: "Developed and adapted several app screens using Flutter." },
      { id: "Menyesuaikan layout dan elemen visual aplikasi.", en: "Refined the app layout and visual elements." },
      { id: "Membantu menjaga konsistensi antarmuka.", en: "Helped maintain a consistent user interface." },
    ],
    technologies: ["Flutter", "Dart"],
    image: "/assets/projects/warga-connect-screenshot.webp",
  },
];

export const featuredProjectIds = [
  "porto-taxi",
  "sdn-turi-2",
  "fancost",
];

export const skills = [
  {
    title: { id: "Pengembangan aplikasi", en: "Application development" },
    description: {
      id: "Pengembangan aplikasi mobile dan web melalui proyek individu maupun kelompok.",
      en: "Mobile and web application development through individual and team projects.",
    },
    technologies: ["Flutter", "React", "Vite", "Next.js"],
  },
  {
    title: { id: "Frontend", en: "Frontend" },
    description: {
      id: "Mengerjakan antarmuka web dan perubahan frontend dalam beberapa proyek.",
      en: "Building web interfaces and contributing frontend changes across projects.",
    },
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
  {
    title: { id: "Backend & database", en: "Backend & databases" },
    description: {
      id: "Pernah menggunakan API, layanan backend, serta database relasional dan NoSQL.",
      en: "Hands-on use of APIs, backend services, and relational and NoSQL databases.",
    },
    technologies: ["PHP REST API", "Spring Boot", "Supabase", "Firebase", "MySQL", "MongoDB"],
  },
  {
    title: { id: "Software testing", en: "Software testing" },
    description: {
      id: "Pengujian alur sistem, autentikasi, validasi, status pengaduan, dan SLA pada proyek kelompok.",
      en: "Testing system workflows, authentication, validation, complaint statuses, and SLA behavior in a team project.",
    },
    technologies: [],
  },
  {
    title: { id: "Pemrosesan data", en: "Data processing" },
    description: {
      id: "Pengolahan dataset besar serta implementasi dan perbandingan model dalam proyek akademik.",
      en: "Processing large datasets and implementing and comparing models in an academic project.",
    },
    technologies: ["Python", "Apache Spark"],
  },
];

export const portfolioTechStack = skills
  .flatMap((skill) =>
    skill.technologies.map((name) => ({
      name,
      category: skill.title,
    })),
  )
  .filter(
    (technology, index, technologies) =>
      technologies.findIndex((item) => item.name === technology.name) === index,
  );

export const areasOfInterest = [
  {
    number: "01",
    title: { id: "Rekayasa Perangkat Lunak", en: "Software Engineering" },
    description: {
      id: "Memahami kebutuhan pengguna dan menerjemahkannya menjadi implementasi kode aplikasi yang bersih.",
      en: "Understanding user needs and translating them into clean, reliable application code implementations.",
    },
  },
  {
    number: "02",
    title: { id: "Pengembangan Web & Aplikasi", en: "Web & Application Development" },
    description: {
      id: "Membangun dan mengembangkan antarmuka web modern, responsif, serta aplikasi mobile interaktif.",
      en: "Building and improving modern, responsive web interfaces and interactive mobile applications.",
    },
  },
  {
    number: "03",
    title: { id: "Database & Backend Fundamentals", en: "Database & Backend Fundamentals" },
    description: {
      id: "Menerapkan API RESTful, arsitektur database relasional, dan penyimpanan data cloud yang efisien.",
      en: "Implementing RESTful APIs, relational database architecture, and efficient cloud data storage.",
    },
  },
  {
    number: "04",
    title: { id: "Pengujian Perangkat Lunak (QA)", en: "Software Testing & QA" },
    description: {
      id: "Memeriksa alur fungsional, validasi data, dan kepatuhan sistem terhadap aturan SLA.",
      en: "Checking functional workflows, data validation, and system compliance against SLA rules.",
    },
  },
  {
    number: "05",
    title: { id: "Pengolahan & Analisis Data", en: "Data Processing & Analytics" },
    description: {
      id: "Mengolah kumpulan data, visualisasi insight, dan mengeksplorasi penerapan model machine learning.",
      en: "Processing datasets, insight visualization, and exploring machine learning model implementations.",
    },
  },
];

export const projectExperience = [
  {
    label: { id: "Proyek personal", en: "Personal projects" },
    title: { id: "Membangun lewat praktik", en: "Building through practice" },
    description: {
      id: "CoffeeShop Kalcer menjadi salah satu proyek awal saya; Fancost masih saya kembangkan untuk kebutuhan keuangan bersama teman kos.",
      en: "CoffeeShop Kalcer was one of my early projects; I am still developing Fancost for shared finances with my boarding-house friends.",
    },
  },
  {
    label: { id: "Proyek tim", en: "Team projects" },
    title: { id: "Berkontribusi sesuai peran", en: "Contributing within a role" },
    description: {
      id: "Saya mengerjakan frontend pada Website Profil SDN Turi 2 dan perubahan frontend minor pada NesaFood serta WARGA-CONECT.",
      en: "I worked on frontend development for the SDN Turi 2 website and made minor frontend changes to NesaFood and WARGA-CONECT.",
    },
  },
  {
    label: { id: "QA · Proyek tim", en: "QA · Team project" },
    title: { id: "Menguji alur dan aturan sistem", en: "Testing system workflows and rules" },
    description: {
      id: "Pada sistem pengaduan warga berbasis SLA, saya menguji autentikasi, validasi, perubahan status pengaduan, dan mekanisme SLA.",
      en: "For the SLA-based citizen complaint system, I tested authentication, validation, complaint status changes, and the SLA mechanism.",
    },
  },
  {
    label: { id: "Proyek akademik", en: "Academic projects" },
    title: { id: "Menerapkan konsep dalam proyek", en: "Applying concepts in projects" },
    description: {
      id: "Proyek Porto Taxi memberi pengalaman mengolah data dan membandingkan model. Detail Project Akhir Struktur Data menunggu verifikasi repository.",
      en: "The Porto Taxi project gave me experience processing data and comparing models. Data Structures project details are pending repository verification.",
    },
  },
];

export type PortfolioCertificate = {
  id: string;
  title: BilingualText;
  description: BilingualText;
  issuer: string;
  year: string;
  issuedAt: BilingualText;
  validUntil?: BilingualText;
  duration?: BilingualText;
  credentialId?: string;
  verificationUrl?: string;
  image: string;
  category: BilingualText;
};

export const portfolioCertificates: PortfolioCertificate[] = [
  {
    id: "gemini-certified-educator",
    title: {
      id: "Pengajar Tersertifikasi Gemini",
      en: "Gemini Certified Educator",
    },
    description: {
      id: "Memvalidasi kompetensi dan keterampilan praktis dalam mengintegrasikan kecerdasan buatan (AI) Google secara efektif dan bertanggung jawab di lingkungan pendidikan tinggi.",
      en: "Validates practical skills and core competencies in effectively and responsibly integrating Google AI tools within higher education workflows.",
    },
    issuer: "Google for Education",
    year: "2026",
    issuedAt: { id: "Agustus 2026", en: "August 2026" },
    validUntil: { id: "Agustus 2029", en: "August 2029" },
    image: "/assets/certificates/gemini-certified-educator.jpg",
    category: {
      id: "AI & Data",
      en: "AI & Data",
    },
  },
  {
    id: "belajar-dasar-ai",
    title: {
      id: "Belajar Dasar AI",
      en: "AI Fundamentals",
    },
    description: {
      id: "Menguasai fondasi Artificial Intelligence, pengelolaan data untuk pengembangan model AI, konsep dasar Machine Learning, serta implementasi awal Deep Learning (kurikulum 10 jam).",
      en: "Mastered the foundations of Artificial Intelligence, data preparation for AI models, core Machine Learning concepts, and introductory Deep Learning implementation (10-hour curriculum).",
    },
    issuer: "Dicoding Indonesia (Google Cloud Partner)",
    year: "2025",
    issuedAt: { id: "3 Desember 2025", en: "December 3, 2025" },
    validUntil: { id: "3 Desember 2028", en: "December 3, 2028" },
    credentialId: "ERZR2NR92PYV",
    verificationUrl: "https://dicoding.com/certificates/ERZR2NR92PYV",
    image: "/assets/certificates/belajar-dasar-ai.jpg",
    category: {
      id: "AI & Data",
      en: "AI & Data",
    },
  },
  {
    id: "matlab-onramp",
    title: {
      id: "MATLAB Onramp",
      en: "MATLAB Onramp",
    },
    description: {
      id: "Menyelesaikan 100% pelatihan mandiri resmi MathWorks mengenai sintaks dasar pemrograman MATLAB, manipulasi matriks, visualisasi data, dan analisis komputasi numerik.",
      en: "Completed 100% of official MathWorks self-paced training covering core MATLAB programming syntax, matrix manipulation, data visualization, and numerical computation.",
    },
    issuer: "MathWorks Training Services",
    year: "2025",
    issuedAt: { id: "3 Desember 2025", en: "December 3, 2025" },
    image: "/assets/certificates/matlab-onramp.jpg",
    category: {
      id: "AI & Data",
      en: "AI & Data",
    },
  },
  {
    id: "aws-cloud-essentials",
    title: {
      id: "AWS Knowledge: Cloud Essentials",
      en: "AWS Knowledge: Cloud Essentials",
    },
    description: {
      id: "Memahami konsep dan arsitektur dasar komputasi awan AWS yang mencakup layanan Compute, Storage, Networking, Database, keamanan cloud, serta model penetapan harga.",
      en: "Demonstrated foundational knowledge of AWS Cloud architecture, covering core services across Compute, Storage, Networking, Databases, cloud security, and pricing models.",
    },
    issuer: "Amazon Web Services Training and Certification",
    year: "2026",
    issuedAt: { id: "Januari 2026", en: "January 2026" },
    credentialId: "9ab928bb-bdfd-46f8-8af4-cfce848bc426",
    verificationUrl: "https://www.credly.com/earner/earned/badge/9ab928bb-bdfd-46f8-8af4-cfce848bc426",
    image: "/assets/certificates/aws-cloud-essentials.jpg",
    category: {
      id: "Cloud & Networking",
      en: "Cloud & Networking",
    },
  },
  {
    id: "red-hat-linux-fundamentals",
    title: {
      id: "Red Hat Training: Getting Started with Linux Fundamentals (RH104 - RHA)",
      en: "Red Hat Training: Getting Started with Linux Fundamentals (RH104 - RHA)",
    },
    description: {
      id: "Menyelesaikan 16 jam kredit pelatihan resmi Red Hat Enterprise Linux (versi 9.1), mencakup pengoperasian berbasis terminal (command-line), manajemen berkas, hak akses pengguna, dan administrasi dasar sistem.",
      en: "Completed 16 credit hours of hands-on training in Red Hat Enterprise Linux (v9.1), covering command-line operations, file system management, user permissions, and basic system administration.",
    },
    issuer: "Red Hat",
    year: "2026",
    issuedAt: { id: "30 Maret 2026", en: "March 30, 2026" },
    duration: { id: "16 jam kredit", en: "16 credit hours" },
    credentialId: "7e67fe59-e28f-4305-a2b2-0181ed0c0788",
    verificationUrl: "https://www.credly.com/badges/7e67fe59-e28f-4305-a2b2-0181ed0c0788",
    image: "/assets/certificates/red-hat-linux-fundamentals.jpg",
    category: {
      id: "Linux & Networking",
      en: "Linux & Networking",
    },
  },
  {
    id: "ccna-networking-essentials",
    title: {
      id: "CCNA Networking Essentials: A Comprehensive Cisco Course",
      en: "CCNA Networking Essentials: A Comprehensive Cisco Course",
    },
    description: {
      id: "Mempelajari arsitektur jaringan Cisco, konfigurasi dasar routing dan switching, pengalamatan IP, serta protokol komunikasi jaringan komputer.",
      en: "Covered Cisco networking fundamentals, basic routing and switching configuration, IP addressing, and core network communication protocols.",
    },
    issuer: "Udemy",
    year: "2025",
    issuedAt: { id: "November 2025", en: "November 2025" },
    duration: { id: "4,5 jam pelatihan", en: "4.5 hours of training" },
    credentialId: "UC-fe4faddc-4da7-4804-a76b-8debf7529ae7",
    verificationUrl: "https://ude.my/UC-fe4faddc-4da7-4804-a76b-8debf7529ae7",
    image: "/assets/certificates/ccna-networking-essentials.jpg",
    category: {
      id: "Linux & Networking",
      en: "Linux & Networking",
    },
  },
  {
    id: "pnetlab-network-simulation",
    title: {
      id: "Simulasi Jaringan dengan PNETLab",
      en: "Network Simulation with PNETLab",
    },
    description: {
      id: "Menguasai praktik merancang, mengonfigurasi, dan menguji simulasi topologi jaringan komputer secara virtual menggunakan lingkungan PNETLab.",
      en: "Gained hands-on proficiency in designing, configuring, and testing virtual computer network topologies using the PNETLab simulation environment.",
    },
    issuer: "Aguna Course",
    year: "2025",
    issuedAt: { id: "3 Desember 2025", en: "December 3, 2025" },
    credentialId: "AC-206-20117801-11",
    verificationUrl: "https://agunacourse.com/cek-sertifikat",
    image: "/assets/certificates/pnetlab-network-simulation.jpg",
    category: {
      id: "Linux & Networking",
      en: "Linux & Networking",
    },
  },
  {
    id: "network-fundamental",
    title: {
      id: "Network Fundamental",
      en: "Network Fundamental",
    },
    description: {
      id: "Memahami konsep fundamental jaringan komputer, arsitektur model OSI, protokol TCP/IP, serta teknik pengalamatan dan subnetting jaringan.",
      en: "Mastered core computer networking principles, OSI model architecture, TCP/IP protocols, and IP addressing/subnetting techniques.",
    },
    issuer: "Aguna Course",
    year: "2025",
    issuedAt: { id: "3 Desember 2025", en: "December 3, 2025" },
    credentialId: "AC-314-91259258-92",
    verificationUrl: "https://agunacourse.com/cek-sertifikat",
    image: "/assets/certificates/network-fundamental.jpg",
    category: {
      id: "Linux & Networking",
      en: "Linux & Networking",
    },
  },
  {
    id: "firebase-flutter-chat-app",
    title: {
      id: "Build A Chat Application With Firebase, Flutter and Provider",
      en: "Build A Chat Application With Firebase, Flutter and Provider",
    },
    description: {
      id: "Membangun aplikasi obrolan real-time lintas platform menggunakan Flutter, mengintegrasikan autentikasi dan basis data cloud Firebase, serta menerapkan manajemen state dengan Provider.",
      en: "Built a cross-platform real-time chat application using Flutter, integrating Firebase authentication and cloud databases alongside Provider state management (8-hour project course).",
    },
    issuer: "Udemy",
    year: "2025",
    issuedAt: { id: "November 2025", en: "November 2025" },
    duration: { id: "8 jam pelatihan", en: "8 hours of training" },
    credentialId: "UC-aee10070-92d4-4d47-8ec9-76cffe48e074",
    verificationUrl: "https://ude.my/UC-aee10070-92d4-4d47-8ec9-76cffe48e074",
    image: "/assets/certificates/firebase-flutter-chat-app.jpg",
    category: {
      id: "Web, Mobile & Database",
      en: "Web, Mobile & Database",
    },
  },
  {
    id: "php-mysql-web-development",
    title: {
      id: "Learn PHP and MySQL for Web Application and Web Development",
      en: "Learn PHP and MySQL for Web Application and Web Development",
    },
    description: {
      id: "Mengembangkan aplikasi web dinamis berbasis server-side menggunakan bahasa pemrograman PHP yang terintegrasi dengan operasi basis data relasional MySQL.",
      en: "Developed dynamic, database-driven web applications using server-side PHP integrated with MySQL relational database operations.",
    },
    issuer: "Udemy",
    year: "2025",
    issuedAt: { id: "September 2025", en: "September 2025" },
    duration: { id: "3,5 jam pelatihan", en: "3.5 hours of training" },
    credentialId: "UC-50aa4b09-6d02-4962-95b2-7287ef0dbd62",
    verificationUrl: "https://ude.my/UC-50aa4b09-6d02-4962-95b2-7287ef0dbd62",
    image: "/assets/certificates/php-mysql-web-development.jpg",
    category: {
      id: "Web, Mobile & Database",
      en: "Web, Mobile & Database",
    },
  },
  {
    id: "mysql-for-beginners",
    title: {
      id: "MySQL for Beginners: A Complete Training for Beginners",
      en: "MySQL for Beginners: A Complete Training for Beginners",
    },
    description: {
      id: "Menguasai perancangan skema tabel, penulisan kueri SQL dasar (CRUD, joins, agregasi), serta pengelolaan basis data relasional menggunakan MySQL.",
      en: "Mastered relational database schema design, SQL querying (CRUD, joins, aggregations), and database management using MySQL.",
    },
    issuer: "Udemy",
    year: "2025",
    issuedAt: { id: "September 2025", en: "September 2025" },
    duration: { id: "2,5 jam pelatihan", en: "2.5 hours of training" },
    credentialId: "UC-9700205d-40d6-449c-9290-b5b8d7fda9af",
    verificationUrl: "https://ude.my/UC-9700205d-40d6-449c-9290-b5b8d7fda9af",
    image: "/assets/certificates/mysql-for-beginners.jpg",
    category: {
      id: "Web, Mobile & Database",
      en: "Web, Mobile & Database",
    },
  },
];

export type PortfolioAchievement = {
  id: string;
  title: BilingualText;
  event: BilingualText;
  year: string;
  issuer: string;
  image: string;
};

export const portfolioAchievements: PortfolioAchievement[] = [
  {
    id: "sib-dicoding-2025",
    title: {
      id: "Peserta Terpilih Studi Independen Bersertifikat (SIB)",
      en: "Selected Participant Certified Independent Study (SIB)",
    },
    event: {
      id: "Kampus Merdeka Batch 5 - Dicoding Academy Indonesia",
      en: "Kampus Merdeka Batch 5 - Dicoding Academy Indonesia",
    },
    year: "2025",
    issuer: "Kemendikbudristek & Dicoding Academy",
    image: "/assets/certificates/cert-qa.webp",
  },
  {
    id: "kknt-turi-2024",
    title: {
      id: "Implementasi Sistem Web Profil Sekolah Desa Turi",
      en: "School Web Profile System Implementation in Turi Village",
    },
    event: {
      id: "Kuliah Kerja Nyata Tematik (KKNT) Magetan",
      en: "Thematic Community Service Program (KKNT) Magetan",
    },
    year: "2024",
    issuer: "Universitas Negeri Surabaya",
    image: "/assets/certificates/cert-web.webp",
  },
  {
    id: "porto-taxi-ml-2024",
    title: {
      id: "Penyelesaian Model Prediksi Durasi Big Data Analytics",
      en: "Completion of Big Data Duration Prediction ML Pipeline",
    },
    event: {
      id: "Proyek Evaluasi Komparatif Random Forest & XGBoost",
      en: "Random Forest & XGBoost Comparative ML Evaluation Project",
    },
    year: "2024",
    issuer: "Laboratorium Komputasi Cerdas UNESA",
    image: "/assets/certificates/cert-data.webp",
  },
];
