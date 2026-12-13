import { useTheme } from "next-themes";
import { Palette } from "lucide-react";
import styles from "./arena.module.css";

const themes = [
  "light-light",
  "dark-dark",
  "light-red_gold",
  "dark-midnight",
  "light-fiery_blaze",
  "dark-blue_black",
];
const ThemeSwitcher = () => {
  // debugger;
  const { theme, setTheme } = useTheme();
  // Get next theme in order
  const nextTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const newTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(newTheme);
  };

  const themeName = theme && theme !== 'system' ? (theme.includes('-') ? theme.split('-')[1].replace("_", " "):theme) : 'system';
  return (
    <button
      aria-label={`Switch theme. Current: ${themeName}`}
      title={`Switch theme · ${themeName}`}
      className={styles.iconButton}
      onClick={nextTheme}
    >
      <Palette size={19} />
    </button>
  );
};

export default ThemeSwitcher;
