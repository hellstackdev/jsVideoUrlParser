import UrlParser from './urlParser.js';
import type { UrlParserConfig } from './types.js';

export const createParser = (config: UrlParserConfig = {}): UrlParser => new UrlParser(config);

export { UrlParser };
export type {
  FormatHandler,
  Options,
  ParserOptions,
  Provider,
  UrlParameter,
  UrlParameters,
  UrlParserConfig,
  VideoInfo,
} from './types.js';
