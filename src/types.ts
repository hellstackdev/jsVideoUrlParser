export type UrlParameter = string | number | boolean | undefined;

export type UrlParameters = Record<string, UrlParameter>;

export interface VideoInfo<Parameters extends UrlParameters = UrlParameters, MediaTypes extends string = string> {
  provider?: string;
  id?: string;
  mediaType?: MediaTypes;
  params?: Parameters;
  channel?: string;
  list?: string;
  pageId?: string;
  name?: string;
  isClip?: boolean;
}

export type FormatHandler = (videoInfo: VideoInfo, params: UrlParameters) => string | undefined;

export interface Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes?: Record<string, string>;
  parse?(url: string, params: UrlParameters): VideoInfo | undefined;
}

export interface UrlParserConfig {
  providers?: readonly Provider[];
}

export interface ParserOptions {
  videoInfo: VideoInfo;
  params?: 'internal' | UrlParameters;
  format?: string;
}

export type Options = ParserOptions;
