export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateInput(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export function getMatchColor(score) {
  if (score == null || Number.isNaN(score)) return 'neutral';
  if (score >= 75) return 'high';
  if (score >= 50) return 'mid';
  return 'low';
}

export function companyInitial(name) {
  if (!name?.trim()) return '?';
  return name.trim().charAt(0).toUpperCase();
}
