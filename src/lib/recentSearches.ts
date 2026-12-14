export const MAX_RECENT_SEARCHES = 5;

/** Adds a committed search to the front of the history (case-insensitive de-duplication). */
export function addRecentSearch(history: string[], term: string): string[] {
  const clean = term.trim();
  if (clean.length < 2) return history;
  return [clean, ...history.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, MAX_RECENT_SEARCHES);
}
