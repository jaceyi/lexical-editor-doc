import React from 'react';
import { HeroSection } from './components/HeroSection';
import { ApiDocsSection } from './sections/ApiDocsSection';
import { HtmlDemoSection } from './sections/HtmlDemoSection';
import { JsonDemoSection } from './sections/JsonDemoSection';
import { useThemeMode } from './hooks/useThemeMode';
import { LocaleProvider } from './locale';

const App = () => {
  const { mode, resolvedTheme, setMode } = useThemeMode();

  return (
    <LocaleProvider>
      <main className="doc-page mx-auto w-full max-w-6xl px-4 py-6 md:px-6 md:py-10">
        <div className="space-y-5 md:space-y-6">
          <HeroSection mode={mode} onThemeModeChange={setMode} />
          <HtmlDemoSection editorThemeMode={resolvedTheme} />
          <JsonDemoSection editorThemeMode={resolvedTheme} />
          <ApiDocsSection />
        </div>
      </main>
    </LocaleProvider>
  );
};

export default App;
