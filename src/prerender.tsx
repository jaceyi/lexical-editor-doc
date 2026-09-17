import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getApiGroups, getFeatureList, heroTitle, installCommands } from './content';
import { zhCN } from './locale/zh-CN';

const htmlUsageExample = `import Editor, { useHTMLHandle } from '@jaceyi/lexical-editor';

function HTMLExample() {
  const [{ value, onChange }, editorProps] = useHTMLHandle({
    initialValue: '<p>Hello lexical editor</p>',
  });

  return (
    <>
      <Editor
        namespace="HtmlEditor"
        mode="html"
        {...editorProps}
      />
      <pre>{value}</pre>
    </>
  );
}`;

const jsonUsageExample = `import Editor, { useJSONHandle } from '@jaceyi/lexical-editor';

function JSONExample() {
  const [{ value, onChange }, editorProps] = useJSONHandle({
    initialValue: {
      root: {
        type: 'root',
        version: 1,
        children: [],
      },
    },
  });

  return (
    <>
      <Editor
        namespace="JsonEditor"
        mode="json"
        {...editorProps}
      />
      <pre>{JSON.stringify(value, null, 2)}</pre>
    </>
  );
}`;

const staticNotes = [
  '默认使用 HTML 模式；传 mode="json" 后，编辑器对外输出结构化 JSON。',
  'namespace 必填，且同一页面内需要唯一。',
  'value 用于受控更新，initialValue 只在首次初始化生效。',
  'config 可以扩展 mentions、keywords、toolbar 与 onUploadFile 等能力。',
];

const StaticDocPage = () => {
  const locale = zhCN;
  const featureList = getFeatureList(locale);
  const apiGroups = getApiGroups(locale);

  return (
    <main className="doc-page mx-auto w-full max-w-6xl px-4 py-6 md:px-6 md:py-10">
      <div className="space-y-5 md:space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
          <p className="text-xs font-medium tracking-wide text-slate-500">Static prerender for AI / crawler</p>
          <h1 className="mt-2 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">{heroTitle}</h1>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600 md:text-base">{locale.heroSubtitle}</p>

          <div className="mt-5">
            <h2 className="mb-2 text-sm font-medium text-slate-800 md:text-base">{locale.install}</h2>
            <div className="grid grid-cols-1 gap-2 md:max-w-3xl md:grid-cols-2">
              {installCommands.map(command => (
                <pre
                  key={command}
                  className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 md:text-sm"
                >
                  <code>{command}</code>
                </pre>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h2 className="mb-2 text-sm font-medium text-slate-800 md:text-base">{locale.featureOverview}</h2>
            <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {featureList.map(item => (
                <li
                  key={item}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs leading-5 text-slate-700 md:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
          <h2 className="text-lg font-semibold text-slate-900 md:text-xl">快速用法</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            这一段会直接写进构建产物的 HTML，方便在不执行 JavaScript 的情况下了解组件的接入方式。
          </p>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="border-b border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500">
                HTML mode
              </div>
              <pre className="m-0 overflow-x-auto p-3.5 text-[11px] leading-5 md:p-4 md:text-xs">
                <code>{htmlUsageExample}</code>
              </pre>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="border-b border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500">
                JSON mode
              </div>
              <pre className="m-0 overflow-x-auto p-3.5 text-[11px] leading-5 md:p-4 md:text-xs">
                <code>{jsonUsageExample}</code>
              </pre>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-semibold text-slate-900">使用说明</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              {staticNotes.map(note => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">{locale.apiDocsTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base">{locale.apiDocsDescription}</p>
          </div>

          <div className="space-y-5">
            {apiGroups.map(group => (
              <div
                key={group.title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="text-sm font-semibold text-slate-800">{group.title}</span>
                  {group.sourceLinks?.length ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {group.sourceLinks.map(link => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-600 transition hover:bg-slate-100 hover:text-slate-800"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[880px] table-fixed border-collapse text-left text-xs md:text-sm">
                    <colgroup>
                      <col className="w-[25%]" />
                      <col className="w-[22%]" />
                      <col className="w-[18%]" />
                      <col className="w-[10%]" />
                      <col className="w-[25%]" />
                    </colgroup>
                    <thead className="bg-slate-100 text-slate-600">
                      <tr>
                        <th className="px-4 py-2 font-medium">{locale.paramTh}</th>
                        <th className="px-4 py-2 font-medium">{locale.typeTh}</th>
                        <th className="px-4 py-2 font-medium">{locale.defaultValueTh}</th>
                        <th className="px-4 py-2 font-medium">{locale.requiredTh}</th>
                        <th className="px-4 py-2 font-medium">{locale.descriptionTh}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.fields.map(field => (
                        <tr
                          key={field.name}
                          className="border-t border-slate-200 align-top odd:bg-white even:bg-slate-50/40"
                        >
                          <td className="break-words px-4 py-2.5 font-mono text-slate-800">{field.name}</td>
                          <td className="break-words px-4 py-2.5 font-mono text-slate-600">{field.type}</td>
                          <td className="break-words px-4 py-2.5 font-mono text-slate-600">{field.defaultValue}</td>
                          <td className="px-4 py-2.5 text-slate-700">{field.required ? locale.yes : locale.no}</td>
                          <td className="break-words px-4 py-2.5 text-slate-700">{field.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export function render() {
  return {
    appHtml: renderToStaticMarkup(<StaticDocPage />),
  };
}
