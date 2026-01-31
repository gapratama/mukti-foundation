'use client';

import { useState } from 'react';
import Link from 'next/link';
import { newsArticles } from '@/lib/data';
import { NewsCard, Badge } from '@/components/ui';

const categories = ['Semua', 'Kegiatan', 'Laporan', 'Inspirasi', 'Program'];

export default function BeritaPage() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredArticles = newsArticles.filter(
    (article) => selectedCategory === 'Semua' || article.category === selectedCategory
  );

  const featuredArticle = newsArticles[0];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary via-primary-600 to-secondary py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Berita & Artikel
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Update terbaru tentang kegiatan, laporan, dan kisah inspiratif
          </p>
        </div>
      </div>

      {/* Featured Article */}
      <div className="container-custom -mt-8 relative z-10">
        <Link href={`/berita/${featuredArticle.slug}`} className="block group">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div
                className="h-64 md:h-auto bg-cover bg-center"
                style={{ backgroundImage: `url(${featuredArticle.image})` }}
              />
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <Badge variant="primary" className="w-fit mb-4">Featured</Badge>
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-800 mb-3 group-hover:text-primary transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-neutral-600 mb-4">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${featuredArticle.authorImage})` }}
                  />
                  <div>
                    <p className="font-medium text-neutral-800">{featuredArticle.author}</p>
                    <p className="text-sm text-neutral-500">{featuredArticle.date}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Filters */}
      <div className="container-custom py-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="container-custom pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredArticles.map((article) => (
            <NewsCard
              key={article.id}
              slug={article.slug}
              title={article.title}
              excerpt={article.excerpt}
              image={article.image}
              category={article.category}
              date={article.date}
              author={article.author}
            />
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-neutral-700 mb-2">Tidak ada artikel</h3>
            <p className="text-neutral-500">Belum ada artikel dalam kategori ini</p>
          </div>
        )}
      </div>
    </div>
  );
}
