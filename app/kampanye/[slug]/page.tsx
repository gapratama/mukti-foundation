import { notFound } from 'next/navigation';
import { campaigns, getCampaignBySlug, formatCurrency } from '@/lib/data';
import { ProgressBar, Badge } from '@/components/ui';
import { DonationForm } from '@/components/forms';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return campaigns.map((campaign) => ({
    slug: campaign.slug,
  }));
}

export default async function CampaignDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);

  if (!campaign) {
    notFound();
  }

  const progress = (campaign.collected / campaign.target) * 100;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="relative h-[300px] md:h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${campaign.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        <div className="container-custom relative h-full flex flex-col justify-end pb-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="primary">{campaign.category}</Badge>
            {campaign.status === 'completed' && (
              <Badge variant="success">Selesai</Badge>
            )}
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-white max-w-3xl">
            {campaign.title}
          </h1>
        </div>
      </div>

      <div className="container-custom py-8 md:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <ProgressBar progress={progress} size="lg" showLabel />

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-neutral-50 rounded-xl">
                  <p className="text-2xl md:text-3xl font-bold text-primary">
                    {formatCurrency(campaign.collected)}
                  </p>
                  <p className="text-sm text-neutral-500">Terkumpul</p>
                </div>
                <div className="text-center p-4 bg-neutral-50 rounded-xl">
                  <p className="text-2xl md:text-3xl font-bold text-neutral-800">
                    {campaign.donorCount}
                  </p>
                  <p className="text-sm text-neutral-500">Donatur</p>
                </div>
                <div className="text-center p-4 bg-neutral-50 rounded-xl">
                  <p className="text-2xl md:text-3xl font-bold text-neutral-800">
                    {campaign.daysLeft > 0 ? campaign.daysLeft : '-'}
                  </p>
                  <p className="text-sm text-neutral-500">Hari Lagi</p>
                </div>
              </div>

              <p className="text-sm text-neutral-500 mt-4 text-center">
                Target: {formatCurrency(campaign.target)}
              </p>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">Tentang Kampanye</h2>
              <div className="prose prose-neutral max-w-none">
                {campaign.longDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-neutral-600 mb-4 whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Updates */}
            {campaign.updates.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-neutral-800 mb-4">Update Kampanye</h2>
                <div className="space-y-4">
                  {campaign.updates.map((update) => (
                    <div
                      key={update.id}
                      className="border-l-4 border-primary pl-4 py-2"
                    >
                      <p className="text-sm text-neutral-500">{update.date}</p>
                      <h3 className="font-semibold text-neutral-800">{update.title}</h3>
                      <p className="text-neutral-600 mt-1">{update.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Donors */}
            {campaign.recentDonors.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-neutral-800 mb-4">Donatur Terbaru</h2>
                <div className="space-y-4">
                  {campaign.recentDonors.map((donor) => (
                    <div
                      key={donor.id}
                      className="flex items-start gap-4 p-4 bg-neutral-50 rounded-xl"
                    >
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold">
                          {donor.isAnonymous ? '?' : donor.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-neutral-800">
                              {donor.isAnonymous ? 'Hamba Allah' : donor.name}
                            </p>
                            <p className="text-sm text-neutral-500">{donor.date}</p>
                          </div>
                          <p className="font-bold text-primary">
                            {formatCurrency(donor.amount)}
                          </p>
                        </div>
                        {donor.message && (
                          <p className="text-neutral-600 mt-2 text-sm italic">
                            &ldquo;{donor.message}&rdquo;
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <DonationForm
                campaignTitle={campaign.title}
                campaignSlug={campaign.slug}
              />

              {/* Share */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">
                <h3 className="font-semibold text-neutral-800 mb-4">Bagikan Kampanye</h3>
                <div className="flex gap-3">
                  {['WhatsApp', 'Facebook', 'Twitter', 'Copy'].map((platform) => (
                    <button
                      key={platform}
                      className="flex-1 p-3 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors"
                      title={platform}
                    >
                      <span className="text-lg">
                        {platform === 'WhatsApp' && '💬'}
                        {platform === 'Facebook' && '📘'}
                        {platform === 'Twitter' && '🐦'}
                        {platform === 'Copy' && '🔗'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
