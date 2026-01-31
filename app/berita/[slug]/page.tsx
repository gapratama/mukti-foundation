import Link from 'next/link';
import { notFound } from 'next/navigation';
import { newsArticles, getNewsArticleBySlug } from '@/lib/data';
import { Badge, Button } from '@/components/ui';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function BeritaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = newsArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="relative h-[300px] md:h-[450px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${article.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="container-custom relative h-full flex flex-col justify-end pb-12">
          <Badge variant="primary" className="w-fit mb-4">{article.category}</Badge>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white max-w-4xl mb-4">
            {article.title}
          </h1>
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-white"
              style={{ backgroundImage: `url(${article.authorImage})` }}
            />
            <div>
              <p className="font-medium text-white">{article.author}</p>
              <p className="text-white/80">{article.date}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <article className="bg-white rounded-2xl p-6 md:p-10 shadow-sm">
              <div className="prose prose-lg prose-neutral max-w-none">
                {article.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-neutral-600 mb-6 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Share */}
              <div className="border-t border-neutral-100 pt-6 mt-8">
                <p className="font-semibold text-neutral-800 mb-4">Bagikan Artikel</p>
                <div className="flex gap-3">
                  {['WhatsApp', 'Facebook', 'Twitter', 'Copy Link'].map((platform) => (
                    <button
                      key={platform}
                      className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 rounded-lg text-sm font-medium text-neutral-700 transition-colors"
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Related Articles */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-lg text-neutral-800 mb-4">Artikel Terkait</h3>
                <div className="space-y-4">
                  {relatedArticles.map((related) => (
                    <Link
                      key={related.id}
                      href={`/berita/${related.slug}`}
                      className="flex gap-4 group"
                    >
                      <div
                        className="w-20 h-20 rounded-lg bg-cover bg-center flex-shrink-0"
                        style={{ backgroundImage: `url(${related.image})` }}
                      />
                      <div>
                        <h4 className="font-medium text-neutral-800 line-clamp-2 group-hover:text-primary transition-colors">
                          {related.title}
                        </h4>
                        <p className="text-sm text-neutral-500 mt-1">{related.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-primary to-primary-600 rounded-2xl p-6 text-center">
                <h3 className="font-bold text-xl text-white mb-2">Ingin Berkontribusi?</h3>
                <p className="text-white/80 mb-4 text-sm">
                  Jadilah bagian dari perubahan positif
                </p>
                <Button
                  href="/donasi"
                  className="!bg-white !text-primary hover:!bg-neutral-100"
                >
                  Donasi Sekarang
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
