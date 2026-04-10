import React from 'react';
import { CommandBlock } from './CommandBlock';
import { DecorativeCanvas } from './DecorativeCanvas';
import { ThemeSwitch } from './ThemeSwitch';
import { ThemeMode } from '../hooks/useThemeMode';
import {
  featureList,
  githubUrl,
  heroSubtitle,
  heroTitle,
  installCommands,
} from '../content';

interface HeroSectionProps {
  mode: ThemeMode;
  onThemeModeChange: (mode: ThemeMode) => void;
}

export const HeroSection = ({ mode, onThemeModeChange }: HeroSectionProps) => {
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
            <ThemeSwitch mode={mode} onChange={onThemeModeChange} />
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
          <a href={githubUrl} target="_blank" rel="noreferrer">
            <img
              src="https://badgen.net/badge/icon/lexical-editor?icon=github&label=Github&style=flat-square"
              alt="GitHub repository"
            />
          </a>
        </div>
        <p className="max-w-4xl text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">
          {heroSubtitle}
        </p>

        <div>
          <h2 className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-100 md:text-base">安装</h2>
          <div className="grid grid-cols-1 gap-2 md:max-w-3xl md:grid-cols-2">
            {installCommands.map(command => (
              <CommandBlock key={command} command={command} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-100 md:text-base">
            功能概览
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
