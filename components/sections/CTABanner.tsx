import { Button } from '../ui';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

export default function CTABanner({
  title = 'Mulai Berbagi Kebaikan Hari Ini',
  subtitle = 'Setiap donasi, sekecil apapun, membawa dampak besar bagi mereka yang membutuhkan.',
  primaryButtonText = 'Donasi Sekarang',
  primaryButtonHref = '/donasi',
  secondaryButtonText = 'Pelajari Lebih Lanjut',
  secondaryButtonHref = '/tentang',
}: CTABannerProps) {
  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary-600 to-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href={primaryButtonHref}
              size="lg"
              className="!bg-white !text-primary hover:!bg-neutral-100"
            >
              {primaryButtonText}
            </Button>
            <Button
              href={secondaryButtonHref}
              variant="outline"
              size="lg"
              className="!border-white !text-white hover:!bg-white/10"
            >
              {secondaryButtonText}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
