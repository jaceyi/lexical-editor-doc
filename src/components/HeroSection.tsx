import React from 'react';
import { CommandBlock } from './CommandBlock';
import { DecorativeCanvas } from './DecorativeCanvas';
import { ThemeSwitch } from './ThemeSwitch';
import { ThemeMode } from '../hooks/useThemeMode';
import { useDocLocale } from '../locale';
import type { DocLocaleKey } from '../locale/types';
import {
  heroTitle,
  installCommands,
  getFeatureList,
} from '../content';

interface HeroSectionProps {
  mode: ThemeMode;
  onThemeModeChange: (mode: ThemeMode) => void;
}

const langOptions: Array<{ label: string; value: DocLocaleKey }> = [
  { label: '中文', value: 'zh-CN' },
  { label: 'EN', value: 'en-US' }
];

export const HeroSection = ({ mode, onThemeModeChange }: HeroSectionProps) => {
  const { locale, localeKey, setLocaleKey } = useDocLocale();
  const featureList = getFeatureList(locale);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 md:p-6">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 md:block">
        <DecorativeCanvas />
      </div>
      <div className="relative z-10 space-y-5">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
              React Rich Text Editor
            </p>
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/90 p-1 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/90">
                {langOptions.map(option => (
                  <button
                    key={option.value}
                    type="button"
                    className={`rounded-md px-2.5 py-1 text-xs transition ${
                      localeKey === option.value
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                    onClick={() => setLocaleKey(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <ThemeSwitch mode={mode} onChange={onThemeModeChange} />
            </div>
          </div>
          <h1 className="mt-2 text-2xl font-semibold leading-tight text-slate-900 dark:text-slate-100 md:text-3xl">
            {heroTitle}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a href="https://npmjs.org/package/@jaceyi/lexical-editor" target="_blank" rel="noreferrer">
            <img
              src="https://badgen.net/npm/v/@jaceyi/lexical-editor?style=flat-square"
              alt="NPM version"
            />
          </a>
          <a href="https://github.com/jaceyi/lexical-editor" target="_blank" rel="noreferrer">
            <img
              src="https://badgen.net/badge/icon/lexical-editor?icon=github&label=Github&style=flat-square"
              alt="GitHub repository"
            />
          </a>
        </div>
        <p className="max-w-4xl text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">
          {locale.heroSubtitle}
        </p>

        <div>
          <h2 className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-100 md:text-base">{locale.install}</h2>
          <div className="grid grid-cols-1 gap-2 md:max-w-3xl md:grid-cols-2">
            {installCommands.map(command => (
              <CommandBlock key={command} command={command} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-100 md:text-base">
            {locale.featureOverview}
          </h2>
          <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {featureList.map((item, index) => (
              <li
                key={index}
                className="rounded-xl border border-slate-200 bg-white/30 backdrop-blur-[1px] px-3 py-2.5 text-xs leading-5 text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 md:text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
