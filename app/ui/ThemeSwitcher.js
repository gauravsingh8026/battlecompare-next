import { useTheme } from "next-themes";
import { FaDesktop, FaSun, FaMoon, FaPalette } from "react-icons/fa";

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

  // Select icon based on theme
  const getIcon = () => {
    switch (theme) {
      case "light-light":
        return <FaSun className="text-yellow-500" />;
      case "dark-dark":
        return <FaMoon className="text-gray-900" />;
      case "light-red_gold":
        return <FaPalette className="text-red-500" />;
      case "dark-midnight":
        return <FaPalette className="text-[var(--background)]" />;
      default:
        return <FaPalette className="text-[var(--background)]" />;
    }
  };
  // debugger;
  const themeName = theme && theme !== 'system' ? (theme.includes('-') ? theme.split('-')[1].replace("_", " "):theme) : 'system';
  return (
    <button
      className="flex items-center gap-2 p-2 rounded theme-btn-secondary"
      onClick={nextTheme}
    >
      {getIcon()}
      <span className="hidden sm:inline capitalize">{themeName}</span>
    </button>
  );
};

export default ThemeSwitcher;
