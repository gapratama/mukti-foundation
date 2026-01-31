'use client';

import { useState } from 'react';
import { Button, Input } from '../ui';
import { formatCurrency } from '@/lib/data';

interface DonationFormProps {
  campaignTitle?: string;
  campaignSlug?: string;
}

const presetAmounts = [50000, 100000, 250000, 500000, 1000000, 2500000];

export default function DonationForm({ campaignTitle }: DonationFormProps) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(100000);
  const [customAmount, setCustomAmount] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      alert('Terima kasih! Ini adalah prototype, pembayaran tidak diproses secara real.');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-600 p-6">
        <h3 className="text-xl font-bold text-white">
          {campaignTitle ? `Donasi untuk ${campaignTitle}` : 'Form Donasi'}
        </h3>
        <p className="text-white/80 text-sm mt-1">
          Langkah {step} dari 3
        </p>
        {/* Progress */}
        <div className="flex gap-2 mt-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full ${
                s <= step ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        {/* Step 1: Amount Selection */}
        {step === 1 && (
          <div>
            <p className="font-medium text-neutral-700 mb-4">Pilih Nominal Donasi</p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  type="button"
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

            <div className="mb-6">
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
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="bg-primary/5 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-neutral-600">Total Donasi</span>
                <span className="text-2xl font-bold text-primary">{formatCurrency(amount)}</span>
              </div>
            </div>

            <Button type="submit" fullWidth size="lg">
              Lanjutkan
            </Button>
          </div>
        )}

        {/* Step 2: Donor Info */}
        {step === 2 && (
          <div>
            <p className="font-medium text-neutral-700 mb-4">Data Donatur</p>

            <div className="mb-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-5 h-5 rounded border-neutral-300 text-primary focus:ring-primary"
                />
                <span className="text-neutral-700">Sembunyikan nama saya (Hamba Allah)</span>
              </label>
            </div>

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
              label="Email"
              type="email"
              name="email"
              placeholder="email@contoh.com"
              value={formData.email}
              onChange={handleInputChange}
              required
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

            <Input
              label="Pesan/Doa (Opsional)"
              as="textarea"
              name="message"
              placeholder="Tuliskan pesan atau doa..."
              value={formData.message}
              onChange={handleInputChange}
              rows={3}
            />

            <div className="flex gap-3 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                Kembali
              </Button>
              <Button type="submit" className="flex-1">
                Lanjutkan
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div>
            <p className="font-medium text-neutral-700 mb-4">Pilih Metode Pembayaran</p>

            {/* Summary */}
            <div className="bg-neutral-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-neutral-600">Nominal Donasi</span>
                <span className="font-semibold">{formatCurrency(amount)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-neutral-600">Donatur</span>
                <span className="font-semibold">{isAnonymous ? 'Hamba Allah' : formData.name}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-neutral-200">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-primary">{formatCurrency(amount)}</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {[
                { name: 'Transfer Bank', icon: '🏦', options: 'BCA, Mandiri, BNI, BRI' },
                { name: 'E-Wallet', icon: '📱', options: 'GoPay, OVO, DANA, LinkAja' },
                { name: 'QRIS', icon: '📲', options: 'Scan QR dari aplikasi apapun' },
              ].map((method) => (
                <label
                  key={method.name}
                  className="flex items-center gap-4 p-4 rounded-xl border-2 border-neutral-200 cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <input
                    type="radio"
                    name="payment"
                    className="w-5 h-5 text-primary focus:ring-primary"
                    defaultChecked={method.name === 'Transfer Bank'}
                  />
                  <span className="text-2xl">{method.icon}</span>
                  <div>
                    <p className="font-semibold text-neutral-800">{method.name}</p>
                    <p className="text-sm text-neutral-500">{method.options}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1"
              >
                Kembali
              </Button>
              <Button type="submit" className="flex-1">
                Bayar Sekarang
              </Button>
            </div>

            <p className="text-xs text-center text-neutral-400 mt-4">
              Ini adalah prototype. Tidak ada transaksi nyata yang dilakukan.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
