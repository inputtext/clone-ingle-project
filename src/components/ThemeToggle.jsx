import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ theme = "dark", onToggle, className = "" }) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      className={("theme-toggle " + className).trim()}
      onClick={onToggle}
      aria-label={"Switch to " + nextTheme + " mode"}
      title={"Switch to " + nextTheme + " mode"}
      aria-pressed={theme === "light"}
    >
      <span className="theme-toggle-icon" key={theme}>
        <Icon size={16} strokeWidth={1.8} />
      </span>
      <span className="theme-toggle-label">{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
