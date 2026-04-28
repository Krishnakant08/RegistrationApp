// ─────────────────────────────────────────────────────────────
//  formatters.ts — display helpers
// ─────────────────────────────────────────────────────────────

/** Formats an ISO date string to a locale-aware display string. */
export const formatDate = (isoDate: string): string => {
  try {
    return new Date(isoDate).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'long', year: 'numeric',
    });
  } catch {
    return isoDate;
  }
};

/** Capitalises the first letter of each word. */
export const toTitleCase = (str: string): string =>
  str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

/** Returns initials from a full name. */
export const getInitials = (name: string): string =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
