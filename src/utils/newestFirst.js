export function newestFirst(records) {
  return [...records].sort((a, b) =>
    Number(Boolean(b.current)) - Number(Boolean(a.current)) ||
    (b.sortDate || '').localeCompare(a.sortDate || '')
  );
}
