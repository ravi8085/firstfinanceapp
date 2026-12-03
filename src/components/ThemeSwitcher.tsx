import { Moon } from 'lucide-react';
import { useEffect } from 'react';
import { setChanakyaTheme } from '@/lib/theme';

export default function ThemeSwitcher() {
  useEffect(() => { setChanakyaTheme(); }, []);

  return <div className="chanakya-theme-switch theme-mode-label" aria-label="Appearance: Sovereign Dark">
    <Moon size={15} aria-hidden="true" /><span>Sovereign Dark</span><span className="theme-short-label">Dark</span>
  </div>;
}
