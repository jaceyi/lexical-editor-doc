import React, { ReactNode, useState } from 'react';
import { CodePreview } from './CodePreview';

interface DemoPreviewCardProps {
  title: string;
  description: string;
  code: string;
  children: ReactNode;
}

export const DemoPreviewCard = ({
  title,
  description,
  code,
  children
}: DemoPreviewCardProps) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 md:text-xl">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
      </div>

      <div className="mb-4 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800/70">
        <button
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition md:text-sm ${
            activeTab === 'preview'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-100'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
          }`}
          onClick={() => setActiveTab('preview')}
        >
          Demo 预览
        </button>
        <button
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition md:text-sm ${
            activeTab === 'code'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-100'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
          }`}
          onClick={() => setActiveTab('code')}
        >
          代码
        </button>
      </div>

      {activeTab === 'preview' ? (
        <div className="pt-1">{children}</div>
      ) : (
        <CodePreview code={code} />
      )}
    </section>
  );
};
