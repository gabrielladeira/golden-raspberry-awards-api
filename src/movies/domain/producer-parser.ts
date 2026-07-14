export function parseProducers(rawProducers: string): string[] {
  if (!rawProducers) {
    return [];
  }

  return rawProducers
    .split(/,| and /i)
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
}
