'use client';

import { useState } from 'react';
import { campaigns } from '@/lib/data';
import { CampaignCard } from '@/components/ui';

const categories = ['Semua', 'Pendidikan', 'Kesehatan', 'Sosial', 'Keagamaan', 'Infrastruktur'];
const statuses = ['Semua', 'Aktif', 'Selesai'];

export default function KampanyePage() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedStatus, setSelectedStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchCategory = selectedCategory === 'Semua' || campaign.category === selectedCategory;
    const matchStatus =
      selectedStatus === 'Semua' ||
      (selectedStatus === 'Aktif' && campaign.status === 'active') ||
      (selectedStatus === 'Selesai' && campaign.status === 'completed');
    const matchSearch =
      campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchCategory && matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary-600 to-secondary py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Kampanye & Program
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Pilih program yang ingin Anda dukung dan jadilah bagian dari perubahan positif.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="container-custom -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari kampanye..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-xl border-2 border-neutral-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <p className="text-sm font-medium text-neutral-600 mb-2">Kategori</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-primary text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-neutral-600 mb-2">Status</p>
              <div className="flex gap-2">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedStatus === status
                        ? 'bg-secondary text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container-custom py-12">
        <div className="flex items-center justify-between mb-8">
          <p className="text-neutral-600">
            Menampilkan <span className="font-semibold">{filteredCampaigns.length}</span> kampanye
          </p>
        </div>

        {filteredCampaigns.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredCampaigns.map((campaign) => (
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
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-neutral-700 mb-2">Tidak ada kampanye ditemukan</h3>
            <p className="text-neutral-500">Coba ubah filter atau kata kunci pencarian Anda</p>
          </div>
        )}
      </div>
    </div>
  );
}
