import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { DocLocale, DocLocaleKey } from './types';
import { zhCN } from './zh-CN';
import { enUS } from './en-US';

const STORAGE_KEY = 'lexical-editor-doc-locale';

const localeMap: Record<DocLocaleKey, DocLocale> = { 'zh-CN': zhCN, 'en-US': enUS };

const getInitialLocaleKey = (): DocLocaleKey => {
  if (typeof window === 'undefined') return 'zh-CN';
  const cached = window.localStorage.getItem(STORAGE_KEY);
  if (cached === 'zh-CN' || cached === 'en-US') return cached;
  return 'zh-CN';
};

interface LocaleContextValue {
  localeKey: DocLocaleKey;
  locale: DocLocale;
  setLocaleKey: (key: DocLocaleKey) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  localeKey: 'zh-CN',
  locale: zhCN,
  setLocaleKey: () => {},
});

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [localeKey, setLocaleKeyState] = useState<DocLocaleKey>(getInitialLocaleKey);

  const setLocaleKey = useCallback((key: DocLocaleKey) => {
    setLocaleKeyState(key);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, key);
    }
  }, []);

  const locale = useMemo(() => localeMap[localeKey], [localeKey]);

  const value = useMemo(() => ({ localeKey, locale, setLocaleKey }), [localeKey, locale, setLocaleKey]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export function useDocLocale() {
  return useContext(LocaleContext);
}
