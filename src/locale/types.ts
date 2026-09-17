export type DocLocaleKey = 'zh-CN' | 'en-US';

export interface DocLocale {
  // Hero
  heroSubtitle: string;
  install: string;
  featureOverview: string;

  // Feature list
  featureTextFormat: string;
  featureBlockStructure: string;
  featureExtension: string;
  featureEditControl: string;
  featureDataMode: string;
  featureI18n: string;

  // Theme switch
  themeSystem: string;
  themeLight: string;
  themeDark: string;

  // Lang switch
  langZh: string;
  langEn: string;

  // Command block
  installCommand: string;
  copied: string;
  copy: string;

  // Code preview
  copyCode: string;

  // Demo preview card
  demoPreview: string;
  code: string;

  // API docs section
  apiDocsTitle: string;
  apiDocsDescription: string;
  paramTh: string;
  typeTh: string;
  defaultValueTh: string;
  requiredTh: string;
  descriptionTh: string;
  yes: string;
  no: string;

  // HTML demo section
  htmlDemoTitle: string;
  htmlDemoDescription: string;
  setHtmlExternal: string;
  clear: string;
  htmlOutput: string;
  htmlReadOnly: string;

  // JSON demo section
  jsonDemoTitle: string;
  jsonDemoDescription: string;
  setJsonExternal: string;
  jsonOutput: string;
  jsonInput: string;
  applyToEditor: string;
  jsonFormatError: string;

  // Editor Props group
  editorPropsGroupTitle: string;
  editorPropsSourceLabel: string;
  namespaceDesc: string;
  modeDesc: string;
  initialValueDesc: string;
  valueDesc: string;
  onChangeDesc: string;
  isEditableDesc: string;
  configDesc: string;
  themeModeDesc: string;
  localeDesc: string;

  // EditorConfig group
  editorConfigGroupTitle: string;
  editorConfigSourceLabel: string;
  onUploadFileDesc: string;
  mentionsDesc: string;
  keywordsDesc: string;
  toolbarDesc: string;

  // CSS Layer group
  cssLayerGroupTitle: string;
  cssLayerSourceLabel: string;
  builtInLayerDesc: string;
  normalCssDesc: string;
  themeVariablesDesc: string;

  // Hooks group
  hooksGroupTitle: string;
  hooksSourceLabel: string;
  useHTMLHandleDesc: string;
  useJSONHandleDesc: string;

  // Mentions group
  mentionsGroupTitle: string;
  mentionItemDesc: string;
  mentionItemsDesc: string;
  mentionTriggerDesc: string;
  mentionValidCharsDesc: string;
  mentionSuggestionLengthDesc: string;

  // Toolbar features group
  toolbarFeaturesGroupTitle: string;
  toolbarFeaturesSourceLabel: string;
  blockFormatDesc: string;
  boldDesc: string;
  italicDesc: string;
  underlineDesc: string;
  strikethroughDesc: string;
  fontColorDesc: string;
  backgroundColorDesc: string;
  formatPainterDesc: string;
  clearStyleDesc: string;
  fontFamilyDesc: string;
  fontSizeDesc: string;
  blockAlignDesc: string;
  linkDesc: string;
  mentionDesc: string;
  imageUploadDesc: string;
  fileUploadDesc: string;

  // Locale group
  localeGroupTitle: string;
  localeSourceLabel: string;
  localeKeyDesc: string;
  localeDesc2: string;
  zhCNDesc: string;
  enUSDesc: string;
}
