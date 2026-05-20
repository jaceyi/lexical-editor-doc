import React, { useCallback, useState } from 'react';
import { useDocLocale } from '../locale';

interface CommandBlockProps {
  command: string;
}

export const CommandBlock = ({ command }: CommandBlockProps) => {
  const [copied, setCopied] = useState(false);
  const { locale } = useDocLocale();

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }, [command]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white/35 backdrop-blur-[1px] dark:border-slate-700 dark:bg-slate-800/70">
      <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/25 px-3 py-2 dark:border-slate-700 dark:bg-transparent">
        <span className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-300">{locale.installCommand}</span>
        <button
          type="button"
          className="rounded-md border border-slate-200/90 bg-white/70 px-2 py-1 text-[11px] text-slate-700 transition hover:bg-white dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
          onClick={handleCopy}
        >
          {copied ? locale.copied : locale.copy}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto p-3 text-xs leading-6 text-slate-800 dark:text-slate-100">
        <code>{command}</code>
      </pre>
    </div>
  );
};
