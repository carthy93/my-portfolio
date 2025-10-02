import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getThemeByMode } from "@/lib/utils";

export type ThemeMode = "dark" | "light" | "auto" | "system";
export type Theme = "dark" | "light";

interface ThemeState {
  mode: ThemeMode; // User's preference (auto, dark, light, system)
  currentTheme: Theme; // Actual theme being displayed
  lastManualChange?: number; // Timestamp of last manual change
}

/**
 * Initial state with AUTO mode by default
 */
const initialState: ThemeState = {
  mode: "auto", // Default to auto (time-based)
  currentTheme: "light", // Will be updated on client
};

/**
 * Theme Slice
 */
const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    /**
     * Set theme mode (auto, dark, light, system)
     */
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      state.currentTheme = getThemeByMode(action.payload);
      state.lastManualChange = Date.now();
    },

    /**
     * Update current theme (called by auto-update interval)
     */
    updateCurrentTheme: (state) => {
      // Only update if in auto or system mode
      if (state.mode === "auto" || state.mode === "system") {
        const newTheme = getThemeByMode(state.mode);
        state.currentTheme = newTheme;
      }
    },

    /**
     * Toggle between dark and light
     */
    toggleTheme: (state) => {
      if (state.currentTheme === "dark") {
        state.mode = "light";
        state.currentTheme = "light";
      } else {
        state.mode = "dark";
        state.currentTheme = "dark";
      }
      state.lastManualChange = Date.now();
    },
  },
});

export const { setThemeMode, updateCurrentTheme, toggleTheme } =
  themeSlice.actions;
export default themeSlice.reducer;
