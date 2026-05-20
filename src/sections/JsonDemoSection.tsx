import React from 'react';
import { DemoPreviewCard } from '../components/DemoPreviewCard';
import { JsonModeDemo } from '../demos/JsonModeDemo';
import jsonModeDemoSource from '../demos/JsonModeDemo.tsx?raw';
import { useDocLocale } from '../locale';

interface JsonDemoSectionProps {
  editorThemeMode: 'light' | 'dark';
}

export const JsonDemoSection = ({ editorThemeMode }: JsonDemoSectionProps) => {
  const { locale } = useDocLocale();

  return (
    <DemoPreviewCard
      title={locale.jsonDemoTitle}
      description={locale.jsonDemoDescription}
      code={jsonModeDemoSource}
    >
      <JsonModeDemo editorThemeMode={editorThemeMode} />
    </DemoPreviewCard>
  );
};
