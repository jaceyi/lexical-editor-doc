import React from 'react';
import { DemoPreviewCard } from '../components/DemoPreviewCard';
import { JsonModeDemo } from '../demos/JsonModeDemo';
import jsonModeDemoSource from '../demos/JsonModeDemo.tsx?raw';

interface JsonDemoSectionProps {
  editorThemeMode: 'light' | 'dark';
}

export const JsonDemoSection = ({ editorThemeMode }: JsonDemoSectionProps) => {
  return (
    <DemoPreviewCard
      title="JSON 模式 Demo"
      description="JSON 作为输入与输出格式，适合保存结构化编辑状态并在前后端之间传输。"
      code={jsonModeDemoSource}
    >
      <JsonModeDemo editorThemeMode={editorThemeMode} />
    </DemoPreviewCard>
  );
};
