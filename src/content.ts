import { ApiGroup } from "./types";

export const heroSubtitle =
  "一个面向业务场景的 React 富文本编辑器，支持 HTML/JSON 双向数据流，适用于表单输入、内容管理与文档协作。";

export const heroTitle = "@jaceyi/lexical-editor";

export const githubUrl = "https://github.com/jaceyi/lexical-editor";
export const githubMentionsPluginUrl =
  "https://github.com/jaceyi/lexical-editor/blob/main/src/plugins/MentionsPlugin/index.tsx";
export const githubMentionOptionUrl =
  "https://github.com/jaceyi/lexical-editor/blob/main/src/plugins/MentionsPlugin/MentionOption.ts";

export const installCommands = [
  "npm install @jaceyi/lexical-editor",
  "yarn add @jaceyi/lexical-editor",
];

export const featureList: string[] = [
  "文本格式：粗体、斜体、下划线、字号、字体、颜色、背景色",
  "块级结构：标题、引用、有序/无序列表、段落对齐",
  "扩展能力：链接、图片/文件上传、关键词高亮、@提及、格式刷",
  "编辑控制：可编辑模式、只读模式、自动聚焦、历史记录",
  "数据模式：支持 HTML 和 JSON 的外部输入与内部输出",
];

export const apiGroups: ApiGroup[] = [
  {
    title: "Editor Props",
    sourceLinks: [
      {
        label: "源码（Editor）",
        url: "https://github.com/jaceyi/lexical-editor/blob/main/src/Editor.tsx",
      },
    ],
    fields: [
      {
        name: "namespace",
        type: "string",
        defaultValue: "-",
        required: true,
        description: "编辑器命名空间，必须保证页面内唯一。",
      },
      {
        name: "mode",
        type: `'html' | 'json'`,
        defaultValue: `'html'`,
        required: false,
        description: "编辑器数据模式；html 输出字符串，json 输出序列化对象。",
      },
      {
        name: "initialValue",
        type: "string | object",
        defaultValue: "''",
        required: false,
        description: "初始值，仅首次初始化时生效。",
      },
      {
        name: "value",
        type: "string | object",
        defaultValue: "undefined",
        required: false,
        description: "受控值，外部更新会同步到编辑器内容。",
      },
      {
        name: "onChange",
        type: "(value) => void",
        defaultValue: "undefined",
        required: false,
        description: "内容变化回调。html 模式返回字符串，json 模式返回对象。",
      },
      {
        name: "isEditable",
        type: "boolean",
        defaultValue: "true",
        required: false,
        description: "是否允许编辑，false 时为只读渲染。",
      },
      {
        name: "config",
        type: "EditorConfig",
        defaultValue: "{}",
        required: false,
        description: "扩展配置，包含上传、提及、关键词等能力。",
      },
      {
        name: "themeMode",
        type: "'light' | 'dark'",
        defaultValue: "'light'",
        required: false,
        description:
          "编辑器主题模式。默认浅色；只按传入值生效，不读取系统主题、不使用缓存。",
      },
    ],
  },
  {
    title: "EditorConfig",
    sourceLinks: [
      {
        label: "源码（EditorConfig）",
        url: "https://github.com/jaceyi/lexical-editor/blob/main/src/Editor.tsx",
      },
    ],
    fields: [
      {
        name: "onUploadFile",
        type: "(file: File) => Promise<{url: string; name: string}>",
        defaultValue: "undefined",
        required: false,
        description: "文件上传函数。图片会插入图片节点，其他文件插入链接。",
      },
      {
        name: "mentions",
        type: "MentionsPluginProps['mentions'] | MentionsPluginProps",
        defaultValue: "undefined",
        required: false,
        description: "配置提及候选项或完整提及插件参数。",
      },
      {
        name: "keywords",
        type: "string[] | RegExp",
        defaultValue: "undefined",
        required: false,
        description: "关键词高亮匹配规则。",
      },
    ],
  },
  {
    title: "样式覆盖与 CSS Layer",
    sourceLinks: [
      {
        label: "源码（index.scss）",
        url: "https://github.com/jaceyi/lexical-editor/blob/main/src/index.scss",
      },
    ],
    fields: [
      {
        name: "内置层",
        type: "@layer lexical-editor",
        defaultValue: "-",
        required: false,
        description:
          "编辑器内置样式已放入 lexical-editor layer，调用方可以使用更晚声明的 layer 覆盖。",
      },
      {
        name: "普通 CSS 覆盖",
        type: "unlayered css",
        defaultValue: "-",
        required: false,
        description:
          "调用方若使用普通 CSS（不在 layer 内），优先级天然高于内置 layer，可直接覆盖。",
      },
      {
        name: "主题变量",
        type: "--lexicalEditor*",
        defaultValue: "-",
        required: false,
        description:
          "可通过覆盖 CSS Variables 自定义颜色；用户覆盖颜色优先于编辑器默认主题色。",
      },
    ],
  },
  {
    title: "Hooks",
    sourceLinks: [
      {
        label: "源码（useEditorHandle）",
        url: "https://github.com/jaceyi/lexical-editor/blob/main/src/hooks/useEditorHandle.ts",
      },
    ],
    fields: [
      {
        name: "useHTMLHandle",
        type: "(options?: { initialValue?: string }) => [outputProps, editorProps, editorRef]",
        defaultValue: "-",
        required: false,
        description: "用于 HTML 模式下的双向绑定。",
      },
      {
        name: "useJSONHandle",
        type:
          "(options?: { initialValue?: string | EditorJSONValue }) => [outputProps, editorProps, editorRef]",
        defaultValue: "-",
        required: false,
        description: "用于 JSON 模式下的双向绑定。",
      },
    ],
  },
  {
    title: "Mentions 类型定义",
    sourceLinks: [
      {
        label: "MentionsPluginProps",
        url: githubMentionsPluginUrl,
      },
      {
        label: "MentionItem",
        url: githubMentionOptionUrl,
      },
    ],
    fields: [
      {
        name: "MentionItem",
        type: "{ text: string; value: string | number } | string",
        defaultValue: "-",
        required: false,
        description:
          "提及候选项类型。传字符串时仅作为展示和插入文本；传对象时可携带 value。",
      },
      {
        name: "MentionsPluginProps.mentions",
        type: "MentionItem[]",
        defaultValue: "[]",
        required: false,
        description: "提及候选列表，匹配输入后展示建议项。",
      },
      {
        name: "MentionsPluginProps.trigger",
        type: "string | string[]",
        defaultValue: "'@'",
        required: false,
        description: "触发字符，可传单个字符或多个触发符。",
      },
      {
        name: "MentionsPluginProps.validCharsLength",
        type: "number",
        defaultValue: "50",
        required: false,
        description: "触发字符后，允许匹配的最大字符长度。",
      },
      {
        name: "MentionsPluginProps.suggestionListLength",
        type: "number",
        defaultValue: "5",
        required: false,
        description: "建议列表最多展示的条目数量。",
      },
    ],
  },
];
