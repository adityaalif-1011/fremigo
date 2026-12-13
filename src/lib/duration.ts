const UNIT_ALIASES: Record<string, 'year' | 'month' | 'week' | 'day'> = {
  tahun: 'year',
  year: 'year',
  years: 'year',
  bulan: 'month',
  month: 'month',
  months: 'month',
  minggu: 'week',
  week: 'week',
  weeks: 'week',
  hari: 'day',
  day: 'day',
  days: 'day',
};

/**
 * Menghitung expires_at dari tanggal pembelian + durasi produk.
 *
 * Durasi diambil dari kolom products.duration (teks bebas, mis. "6 Bulan",
 * "30 hari", "1 Tahun"). Bulan/tahun dihitung dengan setMonth/setFullYear
 * (bukan dikali hari), sehingga "6 Bulan" dari 19 Nov 2026 = 19 Mei 2027.
 *
 * Jika durasi tidak terbaca, fallback ke 30 hari (perilaku lama).
 */
export function computeExpiresAt(
  purchasedAt: Date,
  duration?: string | null
): Date {
  const expires = new Date(purchasedAt.getTime());

  const match = duration
    ?.toLowerCase()
    .match(
      /(\d+)\s*(tahun|years?|bulan|months?|minggu|weeks?|hari|days?)/
    );

  const value = match ? parseInt(match[1], 10) : NaN;
  const unit = match ? UNIT_ALIASES[match[2]] : undefined;

  if (!unit || !Number.isFinite(value) || value <= 0) {
    expires.setDate(expires.getDate() + 30);
    return expires;
  }

  switch (unit) {
    case 'year':
      expires.setFullYear(expires.getFullYear() + value);
      break;
    case 'month':
      expires.setMonth(expires.getMonth() + value);
      break;
    case 'week':
      expires.setDate(expires.getDate() + value * 7);
      break;
    case 'day':
      expires.setDate(expires.getDate() + value);
      break;
  }

  return expires;
}
