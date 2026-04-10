import React from 'react';
import { DemoPreviewCard } from '../components/DemoPreviewCard';
import { HtmlModeDemo } from '../demos/HtmlModeDemo';
import htmlModeDemoSource from '../demos/HtmlModeDemo.tsx?raw';

interface HtmlDemoSectionProps {
  editorThemeMode: 'light' | 'dark';
}

export const HtmlDemoSection = ({ editorThemeMode }: HtmlDemoSectionProps) => {
  return (
    <DemoPreviewCard
      title="HTML 模式 Demo"
      description="HTML 作为输入与输出格式，适合表单提交、内容存储为字符串等场景。"
      code={htmlModeDemoSource}
    >
      <HtmlModeDemo editorThemeMode={editorThemeMode} />
    </DemoPreviewCard>
  );
};
