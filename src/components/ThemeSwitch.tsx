import React from 'react';
import { ThemeMode } from '../hooks/useThemeMode';
import { useDocLocale } from '../locale';

interface ThemeSwitchProps {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}

export const ThemeSwitch = ({ mode, onChange }: ThemeSwitchProps) => {
  const { locale } = useDocLocale();

  const themeOptions: Array<{ label: string; value: ThemeMode }> = [
    { label: locale.themeSystem, value: 'system' },
    { label: locale.themeLight, value: 'light' },
    { label: locale.themeDark, value: 'dark' }
  ];

  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/90 p-1 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/90">
      {themeOptions.map(option => (
        <button
          key={option.value}
          type="button"
          className={`rounded-md px-2.5 py-1 text-xs transition ${
            mode === option.value
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
