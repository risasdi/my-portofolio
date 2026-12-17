export interface Campaign {
  url: string;
  source: string;
  medium: string;
  campaign: string;
}

export function webLink(input: Campaign): string | null {
  const raw = input.url.trim();
  if (!raw || /[\\\r\n]/.test(raw)) return null;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw);
  } catch {
    return null;
  }
  if (url.username || url.password || !url.hostname.includes('.') ||
      url.hostname.split('.').some(part => !part)) return null;

  for (const field of ['source', 'medium', 'campaign'] as const) {
    const name = 'utm_' + field;
    const value = input[field].trim();
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  return url.href;
}

export function waLink(phone: string, message: string): string | null {
  const digits = phone.trim().replace(/[\s()-]/g, '').replace(/^\+/, '').replace(/^08/, '628');
  if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
  const base = 'https://wa.me/' + digits;
  return message.trim() ? base + '?text=' + encodeURIComponent(message.trim()) : base;
}
