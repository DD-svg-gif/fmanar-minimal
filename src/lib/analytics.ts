type Clarity = (...args: unknown[]) => void;

// Send catalog metadata only; never send form values, email addresses or URLs.
export function trackEvent(name: string, tags: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const clarity = (window as Window & { clarity?: Clarity }).clarity;
  if (!clarity) return;
  for (const [key, value] of Object.entries(tags)) clarity('set', key, value);
  clarity('event', name);
}
