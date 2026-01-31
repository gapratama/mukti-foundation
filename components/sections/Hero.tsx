import { Button } from '../ui';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-warm-bg via-primary-50 to-secondary-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px] py-12 md:py-20">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Yayasan Salam Mukti Foundation
            </div>

            <h1 className="heading-1 mb-6 !leading-tight">
              Bersama Kita <span className="text-primary">Berbagi</span>,
              <br />
              Bersama Kita <span className="text-secondary">Peduli</span>
            </h1>

            <p className="body-text mb-8 max-w-xl mx-auto lg:mx-0">
              Bergabunglah bersama ribuan donatur dalam menyebarkan kebaikan.
              Setiap rupiah yang Anda donasikan membawa harapan baru bagi mereka yang membutuhkan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button href="/donasi" size="lg">
                Donasi Sekarang
              </Button>
              <Button href="/kampanye" variant="outline" size="lg">
                Lihat Kampanye
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 mt-10 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-neutral-200"
                    style={{
                      backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`,
                      backgroundSize: 'cover',
                    }}
                  />
                ))}
              </div>
              <div className="text-left">
                <p className="font-bold text-neutral-800">12,500+</p>
                <p className="text-sm text-neutral-500">Donatur Aktif</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              <div
                className="w-full h-[500px] rounded-3xl bg-cover bg-center shadow-2xl"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=1000&fit=crop)',
                }}
              />

              {/* Floating Card */}
              <div className="absolute -left-8 bottom-20 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-neutral-800">85+ Program</p>
                    <p className="text-sm text-neutral-500">Berhasil Terlaksana</p>
                  </div>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute -right-4 top-20 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-neutral-800">Rp 2.5M+</p>
                    <p className="text-sm text-neutral-500">Total Donasi</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-10 right-10 w-full h-full bg-primary/10 rounded-3xl -z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
