import { Campaign } from '@/lib/data';
import { CampaignCard } from '../ui';
import { Button } from '../ui';

interface CampaignGridProps {
  campaigns: Campaign[];
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
  columns?: 2 | 3 | 4;
}

export default function CampaignGrid({
  campaigns,
  title = 'Kampanye Unggulan',
  subtitle = 'Pilih program yang ingin Anda dukung dan jadilah bagian dari perubahan.',
  showViewAll = true,
  columns = 3,
}: CampaignGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && <h2 className="heading-2 mb-4">{title}</h2>}
            {subtitle && (
              <p className="body-text max-w-2xl mx-auto">{subtitle}</p>
            )}
          </div>
        )}

        <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6 md:gap-8`}>
          {campaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              slug={campaign.slug}
              title={campaign.title}
              description={campaign.description}
              image={campaign.image}
              category={campaign.category}
              target={campaign.target}
              collected={campaign.collected}
              daysLeft={campaign.daysLeft}
              donorCount={campaign.donorCount}
            />
          ))}
        </div>

        {showViewAll && (
          <div className="text-center mt-10">
            <Button href="/kampanye" variant="outline" size="lg">
              Lihat Semua Kampanye
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
