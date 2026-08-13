import { createContext } from "react";

export const ThemeProvider = createContext<{
  isDark: boolean;
  setIsDark: () => void;
}>({
  isDark: true,
  setIsDark: () => {},
});
