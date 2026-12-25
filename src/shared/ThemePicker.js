import { useEffect, useState } from 'react';
import { FiMonitor, FiSun, FiMoon } from 'react-icons/fi';

const modes = ['system', 'light', 'dark'];
const icons = { system: FiMonitor, light: FiSun, dark: FiMoon };

export default function ThemePicker() {
  const [theme, setTheme] = useState(() => 'system');

  useEffect(() => { setTheme(document.documentElement.dataset.theme || "system"); }, []);

  const value = modes[(modes.indexOf(theme) + 1) % modes.length];
  const Icon = icons[theme];
  const label = 'Theme: ' + theme + '. Switch to ' + value + ' mode';
  function changeTheme() {
    document.documentElement.dataset.theme = value;
    setTheme(value);
    try {
      localStorage.setItem('portfolio-theme', value);
    } catch {
      // The selection still applies for this visit if storage is unavailable.
    }
  }

  return <button className="theme-icon" type="button" onClick={changeTheme} title={label} aria-label={label}>
    <Icon size={19} aria-hidden="true"/>
  </button>;
}
