import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getChanakyaTheme, setChanakyaTheme, type ChanakyaTheme } from '@/lib/theme';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ChanakyaTheme>(getChanakyaTheme);
  useEffect(() => { setChanakyaTheme(theme); }, [theme]);

  return <div className="chanakya-theme-switch" role="group" aria-label="Choose appearance">
    <button type="button" aria-pressed={theme === 'light'} onClick={() => setTheme('light')}><Sun size={15} aria-hidden="true" /><span>Institutional Light</span><span className="theme-short-label">Light</span></button>
    <button type="button" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}><Moon size={15} aria-hidden="true" /><span>Sovereign Dark</span><span className="theme-short-label">Dark</span></button>
  </div>;
}
