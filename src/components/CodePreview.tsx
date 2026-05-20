import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-tsx';
import { useDocLocale } from '../locale';

interface CodePreviewProps {
  code: string;
  language?: 'tsx' | 'jsx' | 'ts' | 'js';
}

export const CodePreview = ({ code, language = 'tsx' }: CodePreviewProps) => {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { locale } = useDocLocale();

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language]);

  const languageClassName = useMemo(() => `language-${language}`, [language]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }, [code]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-300">
          {language}
        </span>
        <button
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
          onClick={handleCopy}
        >
          {copied ? locale.copied : locale.copyCode}
        </button>
      </div>
      <pre className="doc-code-preview m-0 overflow-x-auto p-3.5 text-[11px] leading-5 md:p-4 md:text-xs">
        <code ref={codeRef} className={languageClassName}>
          {code.trim()}
        </code>
      </pre>
    </div>
  );
};
