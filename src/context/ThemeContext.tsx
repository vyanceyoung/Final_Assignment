import { createContext, useState, ReactNode } from "react";

export type Theme = "DARK" | "LIGHT" | "OCEAN" | "FOREST";
type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};
export const ThemeContext = createContext<ThemeContextType | null>(null);
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("DARK");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={`theme-${theme}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}