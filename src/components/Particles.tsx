import { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";

const PARTICLE_COUNT = 40;

export default function Particles() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("Particles must be used inside ThemeProvider");
  }

  const { theme } = context;

  useEffect(() => {
    // This effect runs whenever the theme changes
    // forcing React to re-render particles
  }, [theme]);

  return (
    <div className="particles">
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
        const size = Math.random() * 6 + 2;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;

        return (
          <span
            key={`${theme}-${i}`} // 👈 IMPORTANT: forces refresh on theme change
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}