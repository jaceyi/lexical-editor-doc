import React from 'react';
import { getApiGroups } from '../content';
import { useDocLocale } from '../locale';

export const ApiDocsSection = () => {
  const { locale } = useDocLocale();
  const apiGroups = getApiGroups(locale);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 md:text-2xl">{locale.apiDocsTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">
          {locale.apiDocsDescription}
        </p>
      </div>

      <div className="space-y-5">
        {apiGroups.map(group => (
          <div
            key={group.title}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/60">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{group.title}</span>
              {group.sourceLinks?.length ? (
                <div className="flex flex-wrap items-center gap-2">
                  {group.sourceLinks.map(link => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-600 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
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
                <thead className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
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
                      className="border-t border-slate-200 align-top odd:bg-white even:bg-slate-50/40 dark:border-slate-700 dark:odd:bg-slate-900 dark:even:bg-slate-800/30"
                    >
                      <td className="break-words px-4 py-2.5 font-mono text-slate-800 dark:text-slate-100">
                        {field.name}
                      </td>
                      <td className="break-words px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300">
                        {field.type}
                      </td>
                      <td className="break-words px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300">
                        {field.defaultValue}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-200">
                        {field.required ? locale.yes : locale.no}
                      </td>
                      <td className="break-words px-4 py-2.5 text-slate-700 dark:text-slate-200">
                        {field.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
