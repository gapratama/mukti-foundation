import { Button } from '../ui';

export default function About() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div
              className="w-full h-[400px] rounded-3xl bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop)',
              }}
            />
            {/* Accent */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-secondary/10 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
              Tentang Kami
            </div>

            <h2 className="heading-2 mb-6">
              Menyebarkan Kebaikan Sejak 2015
            </h2>

            <p className="body-text mb-4">
              Yayasan Salam Mukti Foundation didirikan pada tahun 2015 dengan visi sederhana:
              membantu mereka yang membutuhkan dan menyebarkan kebaikan kepada sesama.
            </p>

            <p className="body-text mb-6">
              Selama lebih dari 9 tahun, kami telah membantu ribuan penerima manfaat melalui
              berbagai program di bidang pendidikan, kesehatan, sosial, dan keagamaan.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="p-4 bg-neutral-50 rounded-xl">
                <h4 className="text-2xl font-bold text-primary mb-1">9+</h4>
                <p className="text-sm text-neutral-500">Tahun Pengalaman</p>
              </div>
              <div className="p-4 bg-neutral-50 rounded-xl">
                <h4 className="text-2xl font-bold text-secondary mb-1">25K+</h4>
                <p className="text-sm text-neutral-500">Penerima Manfaat</p>
              </div>
            </div>

            <Button href="/tentang" variant="secondary">
              Selengkapnya Tentang Kami
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
