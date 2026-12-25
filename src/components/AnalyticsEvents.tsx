import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') ?? '';
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) trackEvent('whatsapp_click');
      else if (/^mailto:/i.test(href)) trackEvent('email_click');
      else if (/^tel:/i.test(href)) trackEvent('phone_click');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
