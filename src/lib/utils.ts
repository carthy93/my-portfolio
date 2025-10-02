import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines class names intelligently
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a date to a readable string
 */
export function formatDate(date: Date | string | number): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

/**
 * Smooth scroll to element
 */
export function scrollToElement(elementId: string) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

/**
 * Check if we're on the server or client
 */
export const isServer = typeof window === "undefined";
export const isClient = !isServer;

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * TIME-BASED THEME DETECTION
 * Returns 'dark' or 'light' based on current time
 *
 * Schedule:
 * - 6:00 AM to 6:00 PM: Light mode
 * - 6:00 PM to 6:00 AM: Dark mode
 */
export function getTimeBasedTheme(): "dark" | "light" {
  const hour = new Date().getHours();

  // Dark mode from 6 PM (18:00) to 6 AM (06:00)
  if (hour >= 18 || hour < 6) {
    return "dark";
  }

  // Light mode from 6 AM to 6 PM
  return "light";
}

/**
 * Get system preference
 */
export function getSystemTheme(): "dark" | "light" {
  if (isServer) return "light";

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Determine theme based on mode
 */
export function getThemeByMode(
  mode: "dark" | "light" | "auto" | "system"
): "dark" | "light" {
  switch (mode) {
    case "dark":
      return "dark";
    case "light":
      return "light";
    case "system":
      return getSystemTheme();
    case "auto":
    default:
      return getTimeBasedTheme();
  }
}
