import React from 'react';
import { DemoPreviewCard } from '../components/DemoPreviewCard';
import { HtmlModeDemo } from '../demos/HtmlModeDemo';
import htmlModeDemoSource from '../demos/HtmlModeDemo.tsx?raw';
import { useDocLocale } from '../locale';

interface HtmlDemoSectionProps {
  editorThemeMode: 'light' | 'dark';
}

export const HtmlDemoSection = ({ editorThemeMode }: HtmlDemoSectionProps) => {
  const { locale } = useDocLocale();

  return (
    <DemoPreviewCard
      title={locale.htmlDemoTitle}
      description={locale.htmlDemoDescription}
      code={htmlModeDemoSource}
    >
      <HtmlModeDemo editorThemeMode={editorThemeMode} />
    </DemoPreviewCard>
  );
};
