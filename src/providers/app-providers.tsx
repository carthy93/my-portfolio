"use client";

import { ReactNode, useEffect } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/store";
import { useAppSelector, useAppDispatch } from "@/hooks/useAppRedux";
import { updateCurrentTheme } from "@/store/slices/themeSlice";

/**
 * Theme Provider Component
 *
 * What it does:
 * 1. Applies dark/light class to HTML element
 * 2. Updates theme automatically in auto mode
 * 3. Listens for system theme changes
 */
function ThemeProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const { currentTheme, mode } = useAppSelector((state) => state.theme);

  /**
   * Apply theme class to HTML element
   * This is how Tailwind dark mode works
   */
  useEffect(() => {
    const root = window.document.documentElement;

    // Remove both classes first
    root.classList.remove("light", "dark");

    // Add current theme class
    root.classList.add(currentTheme);

    // Also set as attribute for additional styling options
    root.setAttribute("data-theme", currentTheme);
  }, [currentTheme]);

  /**
   * Auto-update theme every minute when in auto mode
   * This ensures theme changes at 6 AM and 6 PM
   */
  useEffect(() => {
    if (mode === "auto") {
      // Check immediately
      dispatch(updateCurrentTheme());

      // Then check every minute
      const interval = setInterval(() => {
        dispatch(updateCurrentTheme());
      }, 60000); // 60 seconds

      return () => clearInterval(interval);
    }
  }, [mode, dispatch]);

  /**
   * Listen for system theme changes
   * Only applies when mode is 'system'
   */
  useEffect(() => {
    if (mode === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      const handleChange = () => {
        dispatch(updateCurrentTheme());
      };

      // Modern browsers
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
      }
      // Older browsers
      else {
        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
      }
    }
  }, [mode, dispatch]);

  return <>{children}</>;
}

/**
 * Loading Component shown while Redux persisted state loads
 */
function LoadingFallback() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background">
      <div className="space-y-4 text-center">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
          <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-muted-foreground animate-pulse">
          Loading portfolio...
        </p>
      </div>
    </div>
  );
}

/**
 * Main App Providers
 *
 * Order matters here:
 * 1. Redux Provider - Makes store available
 * 2. PersistGate - Waits for persisted state to load
 * 3. ThemeProvider - Needs Redux to work
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingFallback />} persistor={persistor}>
        <ThemeProvider>{children}</ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

/**
 * Client-only wrapper to prevent SSR issues
 * Next.js renders on server first, but Redux/theme needs browser
 */
export function ClientProviders({ children }: { children: ReactNode }) {
  // Only render on client side
  useEffect(() => {
    // Initialize theme on mount
    const root = window.document.documentElement;
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      root.classList.add(JSON.parse(savedTheme).currentTheme || "light");
    }
  }, []);

  return <AppProviders>{children}</AppProviders>;
}
