// Mock Data for Salam Mukti Foundation Prototype

export interface Campaign {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  category: string;
  target: number;
  collected: number;
  daysLeft: number;
  donorCount: number;
  status: 'active' | 'completed';
  createdAt: string;
  updates: CampaignUpdate[];
  recentDonors: Donor[];
}

export interface CampaignUpdate {
  id: number;
  date: string;
  title: string;
  content: string;
}

export interface Donor {
  id: number;
  name: string;
  amount: number;
  date: string;
  message?: string;
  isAnonymous: boolean;
}

export interface NewsArticle {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  author: string;
  authorImage: string;
}

export interface GalleryItem {
  id: number;
  image: string;
  title: string;
  category: string;
  year: number;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Statistic {
  label: string;
  value: string;
  icon: string;
}

// Statistics
export const statistics: Statistic[] = [
  { label: 'Total Donasi', value: 'Rp 2.5 M+', icon: 'money' },
  { label: 'Donatur', value: '12,500+', icon: 'people' },
  { label: 'Program Sukses', value: '85+', icon: 'check' },
  { label: 'Penerima Manfaat', value: '25,000+', icon: 'heart' },
];

// Campaigns
export const campaigns: Campaign[] = [
  {
    id: 1,
    slug: 'beasiswa-anak-yatim-2024',
    title: 'Beasiswa Pendidikan Anak Yatim 2024',
    description: 'Bantu 100 anak yatim melanjutkan pendidikan hingga perguruan tinggi dengan beasiswa penuh.',
    longDescription: `Program beasiswa pendidikan ini bertujuan untuk membantu 100 anak yatim di Jawa Barat melanjutkan pendidikan mereka dari tingkat SD hingga perguruan tinggi.

Setiap anak akan mendapatkan:
- Biaya pendidikan penuh (SPP, buku, seragam)
- Bimbingan belajar rutin
- Mentoring dari volunteer
- Bantuan alat tulis dan perlengkapan sekolah

Dengan dukungan Anda, kami yakin anak-anak ini dapat meraih masa depan yang lebih cerah.`,
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop',
    category: 'Pendidikan',
    target: 500000000,
    collected: 375000000,
    daysLeft: 45,
    donorCount: 1250,
    status: 'active',
    createdAt: '2024-01-15',
    updates: [
      {
        id: 1,
        date: '2024-02-20',
        title: 'Update Penyaluran Dana Tahap 1',
        content: 'Alhamdulillah, dana tahap 1 telah disalurkan kepada 50 anak penerima beasiswa.',
      },
      {
        id: 2,
        date: '2024-02-01',
        title: 'Program Dimulai',
        content: 'Program beasiswa resmi dimulai dengan pendaftaran dan seleksi calon penerima.',
      },
    ],
    recentDonors: [
      { id: 1, name: 'Ahmad S.', amount: 5000000, date: '2024-02-25', message: 'Semoga berkah', isAnonymous: false },
      { id: 2, name: 'Hamba Allah', amount: 10000000, date: '2024-02-24', isAnonymous: true },
      { id: 3, name: 'Siti N.', amount: 500000, date: '2024-02-23', message: 'Untuk adik-adik semangat belajar!', isAnonymous: false },
    ],
  },
  {
    id: 2,
    slug: 'renovasi-masjid-al-ikhlas',
    title: 'Renovasi Masjid Al-Ikhlas Desa Sukamaju',
    description: 'Renovasi total masjid tua yang sudah tidak layak untuk menampung jamaah yang terus bertambah.',
    longDescription: `Masjid Al-Ikhlas di Desa Sukamaju telah berdiri sejak tahun 1985. Kondisinya kini sudah sangat memprihatinkan dengan atap bocor, lantai rusak, dan kapasitas yang tidak mencukupi.

Renovasi meliputi:
- Perbaikan struktur bangunan
- Penggantian atap dan lantai
- Perluasan area sholat
- Penambahan fasilitas wudhu
- Pengadaan sound system dan pendingin ruangan

Mari bersama-sama membangun rumah Allah yang lebih layak untuk ibadah umat.`,
    image: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=800&h=600&fit=crop',
    category: 'Keagamaan',
    target: 750000000,
    collected: 562500000,
    daysLeft: 30,
    donorCount: 2100,
    status: 'active',
    createdAt: '2024-01-01',
    updates: [
      {
        id: 1,
        date: '2024-02-15',
        title: 'Pembangunan Tahap 2',
        content: 'Fondasi dan struktur utama sudah selesai, memasuki tahap pemasangan atap.',
      },
    ],
    recentDonors: [
      { id: 1, name: 'H. Mahmud', amount: 25000000, date: '2024-02-25', message: 'Bismillah, semoga menjadi amal jariyah', isAnonymous: false },
      { id: 2, name: 'Keluarga Besar Haji Umar', amount: 50000000, date: '2024-02-20', isAnonymous: false },
    ],
  },
  {
    id: 3,
    slug: 'operasi-katarak-gratis',
    title: 'Operasi Katarak Gratis untuk Lansia',
    description: 'Program operasi katarak gratis untuk 200 lansia kurang mampu di wilayah Jawa Barat.',
    longDescription: `Ribuan lansia di Indonesia menderita kebutaan akibat katarak yang sebenarnya dapat disembuhkan dengan operasi sederhana. Sayangnya, biaya operasi menjadi penghalang utama.

Program ini menyediakan:
- Operasi katarak gratis
- Pemeriksaan mata lengkap
- Obat-obatan pasca operasi
- Kacamata jika diperlukan
- Transportasi ke RS

Bantu mereka melihat dunia kembali!`,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop',
    category: 'Kesehatan',
    target: 400000000,
    collected: 280000000,
    daysLeft: 60,
    donorCount: 890,
    status: 'active',
    createdAt: '2024-02-01',
    updates: [
      {
        id: 1,
        date: '2024-02-22',
        title: 'Operasi Batch Pertama',
        content: '50 lansia telah berhasil menjalani operasi dan kini dapat melihat kembali.',
      },
    ],
    recentDonors: [
      { id: 1, name: 'dr. Sarah', amount: 15000000, date: '2024-02-25', message: 'Untuk kesehatan mata nenek-kakek kita', isAnonymous: false },
    ],
  },
  {
    id: 4,
    slug: 'bantuan-pangan-ramadhan',
    title: 'Paket Sembako Ramadhan untuk Dhuafa',
    description: 'Distribusi 5000 paket sembako untuk keluarga kurang mampu menyambut bulan Ramadhan.',
    longDescription: `Bulan Ramadhan adalah waktu yang penuh berkah, namun banyak keluarga yang kesulitan memenuhi kebutuhan pokok untuk berbuka dan sahur.

Setiap paket sembako berisi:
- Beras 10 kg
- Minyak goreng 2 liter
- Gula 2 kg
- Mie instan 1 kardus
- Teh dan kopi
- Kurma 1 kg
- Sirup

Berbagi kebahagiaan Ramadhan dengan sesama.`,
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop',
    category: 'Sosial',
    target: 250000000,
    collected: 187500000,
    daysLeft: 15,
    donorCount: 3200,
    status: 'active',
    createdAt: '2024-02-10',
    updates: [],
    recentDonors: [
      { id: 1, name: 'Komunitas Dermawan', amount: 20000000, date: '2024-02-25', isAnonymous: false },
    ],
  },
  {
    id: 5,
    slug: 'pembangunan-sumur-bor',
    title: 'Sumur Bor untuk Desa Kekeringan',
    description: 'Pembangunan 10 sumur bor di desa-desa yang mengalami krisis air bersih.',
    longDescription: `Krisis air bersih masih menjadi masalah serius di banyak desa di Indonesia. Warga harus berjalan berkilo-kilometer untuk mendapatkan air bersih.

Program ini mencakup:
- Survei dan pengeboran sumur
- Instalasi pompa air
- Pembangunan bak penampungan
- Sistem distribusi ke rumah-rumah
- Pelatihan perawatan

Air adalah kehidupan. Bantu warga mendapatkan akses air bersih.`,
    image: 'https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=800&h=600&fit=crop',
    category: 'Infrastruktur',
    target: 300000000,
    collected: 300000000,
    daysLeft: 0,
    donorCount: 1500,
    status: 'completed',
    createdAt: '2023-10-01',
    updates: [
      {
        id: 1,
        date: '2024-01-15',
        title: 'Program Selesai',
        content: 'Alhamdulillah, seluruh 10 sumur bor telah selesai dibangun dan dapat digunakan warga.',
      },
    ],
    recentDonors: [],
  },
  {
    id: 6,
    slug: 'rumah-tahfidz-quran',
    title: 'Pembangunan Rumah Tahfidz Quran',
    description: 'Membangun rumah tahfidz untuk menampung 50 santri penghafal Al-Quran.',
    longDescription: `Rumah Tahfidz ini akan menjadi tempat belajar dan tinggal bagi 50 santri yang ingin menghafalkan Al-Quran.

Fasilitas yang akan dibangun:
- Gedung utama 2 lantai
- Kamar tidur santri
- Ruang belajar dan halaqah
- Musholla
- Dapur dan ruang makan
- Perpustakaan Islam

Investasi akhirat terbaik: mencetak generasi Qurani.`,
    image: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?w=800&h=600&fit=crop',
    category: 'Keagamaan',
    target: 1000000000,
    collected: 450000000,
    daysLeft: 90,
    donorCount: 1800,
    status: 'active',
    createdAt: '2024-01-20',
    updates: [
      {
        id: 1,
        date: '2024-02-10',
        title: 'Peletakan Batu Pertama',
        content: 'Pembangunan resmi dimulai dengan peletakan batu pertama oleh Ketua Yayasan.',
      },
    ],
    recentDonors: [
      { id: 1, name: 'Hamba Allah', amount: 100000000, date: '2024-02-18', isAnonymous: true },
    ],
  },
];

// News Articles
export const newsArticles: NewsArticle[] = [
  {
    id: 1,
    slug: 'penyaluran-beasiswa-februari-2024',
    title: 'Alhamdulillah! Beasiswa Tahap 1 Telah Disalurkan ke 50 Anak Yatim',
    excerpt: 'Dana beasiswa tahap pertama telah berhasil disalurkan kepada 50 anak yatim penerima beasiswa pendidikan.',
    content: `Pada tanggal 20 Februari 2024, Yayasan Salam Mukti Foundation resmi menyalurkan dana beasiswa tahap pertama kepada 50 anak yatim di wilayah Bandung dan sekitarnya.

Acara penyaluran ini dihadiri oleh Ketua Yayasan, perwakilan donatur, serta para orang tua asuh dari anak-anak penerima manfaat.

"Kami sangat bersyukur atas kepercayaan para donatur. Dana ini akan digunakan untuk biaya sekolah, buku, seragam, dan kebutuhan pendidikan lainnya," ujar Ketua Yayasan.

Setiap anak menerima:
- Biaya SPP selama 1 semester
- Paket perlengkapan sekolah
- Buku tulis dan alat tulis
- Seragam sekolah baru

Para anak sangat antusias menerima bantuan ini. Salah satu penerima, Andi (12 tahun), mengungkapkan rasa syukurnya.

"Terima kasih banyak untuk bapak ibu donatur. Saya berjanji akan belajar dengan rajin," kata Andi.

Program beasiswa ini akan berlanjut dengan penyaluran tahap kedua pada bulan depan untuk 50 anak berikutnya.`,
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop',
    category: 'Kegiatan',
    date: '20 Februari 2024',
    author: 'Tim Media',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    slug: 'laporan-transparansi-2023',
    title: 'Laporan Transparansi Keuangan Tahun 2023 Telah Terbit',
    excerpt: 'Sebagai bentuk akuntabilitas, kami menerbitkan laporan penggunaan dana donasi sepanjang tahun 2023.',
    content: `Yayasan Salam Mukti Foundation telah menerbitkan laporan transparansi keuangan untuk tahun 2023. Laporan ini mencakup seluruh penerimaan dan penggunaan dana donasi sepanjang tahun.

Ringkasan Keuangan 2023:
- Total Penerimaan: Rp 3,2 Miliar
- Total Penyaluran: Rp 2,8 Miliar
- Biaya Operasional: Rp 320 Juta (10%)
- Saldo Akhir: Rp 80 Juta

Distribusi Penyaluran:
1. Program Pendidikan: 40%
2. Program Kesehatan: 25%
3. Program Sosial: 20%
4. Program Keagamaan: 15%

Laporan lengkap dapat diunduh di halaman Transparansi website kami.

"Kami berkomitmen untuk menjaga kepercayaan donatur dengan transparansi penuh dalam pengelolaan dana," ujar Bendahara Yayasan.`,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
    category: 'Laporan',
    date: '15 Januari 2024',
    author: 'Tim Keuangan',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    slug: 'kisah-inspiratif-penerima-beasiswa',
    title: 'Dari Anak Yatim Menjadi Mahasiswa Kedokteran: Kisah Inspiratif Rani',
    excerpt: 'Rani, penerima beasiswa sejak SD, kini berhasil diterima di Fakultas Kedokteran UI.',
    content: `Rani Safitri (19) adalah salah satu penerima beasiswa Yayasan Salam Mukti Foundation sejak duduk di bangku SD. Kini, ia berhasil meraih mimpinya menjadi mahasiswa Fakultas Kedokteran Universitas Indonesia.

Rani kehilangan kedua orang tuanya saat berusia 7 tahun. Ia tinggal bersama neneknya yang bekerja sebagai buruh cuci.

"Dulu saya hampir putus sekolah karena tidak ada biaya. Tapi berkat beasiswa dari Yayasan, saya bisa terus belajar," kenang Rani.

Selama 12 tahun, Yayasan mendampingi perjalanan pendidikan Rani. Tidak hanya biaya sekolah, Rani juga mendapat bimbingan belajar dan mentoring.

"Kakak-kakak volunteer selalu memberi semangat. Mereka seperti keluarga bagi saya," ujar Rani.

Dengan nilai rata-rata 95 dan aktif di berbagai kegiatan sosial, Rani berhasil lolos SNMPTN jalur undangan.

"Saya ingin menjadi dokter agar bisa membantu orang-orang yang tidak mampu berobat. Ini adalah cara saya membalas kebaikan semua orang yang sudah membantu saya."

Kisah Rani menjadi bukti bahwa investasi pendidikan dapat mengubah kehidupan.`,
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop',
    category: 'Inspirasi',
    date: '5 Februari 2024',
    author: 'Tim Redaksi',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
  {
    id: 4,
    slug: 'gerakan-sedekah-jumat',
    title: 'Gerakan Sedekah Jumat: Ajakan Berbagi Setiap Pekan',
    excerpt: 'Yayasan meluncurkan program Sedekah Jumat untuk memudahkan donatur berbagi secara rutin.',
    content: `Yayasan Salam Mukti Foundation meluncurkan program "Gerakan Sedekah Jumat" sebagai wadah bagi masyarakat untuk bersedekah secara rutin setiap hari Jumat.

Program ini diinisiasi untuk:
1. Memudahkan donatur berbagi secara konsisten
2. Memaksimalkan keberkahan hari Jumat
3. Mengumpulkan dana untuk program-program berkelanjutan

Cara Berpartisipasi:
- Minimal donasi Rp 10.000 per Jumat
- Bisa melalui transfer bank atau e-wallet
- Konfirmasi via WhatsApp untuk pencatatan

"Sedekah kecil yang konsisten lebih baik daripada besar tapi sekali. Dengan Rp 10.000 per Jumat, dalam setahun kita sudah bersedekah lebih dari Rp 500.000," jelas Koordinator Program.

Dana yang terkumpul akan dialokasikan untuk:
- 60% Program sosial dan kemanusiaan
- 30% Beasiswa pendidikan
- 10% Operasional program

Mari bergabung dalam Gerakan Sedekah Jumat dan rasakan keberkahan berbagi!`,
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&h=600&fit=crop',
    category: 'Program',
    date: '1 Februari 2024',
    author: 'Tim Program',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
  },
];

// Gallery Items
export const galleryItems: GalleryItem[] = [
  { id: 1, image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop', title: 'Distribusi Sembako', category: 'Sosial', year: 2024 },
  { id: 2, image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop', title: 'Penyerahan Beasiswa', category: 'Pendidikan', year: 2024 },
  { id: 3, image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop', title: 'Bakti Sosial Kesehatan', category: 'Kesehatan', year: 2024 },
  { id: 4, image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop', title: 'Kegiatan Volunteer', category: 'Kegiatan', year: 2024 },
  { id: 5, image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop', title: 'Buka Puasa Bersama', category: 'Sosial', year: 2023 },
  { id: 6, image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=600&fit=crop', title: 'Pemberian Alat Tulis', category: 'Pendidikan', year: 2023 },
  { id: 7, image: 'https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=800&h=600&fit=crop', title: 'Pembangunan Sumur', category: 'Infrastruktur', year: 2023 },
  { id: 8, image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&h=600&fit=crop', title: 'Donasi Panti Asuhan', category: 'Sosial', year: 2023 },
  { id: 9, image: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?w=800&h=600&fit=crop', title: 'Pengajian Rutin', category: 'Keagamaan', year: 2023 },
  { id: 10, image: 'https://images.unsplash.com/photo-1594708767771-a7502c19017c?w=800&h=600&fit=crop', title: 'Santunan Anak Yatim', category: 'Sosial', year: 2023 },
  { id: 11, image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop', title: 'Renovasi Sekolah', category: 'Pendidikan', year: 2022 },
  { id: 12, image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&h=600&fit=crop', title: 'Pelatihan Keterampilan', category: 'Pendidikan', year: 2022 },
];

// Team Members
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'H. Ahmad Sudrajat',
    role: 'Ketua Yayasan',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop',
    bio: 'Pendiri dan Ketua Yayasan sejak 2015. Berlatar belakang pengusaha dan aktivis sosial.',
  },
  {
    id: 2,
    name: 'Hj. Siti Aminah',
    role: 'Wakil Ketua',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop',
    bio: 'Mantan guru besar yang kini fokus pada pengembangan program pendidikan yayasan.',
  },
  {
    id: 3,
    name: 'Budi Hartono, S.E.',
    role: 'Bendahara',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    bio: 'Akuntan profesional yang mengelola transparansi keuangan yayasan.',
  },
  {
    id: 4,
    name: 'dr. Rina Kusuma',
    role: 'Koordinator Program Kesehatan',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop',
    bio: 'Dokter umum yang mengkoordinasikan seluruh program kesehatan yayasan.',
  },
  {
    id: 5,
    name: 'Dian Permata, M.Pd.',
    role: 'Koordinator Program Pendidikan',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop',
    bio: 'Pakar pendidikan yang mengelola program beasiswa dan pembinaan anak.',
  },
  {
    id: 6,
    name: 'Ust. Mahmud Hasan',
    role: 'Koordinator Program Keagamaan',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    bio: 'Ustadz yang memimpin program-program keagamaan dan dakwah.',
  },
];

// Testimonials
export const testimonials = [
  {
    id: 1,
    name: 'Ibu Ratna',
    role: 'Donatur Tetap',
    content: 'Saya sudah berdonasi melalui Yayasan Salam Mukti sejak 3 tahun lalu. Transparansi dan update yang rutin membuat saya yakin donasi saya tepat sasaran.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    name: 'Bapak Hendra',
    role: 'Donatur Korporat',
    content: 'Perusahaan kami memilih Salam Mukti sebagai mitra CSR karena profesionalisme dan dampak nyata yang bisa kami lihat langsung.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    name: 'Ibu Sumiati',
    role: 'Penerima Manfaat',
    content: 'Alhamdulillah, berkat bantuan yayasan, anak saya bisa melanjutkan sekolah hingga SMA. Terima kasih untuk semua donatur.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
];

// Financial Reports
export const financialReports = [
  { year: 2023, income: 3200000000, expense: 2800000000, beneficiaries: 8500 },
  { year: 2022, income: 2800000000, expense: 2500000000, beneficiaries: 7200 },
  { year: 2021, income: 2100000000, expense: 1900000000, beneficiaries: 5800 },
];

// Helper functions
export function getCampaignBySlug(slug: string): Campaign | undefined {
  return campaigns.find((c) => c.slug === slug);
}

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((n) => n.slug === slug);
}

export function getActiveCampaigns(): Campaign[] {
  return campaigns.filter((c) => c.status === 'active');
}

export function getFeaturedCampaigns(limit: number = 3): Campaign[] {
  return getActiveCampaigns()
    .sort((a, b) => b.collected - a.collected)
    .slice(0, limit);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
