import { ApiGroup } from "./types";
import type { DocLocale } from "./locale/types";

export const heroTitle = "@jaceyi/lexical-editor";

export const githubUrl = "https://github.com/jaceyi/lexical-editor";
export const githubMentionsPluginUrl =
  "https://github.com/jaceyi/lexical-editor/blob/main/src/plugins/MentionsPlugin/index.tsx";
export const githubMentionOptionUrl =
  "https://github.com/jaceyi/lexical-editor/blob/main/src/plugins/MentionsPlugin/MentionOption.ts";

export const installCommands = [
  "npm install @jaceyi/lexical-editor"
];

export function getFeatureList(locale: DocLocale): string[] {
  return [
    locale.featureTextFormat,
    locale.featureBlockStructure,
    locale.featureExtension,
    locale.featureEditControl,
    locale.featureDataMode,
    locale.featureI18n,
  ];
}

export function getApiGroups(locale: DocLocale): ApiGroup[] {
  return [
    {
      title: locale.editorPropsGroupTitle,
      sourceLinks: [
        {
          label: locale.editorPropsSourceLabel,
          url: "https://github.com/jaceyi/lexical-editor/blob/main/src/Editor.tsx",
        },
      ],
      fields: [
        { name: "namespace", type: "string", defaultValue: "-", required: true, description: locale.namespaceDesc },
        { name: "mode", type: `'html' | 'json'`, defaultValue: `'html'`, required: false, description: locale.modeDesc },
        { name: "initialValue", type: "string | object", defaultValue: "''", required: false, description: locale.initialValueDesc },
        { name: "value", type: "string | object", defaultValue: "undefined", required: false, description: locale.valueDesc },
        { name: "onChange", type: "(value) => void", defaultValue: "undefined", required: false, description: locale.onChangeDesc },
        { name: "isEditable", type: "boolean", defaultValue: "true", required: false, description: locale.isEditableDesc },
        { name: "config", type: "EditorConfig", defaultValue: "{}", required: false, description: locale.configDesc },
        { name: "themeMode", type: "'light' | 'dark'", defaultValue: "'light'", required: false, description: locale.themeModeDesc },
        { name: "locale", type: "LocaleKey | Partial<Locale>", defaultValue: "'zh-CN'", required: false, description: locale.localeDesc },
      ],
    },
    {
      title: locale.editorConfigGroupTitle,
      sourceLinks: [
        {
          label: locale.editorConfigSourceLabel,
          url: "https://github.com/jaceyi/lexical-editor/blob/main/src/Editor.tsx",
        },
      ],
      fields: [
        { name: "onUploadFile", type: "(file: File) => Promise<{url: string; name: string}>", defaultValue: "undefined", required: false, description: locale.onUploadFileDesc },
        { name: "mentions", type: "MentionsPluginProps['mentions'] | MentionsPluginProps", defaultValue: "undefined", required: false, description: locale.mentionsDesc },
        { name: "keywords", type: "string[] | RegExp", defaultValue: "undefined", required: false, description: locale.keywordsDesc },
        { name: "toolbar", type: "ToolbarFeatureKey[] | false", defaultValue: "undefined", required: false, description: locale.toolbarDesc },
      ],
    },
    {
      title: locale.cssLayerGroupTitle,
      sourceLinks: [
        {
          label: locale.cssLayerSourceLabel,
          url: "https://github.com/jaceyi/lexical-editor/blob/main/src/index.scss",
        },
      ],
      fields: [
        { name: "内置层", type: "@layer lexical-editor", defaultValue: "-", required: false, description: locale.builtInLayerDesc },
        { name: "普通 CSS 覆盖", type: "unlayered css", defaultValue: "-", required: false, description: locale.normalCssDesc },
        { name: "主题变量", type: "--lexicalEditor*", defaultValue: "-", required: false, description: locale.themeVariablesDesc },
      ],
    },
    {
      title: locale.hooksGroupTitle,
      sourceLinks: [
        {
          label: locale.hooksSourceLabel,
          url: "https://github.com/jaceyi/lexical-editor/blob/main/src/hooks/useEditorHandle.ts",
        },
      ],
      fields: [
        { name: "useHTMLHandle", type: "(options?: { initialValue?: string }) => [outputProps, editorProps, editorRef]", defaultValue: "-", required: false, description: locale.useHTMLHandleDesc },
        { name: "useJSONHandle", type: "(options?: { initialValue?: string | EditorJSONValue }) => [outputProps, editorProps, editorRef]", defaultValue: "-", required: false, description: locale.useJSONHandleDesc },
      ],
    },
    {
      title: locale.mentionsGroupTitle,
      sourceLinks: [
        { label: "MentionsPluginProps", url: githubMentionsPluginUrl },
        { label: "MentionItem", url: githubMentionOptionUrl },
      ],
      fields: [
        { name: "MentionItem", type: "{ text: string; value: string | number } | string", defaultValue: "-", required: false, description: locale.mentionItemDesc },
        { name: "MentionsPluginProps.mentions", type: "MentionItem[]", defaultValue: "[]", required: false, description: locale.mentionItemsDesc },
        { name: "MentionsPluginProps.trigger", type: "string | string[]", defaultValue: "'@'", required: false, description: locale.mentionTriggerDesc },
        { name: "MentionsPluginProps.validCharsLength", type: "number", defaultValue: "50", required: false, description: locale.mentionValidCharsDesc },
        { name: "MentionsPluginProps.suggestionListLength", type: "number", defaultValue: "5", required: false, description: locale.mentionSuggestionLengthDesc },
      ],
    },
    {
      title: locale.toolbarFeaturesGroupTitle,
      sourceLinks: [
        {
          label: locale.toolbarFeaturesSourceLabel,
          url: "https://github.com/jaceyi/lexical-editor/blob/main/src/utils/consts.ts",
        },
      ],
      fields: [
        { name: "blockFormat", type: "string", defaultValue: "'blockFormat'", required: false, description: locale.blockFormatDesc },
        { name: "bold", type: "string", defaultValue: "'bold'", required: false, description: locale.boldDesc },
        { name: "italic", type: "string", defaultValue: "'italic'", required: false, description: locale.italicDesc },
        { name: "underline", type: "string", defaultValue: "'underline'", required: false, description: locale.underlineDesc },
        { name: "strikethrough", type: "string", defaultValue: "'strikethrough'", required: false, description: locale.strikethroughDesc },
        { name: "fontColor", type: "string", defaultValue: "'fontColor'", required: false, description: locale.fontColorDesc },
        { name: "backgroundColor", type: "string", defaultValue: "'backgroundColor'", required: false, description: locale.backgroundColorDesc },
        { name: "formatPainter", type: "string", defaultValue: "'formatPainter'", required: false, description: locale.formatPainterDesc },
        { name: "clearStyle", type: "string", defaultValue: "'clearStyle'", required: false, description: locale.clearStyleDesc },
        { name: "fontFamily", type: "string", defaultValue: "'fontFamily'", required: false, description: locale.fontFamilyDesc },
        { name: "fontSize", type: "string", defaultValue: "'fontSize'", required: false, description: locale.fontSizeDesc },
        { name: "blockAlign", type: "string", defaultValue: "'blockAlign'", required: false, description: locale.blockAlignDesc },
        { name: "link", type: "string", defaultValue: "'link'", required: false, description: locale.linkDesc },
        { name: "mention", type: "string", defaultValue: "'mention'", required: false, description: locale.mentionDesc },
        { name: "imageUpload", type: "string", defaultValue: "'imageUpload'", required: false, description: locale.imageUploadDesc },
        { name: "fileUpload", type: "string", defaultValue: "'fileUpload'", required: false, description: locale.fileUploadDesc },
      ],
    },
    {
      title: locale.localeGroupTitle,
      sourceLinks: [
        {
          label: locale.localeSourceLabel,
          url: "https://github.com/jaceyi/lexical-editor/blob/main/src/locale/types.ts",
        },
      ],
      fields: [
        { name: "LocaleKey", type: "'zh-CN' | 'en-US'", defaultValue: "'zh-CN'", required: false, description: locale.localeKeyDesc },
        { name: "Locale", type: "Partial<Locale>", defaultValue: "-", required: false, description: locale.localeDesc2 },
        { name: "zhCN", type: "Locale", defaultValue: "-", required: false, description: locale.zhCNDesc },
        { name: "enUS", type: "Locale", defaultValue: "-", required: false, description: locale.enUSDesc },
      ],
    },
  ];
}
