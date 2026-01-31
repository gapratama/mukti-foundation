import Link from 'next/link';
import ProgressBar from './ProgressBar';
import Badge from './Badge';

interface CampaignCardProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  category: string;
  target: number;
  collected: number;
  daysLeft: number;
  donorCount: number;
}

export function CampaignCard({
  slug,
  title,
  description,
  image,
  category,
  target,
  collected,
  daysLeft,
  donorCount,
}: CampaignCardProps) {
  const progress = (collected / target) * 100;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Link href={`/kampanye/${slug}`} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute top-3 left-3">
            <Badge variant="primary">{category}</Badge>
          </div>
          {daysLeft <= 7 && daysLeft > 0 && (
            <div className="absolute top-3 right-3">
              <Badge variant="warning">{daysLeft} hari lagi</Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-grow flex flex-col">
          <h3 className="font-bold text-lg text-neutral-800 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-neutral-500 text-sm mb-4 line-clamp-2 flex-grow">
            {description}
          </p>

          {/* Progress */}
          <div className="space-y-3">
            <ProgressBar progress={progress} />
            <div className="flex justify-between text-sm">
              <div>
                <p className="text-primary font-bold">{formatCurrency(collected)}</p>
                <p className="text-neutral-400">dari {formatCurrency(target)}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-neutral-700">{donorCount}</p>
                <p className="text-neutral-400">Donatur</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

interface NewsCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  author: string;
}

export function NewsCard({
  slug,
  title,
  excerpt,
  image,
  category,
  date,
  author,
}: NewsCardProps) {
  return (
    <Link href={`/berita/${slug}`} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute top-3 left-3">
            <Badge variant="secondary">{category}</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-grow flex flex-col">
          <div className="flex items-center text-sm text-neutral-400 mb-2">
            <span>{date}</span>
            <span className="mx-2">•</span>
            <span>{author}</span>
          </div>
          <h3 className="font-bold text-lg text-neutral-800 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-neutral-500 text-sm line-clamp-3 flex-grow">
            {excerpt}
          </p>
        </div>
      </div>
    </Link>
  );
}

interface TeamCardProps {
  name: string;
  role: string;
  image: string;
}

export function TeamCard({ name, role, image }: TeamCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 text-center p-6">
      <div
        className="w-32 h-32 mx-auto rounded-full bg-cover bg-center mb-4"
        style={{ backgroundImage: `url(${image})` }}
      />
      <h3 className="font-bold text-lg text-neutral-800">{name}</h3>
      <p className="text-neutral-500 text-sm">{role}</p>
    </div>
  );
}
