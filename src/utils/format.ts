/** Format tanggal Indonesia, mis. "20 November 2026". Pakai UTC agar tidak bergeser sehari. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Estimasi menit baca dari isi mentah MDX (kode & tag dibuang, minimal 1 menit). */
export function readingTime(body: string, wordsPerMinute = 200): number {
  const text = body
    .replace(/^import .*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\[\]()!-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}