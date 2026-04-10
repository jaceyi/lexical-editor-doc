export interface ApiField {
  name: string;
  type: string;
  defaultValue: string;
  required: boolean;
  description: string;
}

export interface ApiSourceLink {
  label: string;
  url: string;
}

export interface ApiGroup {
  title: string;
  fields: ApiField[];
  sourceLinks?: ApiSourceLink[];
}
