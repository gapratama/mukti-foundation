import Link from 'next/link';

const footerLinks = {
  yayasan: [
    { href: '/tentang', label: 'Tentang Kami' },
    { href: '/tentang#visi-misi', label: 'Visi & Misi' },
    { href: '/tentang#tim', label: 'Tim Kami' },
    { href: '/transparansi', label: 'Transparansi' },
  ],
  program: [
    { href: '/kampanye', label: 'Semua Kampanye' },
    { href: '/kampanye?kategori=pendidikan', label: 'Pendidikan' },
    { href: '/kampanye?kategori=kesehatan', label: 'Kesehatan' },
    { href: '/kampanye?kategori=sosial', label: 'Sosial' },
  ],
  informasi: [
    { href: '/berita', label: 'Berita & Artikel' },
    { href: '/galeri', label: 'Galeri Kegiatan' },
    { href: '#', label: 'FAQ' },
    { href: '#', label: 'Kontak' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-neutral-300">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary to-primary-600">
        <div className="container-custom py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Mari Berbagi Kebaikan
              </h3>
              <p className="text-white/90">
                Setiap donasi Anda membawa harapan bagi mereka yang membutuhkan
              </p>
            </div>
            <Link
              href="/donasi"
              className="bg-white text-primary hover:bg-neutral-100 px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-xl"
            >
              Donasi Sekarang
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">SM</span>
              </div>
              <div>
                <span className="font-bold text-xl text-white">Salam Mukti</span>
                <span className="block text-sm text-neutral-400">Foundation</span>
              </div>
            </div>
            <p className="text-neutral-400 mb-6 max-w-sm">
              Yayasan yang bergerak dalam bidang pendidikan, kesehatan, dan sosial
              untuk membantu masyarakat yang membutuhkan.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 bg-neutral-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">{social}</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Yayasan</h4>
            <ul className="space-y-2">
              {footerLinks.yayasan.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Program</h4>
            <ul className="space-y-2">
              {footerLinks.program.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Informasi</h4>
            <ul className="space-y-2">
              {footerLinks.informasi.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-neutral-700">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-500 text-sm">
              &copy; {new Date().getFullYear()} Salam Mukti Foundation. Semua hak dilindungi.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-neutral-500 hover:text-primary transition-colors">
                Kebijakan Privasi
              </Link>
              <Link href="#" className="text-neutral-500 hover:text-primary transition-colors">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
