import { useTheme } from "@/app/context/ThemeContext";
import { FaDesktop, FaSun, FaMoon, FaPalette } from "react-icons/fa";

const themes = ["light-light", "dark-dark", "light-red-gold", "dark-midnight"];
const ThemeSwitcher = () => {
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
      case "light-red-gold":
        return <FaPalette className="text-red-500" />;
      case "dark-midnight":
        return <FaPalette className="text-[#90CAF9]" />;
      default:
        return <FaDesktop className="text-blue-500" />;
    }
  };
  return (
    <button
      className="flex items-center gap-2 p-2 rounded theme-btn-secondary"
      onClick={nextTheme}
    >
        {getIcon()}
        <span className="hidden sm:inline capitalize">
          {theme.replace("-", " ")}
        </span>
     
    </button>
  );
};

export default ThemeSwitcher;
