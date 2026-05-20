import React, { useCallback, useMemo, useState } from "react";
import Editor, { EditorJSONValue, useJSONHandle } from "@jaceyi/lexical-editor";
import { useDocLocale } from "../locale";

const sampleJSONState: EditorJSONValue = {
  root: {
    children: [
      {
        children: [
          {
            detail: 0,
            format: 1,
            mode: "normal",
            style: "",
            text: "这是 JSON Mode 的示例内容",
            type: "text",
            version: 1,
          },
        ],
        direction: null,
        format: "",
        indent: 0,
        type: "paragraph",
        version: 1,
        textFormat: 1,
        textStyle: "",
      },
    ],
    direction: null,
    format: "",
    indent: 0,
    type: "root",
    version: 1,
  },
};

interface JsonModeDemoProps {
  editorThemeMode: "light" | "dark";
}

export const JsonModeDemo = ({ editorThemeMode }: JsonModeDemoProps) => {
  const [{ value: jsonOutput, onChange: setJSONInput }, jsonEditorProps] =
    useJSONHandle({
      initialValue: sampleJSONState,
    });
  const [jsonTextarea, setJSONTextarea] = useState(
    JSON.stringify(sampleJSONState, null, 2),
  );
  const [jsonError, setJSONError] = useState("");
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

  const applyTextareaToJSONEditor = useCallback(() => {
    try {
      const parsed = JSON.parse(jsonTextarea) as EditorJSONValue;
      setJSONInput(parsed);
      setJSONError("");
    } catch {
      setJSONError(locale.jsonFormatError);
    }
  }, [jsonTextarea, setJSONInput, locale.jsonFormatError]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 md:text-sm"
          onClick={() => {
            setJSONInput({});
            setJSONTextarea(JSON.stringify(sampleJSONState, null, 2));
            setJSONError("");
          }}
        >
          {locale.setJsonExternal}
        </button>
        <button
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 md:text-sm"
          onClick={() => {
            setJSONInput({});
            setJSONError("");
          }}
        >
          {locale.clear}
        </button>
      </div>

      <Editor
        namespace="JsonEditor"
        mode="json"
        themeMode={editorThemeMode}
        locale={localeKey}
        config={editorConfig}
        autoFocus={false}
        {...jsonEditorProps}
      />

      <div className="rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
        <p className="mb-1.5 text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-300">
          {locale.jsonOutput}
        </p>
        <pre className="max-h-44 overflow-auto whitespace-pre-wrap break-all text-xs leading-5 text-slate-700 dark:text-slate-100 md:text-sm">
          {jsonOutput && JSON.stringify(jsonOutput, null, 2)}
        </pre>
      </div>

      <div className="rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
        <p className="mb-1.5 text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-300">
          {locale.jsonInput}
        </p>
        <textarea
          className="h-48 w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-xs leading-5 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-300/30"
          value={jsonTextarea}
          onChange={(e) => setJSONTextarea(e.target.value)}
        />
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 md:text-sm"
            onClick={applyTextareaToJSONEditor}
          >
            {locale.applyToEditor}
          </button>
          {jsonError ? (
            <span className="text-xs text-red-600 dark:text-red-400">
              {jsonError}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};
