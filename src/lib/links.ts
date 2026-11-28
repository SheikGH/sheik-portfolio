import { isSafeHttpUrl } from "./validation";

/**
 * True when a configured value is a real http(s) URL (not a placeholder).
 */
export function isConfiguredHttpUrl(value: string): boolean {
  if (!value || value.includes("YOUR_")) {
    return false;
  }

  return isSafeHttpUrl(value);
}

/**
 * True when email looks real and is not a portfolio placeholder.
 */
export function isConfiguredEmail(value: string): boolean {
  if (!value || value.includes("YOUR_")) {
    return false;
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Normalize pathnames for active-link comparison with trailingSlash exports.
 */
export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function isActivePath(pathname: string, href: string): boolean {
  const current = normalizePathname(pathname);
  const target = normalizePathname(href);

  if (target === "/") {
    return current === "/";
  }

  return current === target || current.startsWith(target);
}
