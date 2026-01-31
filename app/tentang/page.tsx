import { teamMembers } from '@/lib/data';
import { TeamCard } from '@/components/ui';
import { CTABanner } from '@/components/sections';

export default function TentangPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary via-primary-600 to-secondary py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Tentang Kami
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Mengenal lebih dekat Yayasan Salam Mukti Foundation
          </p>
        </div>
      </div>

      {/* About Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Sejarah Kami</h2>
              <div className="space-y-4 text-neutral-600">
                <p>
                  Yayasan Salam Mukti Foundation didirikan pada tahun 2015 oleh sekelompok profesional
                  dan aktivis sosial yang memiliki kepedulian tinggi terhadap kesejahteraan masyarakat.
                </p>
                <p>
                  Bermula dari kegiatan sosial kecil di lingkungan sekitar, kini kami telah berkembang
                  menjadi yayasan yang melayani ribuan penerima manfaat di berbagai wilayah Indonesia.
                </p>
                <p>
                  Dengan dukungan ribuan donatur dan volunteer, kami terus berkomitmen untuk
                  menyebarkan kebaikan dan memberikan dampak positif bagi masyarakat.
                </p>
              </div>
            </div>
            <div className="relative">
              <div
                className="w-full h-[400px] rounded-3xl bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop)',
                }}
              />
              <div className="absolute -bottom-6 -left-6 w-full h-full bg-primary/10 rounded-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="visi-misi" className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Visi & Misi</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-neutral-800 mb-4">Visi</h3>
              <p className="text-neutral-600 text-lg">
                Menjadi yayasan terpercaya yang membawa perubahan positif dan keberkahan
                bagi masyarakat Indonesia melalui program-program sosial yang berkelanjutan.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-neutral-800 mb-4">Misi</h3>
              <ul className="space-y-3 text-neutral-600">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Menyelenggarakan program pendidikan untuk anak-anak kurang mampu
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Memberikan layanan kesehatan gratis bagi masyarakat prasejahtera
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Menyalurkan bantuan sosial secara tepat sasaran dan transparan
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Membangun infrastruktur untuk mendukung kesejahteraan masyarakat
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="tim" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Tim Pengurus</h2>
            <p className="body-text max-w-2xl mx-auto">
              Orang-orang di balik setiap program dan kegiatan Yayasan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.id}
                name={member.name}
                role={member.role}
                image={member.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Legality */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Legalitas & Akreditasi</h2>
            <p className="body-text max-w-2xl mx-auto">
              Yayasan kami terdaftar resmi dan memiliki izin operasional lengkap
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Akta Notaris',
                value: 'No. 123/2015',
                icon: '📜',
                description: 'Terdaftar di Notaris Budi Santoso, S.H.',
              },
              {
                title: 'SK Kemenkumham',
                value: 'AHU-0012345.AH.01.04',
                icon: '🏛️',
                description: 'Pengesahan sebagai Badan Hukum',
              },
              {
                title: 'NPWP Yayasan',
                value: '12.345.678.9-012.000',
                icon: '📋',
                description: 'Terdaftar sebagai Wajib Pajak',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="font-semibold text-neutral-800 mb-1">{item.title}</h3>
                <p className="text-primary font-bold mb-2">{item.value}</p>
                <p className="text-sm text-neutral-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
