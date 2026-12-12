import { combineParams } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Loom implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'loom';
    this.defaultFormat = 'long';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
    };
  }

  parseUrl(url: string) {
    const match = url.match(/(?:share|embed)\/([a-zA-Z\d]+)/i);
    return match ? match[1] : undefined;
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {
      mediaType: this.mediaTypes.VIDEO,
      params: params,
      id: this.parseUrl(url),
    };
    return result.id ? result : undefined;
  }

  createUrl(baseUrl: string, vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }

    let url = baseUrl + vi.id;
    url += combineParams(params);
    return url;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('https://loom.com/share/', vi, params);
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('//loom.com/embed/', vi, params);
  }
}

parser.bind(new Loom());
