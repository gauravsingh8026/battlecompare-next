import { useTheme } from "@/app/context/ThemeContext";
import { FaDesktop, FaSun, FaMoon, FaPalette } from "react-icons/fa";

const themes = ["system", "light", "dark", "red-gold", "midnight"];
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
      case "light":
        return <FaSun className="text-yellow-500" />;
      case "dark":
        return <FaMoon className="text-gray-900" />;
      case "red-gold":
        return <FaPalette className="text-red-500" />;
      case "midnight":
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
