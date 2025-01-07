import { useTheme } from "@/app/context/ThemeContext";

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="themeSelector" className="text-sm">Theme:</label>
      <select
        id="themeSelector"
        className="p-2 border rounded cursor-pointer bg-white dark:bg-gray-800"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
      >
        <option value="">System Default</option>
        <option value="dark-2">Dark 2</option>
        <option value="red-gold">Red & Gold</option>
      </select>
    </div>
  );
};

export default ThemeSwitcher;
