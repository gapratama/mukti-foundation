'use client';

import { useState } from 'react';
import { campaigns, formatCurrency } from '@/lib/data';
import { Button, Input, Badge } from '@/components/ui';

const presetAmounts = [50000, 100000, 250000, 500000, 1000000, 2500000, 5000000, 10000000];

const paymentMethods = [
  {
    category: 'Transfer Bank',
    icon: '🏦',
    methods: [
      { name: 'BCA', image: '/images/bca.png' },
      { name: 'Mandiri', image: '/images/mandiri.png' },
      { name: 'BNI', image: '/images/bni.png' },
      { name: 'BRI', image: '/images/bri.png' },
    ],
  },
  {
    category: 'E-Wallet',
    icon: '📱',
    methods: [
      { name: 'GoPay', image: '/images/gopay.png' },
      { name: 'OVO', image: '/images/ovo.png' },
      { name: 'DANA', image: '/images/dana.png' },
      { name: 'LinkAja', image: '/images/linkaja.png' },
    ],
  },
  {
    category: 'QRIS',
    icon: '📲',
    methods: [
      { name: 'QRIS', image: '/images/qris.png' },
    ],
  },
];

export default function DonasiPage() {
  const [step, setStep] = useState(1);
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [amount, setAmount] = useState(100000);
  const [customAmount, setCustomAmount] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('BCA');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const activeCampaigns = campaigns.filter((c) => c.status === 'active');

  const handleAmountSelect = (value: number) => {
    setAmount(value);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setCustomAmount(value);
    if (value) {
      setAmount(parseInt(value));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    alert('Terima kasih! Ini adalah prototype, pembayaran tidak diproses secara real.');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary via-primary-600 to-secondary py-12 md:py-16">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Donasi
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Setiap rupiah yang Anda berikan adalah harapan baru bagi mereka yang membutuhkan
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="container-custom -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {['Pilih Kampanye', 'Nominal', 'Data Donatur', 'Pembayaran'].map((label, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step > index + 1
                        ? 'bg-secondary text-white'
                        : step === index + 1
                        ? 'bg-primary text-white'
                        : 'bg-neutral-200 text-neutral-500'
                    }`}
                  >
                    {step > index + 1 ? '✓' : index + 1}
                  </div>
                  <span
                    className={`text-xs mt-2 hidden md:block ${
                      step >= index + 1 ? 'text-neutral-800' : 'text-neutral-400'
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {index < 3 && (
                  <div
                    className={`w-12 md:w-24 h-1 mx-2 rounded ${
                      step > index + 1 ? 'bg-secondary' : 'bg-neutral-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          {/* Step 1: Select Campaign */}
          {step === 1 && (
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-neutral-800 mb-6">
                Pilih Kampanye (Opsional)
              </h2>

              <div className="mb-6">
                <button
                  onClick={() => setSelectedCampaign(null)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedCampaign === null
                      ? 'border-primary bg-primary/5'
                      : 'border-neutral-200 hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                      <span className="text-2xl">❤️</span>
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-800">Donasi Umum</p>
                      <p className="text-sm text-neutral-500">
                        Donasi akan dialokasikan ke program yang paling membutuhkan
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              <p className="text-sm font-medium text-neutral-600 mb-4">Atau pilih kampanye spesifik:</p>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {activeCampaigns.map((campaign) => (
                  <button
                    key={campaign.id}
                    onClick={() => setSelectedCampaign(campaign.slug)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      selectedCampaign === campaign.slug
                        ? 'border-primary bg-primary/5'
                        : 'border-neutral-200 hover:border-primary/50'
                    }`}
                  >
                    <div className="flex gap-4">
                      <div
                        className="w-20 h-20 rounded-lg bg-cover bg-center flex-shrink-0"
                        style={{ backgroundImage: `url(${campaign.image})` }}
                      />
                      <div className="flex-grow">
                        <div className="flex items-start justify-between">
                          <div>
                            <Badge variant="neutral" size="sm" className="mb-1">
                              {campaign.category}
                            </Badge>
                            <p className="font-semibold text-neutral-800">{campaign.title}</p>
                          </div>
                        </div>
                        <div className="mt-2">
                          <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${(campaign.collected / campaign.target) * 100}%` }}
                            />
                          </div>
                          <p className="text-xs text-neutral-500 mt-1">
                            {formatCurrency(campaign.collected)} dari {formatCurrency(campaign.target)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-end">
                <Button onClick={handleNext} size="lg">
                  Lanjutkan
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Amount */}
          {step === 2 && (
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-neutral-800 mb-6">
                Pilih Nominal Donasi
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handleAmountSelect(preset)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      amount === preset && !customAmount
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-neutral-200 hover:border-primary/50'
                    }`}
                  >
                    <span className="font-bold">{formatCurrency(preset)}</span>
                  </button>
                ))}
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-neutral-600 mb-2">
                  Atau masukkan nominal lain
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">Rp</span>
                  <input
                    type="text"
                    placeholder="0"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-neutral-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-xl"
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600 text-lg">Total Donasi</span>
                  <span className="text-3xl font-bold text-primary">{formatCurrency(amount)}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button onClick={handleBack} variant="outline" size="lg">
                  Kembali
                </Button>
                <Button onClick={handleNext} size="lg" className="flex-grow">
                  Lanjutkan
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Donor Info */}
          {step === 3 && (
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-neutral-800 mb-6">
                Data Donatur
              </h2>

              <div className="mb-6">
                <label className="flex items-center gap-3 cursor-pointer p-4 bg-neutral-50 rounded-xl">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-5 h-5 rounded border-neutral-300 text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="font-medium text-neutral-800">Sembunyikan nama saya</span>
                    <p className="text-sm text-neutral-500">Nama Anda akan ditampilkan sebagai &ldquo;Hamba Allah&rdquo;</p>
                  </div>
                </label>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Nama Lengkap"
                  name="name"
                  placeholder="Masukkan nama lengkap"
                  value={formData.name}
                  onChange={handleInputChange}
                  required={!isAnonymous}
                  disabled={isAnonymous}
                />

                <Input
                  label="Nomor WhatsApp"
                  type="tel"
                  name="phone"
                  placeholder="08xxxxxxxxxx"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <Input
                label="Email"
                type="email"
                name="email"
                placeholder="email@contoh.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <Input
                label="Pesan/Doa (Opsional)"
                as="textarea"
                name="message"
                placeholder="Tuliskan pesan atau doa untuk penerima manfaat..."
                value={formData.message}
                onChange={handleInputChange}
                rows={3}
              />

              <div className="flex gap-4 mt-6">
                <Button onClick={handleBack} variant="outline" size="lg">
                  Kembali
                </Button>
                <Button onClick={handleNext} size="lg" className="flex-grow">
                  Lanjutkan
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {step === 4 && (
            <div className="grid md:grid-cols-3 gap-6">
              {/* Payment Methods */}
              <div className="md:col-span-2 bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-neutral-800 mb-6">
                  Pilih Metode Pembayaran
                </h2>

                <div className="space-y-6">
                  {paymentMethods.map((category) => (
                    <div key={category.category}>
                      <p className="text-sm font-medium text-neutral-600 mb-3 flex items-center gap-2">
                        <span>{category.icon}</span>
                        {category.category}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {category.methods.map((method) => (
                          <button
                            key={method.name}
                            onClick={() => setSelectedPayment(method.name)}
                            className={`p-4 rounded-xl border-2 text-center transition-all ${
                              selectedPayment === method.name
                                ? 'border-primary bg-primary/5'
                                : 'border-neutral-200 hover:border-primary/50'
                            }`}
                          >
                            <span className="font-medium text-neutral-800">{method.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">
                  <Button onClick={handleBack} variant="outline" size="lg">
                    Kembali
                  </Button>
                  <Button onClick={handleSubmit} size="lg" className="flex-grow">
                    Bayar Sekarang
                  </Button>
                </div>
              </div>

              {/* Summary */}
              <div className="md:col-span-1">
                <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
                  <h3 className="font-bold text-neutral-800 mb-4">Ringkasan Donasi</h3>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Kampanye</span>
                      <span className="font-medium text-right max-w-[150px] truncate">
                        {selectedCampaign
                          ? campaigns.find((c) => c.slug === selectedCampaign)?.title
                          : 'Donasi Umum'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Donatur</span>
                      <span className="font-medium">
                        {isAnonymous ? 'Hamba Allah' : formData.name || '-'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Metode</span>
                      <span className="font-medium">{selectedPayment}</span>
                    </div>
                    <div className="border-t border-neutral-100 pt-3 mt-3">
                      <div className="flex justify-between">
                        <span className="font-semibold">Total</span>
                        <span className="font-bold text-primary text-lg">
                          {formatCurrency(amount)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-400 mt-4 text-center">
                    Ini adalah prototype. Pembayaran tidak diproses secara nyata.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
