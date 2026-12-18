const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(href: string): string {
  if (/^https?:\/\//i.test(href) || href.startsWith("mailto:")) return href;
  if (!href.startsWith("/")) return href;
  return `${basePath}${href}`;
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
