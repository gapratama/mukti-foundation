import { financialReports, formatCurrency } from '@/lib/data';
import { Button } from '@/components/ui';
import { CTABanner } from '@/components/sections';

export default function TransparansiPage() {
  const latestReport = financialReports[0];

  const fundAllocation = [
    { category: 'Program Pendidikan', percentage: 40, color: 'bg-primary' },
    { category: 'Program Kesehatan', percentage: 25, color: 'bg-secondary' },
    { category: 'Program Sosial', percentage: 20, color: 'bg-accent' },
    { category: 'Program Keagamaan', percentage: 10, color: 'bg-purple-500' },
    { category: 'Operasional', percentage: 5, color: 'bg-neutral-400' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary via-primary-600 to-secondary py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Transparansi Keuangan
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Komitmen kami untuk akuntabilitas dan keterbukaan dalam pengelolaan dana
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="container-custom -mt-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-neutral-500 mb-1">Total Penerimaan {latestReport.year}</p>
            <p className="text-2xl font-bold text-neutral-800">{formatCurrency(latestReport.income)}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-neutral-500 mb-1">Total Penyaluran {latestReport.year}</p>
            <p className="text-2xl font-bold text-neutral-800">{formatCurrency(latestReport.expense)}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-sm text-neutral-500 mb-1">Penerima Manfaat {latestReport.year}</p>
            <p className="text-2xl font-bold text-neutral-800">{latestReport.beneficiaries.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Fund Allocation */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Alokasi Penggunaan Dana</h2>
            <p className="body-text max-w-2xl mx-auto">
              Distribusi penyaluran dana donasi berdasarkan program
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-neutral-50 rounded-2xl p-8">
              {/* Visual Bar */}
              <div className="flex rounded-xl overflow-hidden h-8 mb-8">
                {fundAllocation.map((item, index) => (
                  <div
                    key={index}
                    className={`${item.color} transition-all duration-500`}
                    style={{ width: `${item.percentage}%` }}
                    title={`${item.category}: ${item.percentage}%`}
                  />
                ))}
              </div>

              {/* Legend */}
              <div className="grid md:grid-cols-2 gap-4">
                {fundAllocation.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded ${item.color}`} />
                    <div className="flex-grow">
                      <p className="font-medium text-neutral-800">{item.category}</p>
                    </div>
                    <p className="font-bold text-neutral-800">{item.percentage}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Yearly Reports */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Laporan Tahunan</h2>
            <p className="body-text max-w-2xl mx-auto">
              Unduh laporan keuangan tahunan untuk transparansi penuh
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {financialReports.map((report) => (
              <div
                key={report.year}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="text-center mb-6">
                  <span className="text-5xl font-bold text-primary">{report.year}</span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Penerimaan</span>
                    <span className="font-semibold">{formatCurrency(report.income)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Penyaluran</span>
                    <span className="font-semibold">{formatCurrency(report.expense)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Penerima Manfaat</span>
                    <span className="font-semibold">{report.beneficiaries.toLocaleString()} orang</span>
                  </div>
                </div>

                <Button variant="outline" fullWidth>
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>

            <h2 className="heading-2 mb-6">Komitmen Transparansi Kami</h2>

            <div className="grid md:grid-cols-3 gap-6 text-left mt-10">
              {[
                {
                  title: 'Audit Independen',
                  description: 'Laporan keuangan diaudit oleh akuntan publik independen setiap tahun.',
                },
                {
                  title: 'Laporan Berkala',
                  description: 'Update penggunaan dana dilaporkan secara rutin kepada donatur.',
                },
                {
                  title: 'Akses Terbuka',
                  description: 'Semua laporan dapat diakses publik melalui website resmi.',
                },
              ].map((item, index) => (
                <div key={index} className="bg-neutral-50 rounded-xl p-6">
                  <h3 className="font-bold text-neutral-800 mb-2">{item.title}</h3>
                  <p className="text-neutral-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Yakin dengan Transparansi Kami?"
        subtitle="Donasi Anda akan dikelola dengan amanah dan tepat sasaran"
      />
    </div>
  );
}
