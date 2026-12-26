type FirestoreDate = { toDate?: () => Date } | string | number | null | undefined;

export function toDate(value: FirestoreDate): Date | null {
  if (!value) return null;
  const d = typeof value === 'object' ? value.toDate?.() : new Date(value);
  return d && !Number.isNaN(d.getTime()) ? d : null;
}

/** "11 December 2026", or an empty string when the date is missing. */
export function formatPostDate(value: FirestoreDate): string {
  return toDate(value)?.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) ?? '';
}
