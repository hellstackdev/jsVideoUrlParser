import { getQueryParams } from './util.js';
import type { ParserOptions, Provider, UrlParserConfig, VideoInfo } from './types.js';

const isVideoInfo = (value: unknown): value is VideoInfo => typeof value === 'object' && value !== null;

const isParserOptions = (value: unknown): value is ParserOptions =>
  typeof value === 'object' && value !== null && 'videoInfo' in value && isVideoInfo(value.videoInfo);

export default class UrlParser {
  private readonly plugins = new Map<string, Provider>();

  constructor({ providers = [] }: UrlParserConfig = {}) {
    this.parseProvider = this.parseProvider.bind(this);
    this.parse = this.parse.bind(this);
    this.register = this.register.bind(this);
    this.create = this.create.bind(this);

    for (const provider of providers) {
      this.register(provider);
    }
  }

  parseProvider(url: string): string | undefined {
    const match = url.match(/(?:(?:https?:)?\/\/)?(?:[^.]+\.)?(\w+)\./i);
    return match?.[1];
  }

  parse(url?: string): VideoInfo | undefined {
    if (typeof url === 'undefined') {
      return undefined;
    }

    const providerName = this.parseProvider(url);
    if (!providerName) {
      return undefined;
    }
    const plugin = this.plugins.get(providerName);
    if (!plugin?.parse) {
      return undefined;
    }

    const result = plugin.parse.call(plugin, url, getQueryParams(url));
    if (!result) {
      return undefined;
    }

    if (result.params && Object.keys(result.params).length === 0) {
      delete result.params;
    }
    result.provider = plugin.provider;
    return result;
  }

  register(provider: Provider): void {
    const names = [provider.provider, ...(provider.alternatives ?? [])];
    const uniqueNames = new Set(names);

    if (uniqueNames.size !== names.length) {
      throw new Error(`Provider "${provider.provider}" declares duplicate names or aliases`);
    }

    for (const name of names) {
      if (this.plugins.has(name)) {
        throw new Error(`Provider name or alias "${name}" is already registered`);
      }
    }

    for (const name of names) {
      this.plugins.set(name, provider);
    }
  }

  create(options: ParserOptions): string | undefined;
  create(): undefined;
  create(options?: unknown): string | undefined {
    if (!isParserOptions(options)) {
      return undefined;
    }

    const { videoInfo } = options;
    const plugin = videoInfo.provider ? this.plugins.get(videoInfo.provider) : undefined;
    if (!plugin?.formats) {
      return undefined;
    }

    const format = options.format || plugin.defaultFormat;
    if (!format || !Object.prototype.hasOwnProperty.call(plugin.formats, format)) {
      return undefined;
    }

    const params = options.params === 'internal' ? videoInfo.params : options.params;
    return plugin.formats[format].call(plugin, videoInfo, { ...params });
  }
}
