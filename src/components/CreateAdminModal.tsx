'use client'
import React, { useState } from 'react';
import { auth } from '@/lib/firebase';

interface CreateAdminModalProps {
  onClose: () => void;
  onCreated: (email: string) => void;
}

const CreateAdminModal: React.FC<CreateAdminModalProps> = ({ onClose, onCreated }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || password !== confirmPassword) return;

    setIsLoading(true);
    setError(null);
    try {
      const token = await auth.currentUser?.getIdToken();
      if (!token) {
        setError('Tekrar giriş yapın.');
        return;
      }

      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, displayName }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || typeof result?.email !== 'string') {
        setError(typeof result?.error === 'string' ? result.error : 'Yönetici hesabı oluşturulamadı.');
        return;
      }

      onCreated(result.email);
    } catch {
      setError('İstek tamamlanamadı. Tekrar deneyin.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(21,20,18,0.82)] p-4 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-labelledby="create-admin-title" className="w-full max-w-md rounded-[24px] border border-[rgba(212,175,55,0.22)] bg-[rgba(21,20,18,0.94)] shadow-[0_30px_80px_rgba(0,0,0,0.34)]">
        <div className="flex items-center justify-between border-b border-[rgba(212,175,55,0.18)] p-6">
          <h3 id="create-admin-title" className="text-lg font-semibold text-[var(--lale-ivory)]">Yeni Admin Oluştur</h3>
          <button
            onClick={onClose}
            aria-label="Kapat"
            disabled={isLoading}
            className="text-[rgba(251,250,246,0.56)] hover:text-[var(--lale-gold)]"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="displayName" className="block text-sm font-medium text-[rgba(251,250,246,0.72)] mb-2">
              Ad Soyad
            </label>
            <input
              type="text"
              id="displayName"
              maxLength={100}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              placeholder="Admin adı"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[rgba(251,250,246,0.72)] mb-2">
              E-posta
            </label>
            <input
              type="email"
              id="email"
              autoComplete="off"
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              placeholder="admin@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[rgba(251,250,246,0.72)] mb-2">
              Şifre
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="En az 12 karakter"
                required
                autoComplete="new-password"
                minLength={12}
                maxLength={128}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2 text-[rgba(251,250,246,0.56)] hover:text-[var(--lale-gold)]"
              >
                {showPassword ? (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9.27-3.11-11-7.5a11.645 11.645 0 013.77-4.65M9.88 9.88a3 3 0 104.24 4.24M6.1 6.1l11.8 11.8" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-[rgba(251,250,246,0.72)] mb-2">
              Şifre Tekrar
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="••••••••"
                required
                autoComplete="new-password"
                minLength={12}
                maxLength={128}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2 text-[rgba(251,250,246,0.56)] hover:text-[var(--lale-gold)]"
              >
                {showConfirmPassword ? (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9.27-3.11-11-7.5a11.645 11.645 0 013.77-4.65M9.88 9.88a3 3 0 104.24 4.24M6.1 6.1l11.8 11.8" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {password !== confirmPassword && confirmPassword && (
            <div className="text-red-600 text-sm">
              Şifreler eşleşmiyor
            </div>
          )}

          {error && (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 text-[rgba(251,250,246,0.72)] bg-[rgba(251,250,246,0.08)] hover:bg-[rgba(251,250,246,0.12)] rounded-lg transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={isLoading || password !== confirmPassword}
              className={`px-4 py-2 text-white rounded-lg transition-colors ${
                isLoading || password !== confirmPassword
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-[var(--lale-gold)] hover:bg-[var(--lale-gold-soft)] text-[var(--lale-emerald-deep)]'
              }`}
            >
              {isLoading ? 'Oluşturuluyor...' : 'Admin Oluştur'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAdminModal;
