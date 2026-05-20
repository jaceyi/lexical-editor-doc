import React, { useCallback, useMemo } from "react";
import Editor, { useHTMLHandle } from "@jaceyi/lexical-editor";
import { useDocLocale } from "../locale";

interface HtmlModeDemoProps {
  editorThemeMode: "light" | "dark";
}

export const HtmlModeDemo = ({ editorThemeMode }: HtmlModeDemoProps) => {
  const [{ value: htmlOutput, onChange: setHTMLInput }, htmlEditorProps] =
    useHTMLHandle({
      initialValue:
        '<h2><span>HTML Mode</span></h2><p><span data-lexical-mention="true" data-lexical-mention-trigger="@" data-lexical-mention-value="Jace">@Jace</span><span> </span><span class="theme__textKeyword" data-lexical-keyword="true">keyword</span></p>',
    });
  const { localeKey, locale } = useDocLocale();

  const handleUploadFile = useCallback((file: File) => {
    return new Promise<{ url: string; name: string }>((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        resolve({
          url: reader.result as string,
          name: file.name,
        });
      };
    });
  }, []);

  const editorConfig = useMemo(
    () => ({
      onUploadFile: handleUploadFile,
      mentions: ["Jace", "Liliana", "Chandra", "Gideon", "Nissa", "Ajani"],
      keywords: ["keyword"],
    }),
    [handleUploadFile],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 md:text-sm"
          onClick={() => {
            setHTMLInput(
              "<p>这是外部传入的 HTML。</p><ul><li>支持列表</li><li>支持格式化</li></ul>",
            );
          }}
        >
          {locale.setHtmlExternal}
        </button>
        <button
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 md:text-sm"
          onClick={() => {
            setHTMLInput("");
          }}
        >
          {locale.clear}
        </button>
      </div>

      <Editor
        namespace="HtmlEditor"
        mode="html"
        themeMode={editorThemeMode}
        locale={localeKey}
        config={editorConfig}
        autoFocus={false}
        {...htmlEditorProps}
      />

      <div className="rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
        <p className="mb-1.5 text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-300">
          {locale.htmlOutput}
        </p>
        <pre className="overflow-x-auto whitespace-pre-wrap break-all text-xs leading-5 text-slate-700 dark:text-slate-100 md:text-sm">
          {htmlOutput || "<empty />"}
        </pre>
      </div>

      <div className="rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
        <p className="mb-1.5 text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-300">
          {locale.htmlReadOnly}
        </p>
        <Editor
          namespace="HtmlReadOnly"
          mode="html"
          themeMode={editorThemeMode}
          isEditable={false}
          locale={localeKey}
          value={htmlOutput}
          config={editorConfig}
        />
      </div>
    </div>
  );
};
