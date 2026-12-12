import { combineParams, getTime } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Dailymotion implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'dailymotion';
    this.alternatives = ['dai'];
    this.defaultFormat = 'long';
    this.formats = {
      short: (videoInfo, params) => this.createShortUrl(videoInfo, params),
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
      image: (videoInfo, params) => this.createImageUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
    };
  }

  parseParameters(params: UrlParameters) {
    return this.parseTime(params);
  }

  parseTime(params: UrlParameters) {
    if (params.start) {
      params.start = getTime(params.start);
    }
    return params;
  }

  parseUrl(url: string) {
    const match = url.match(/(?:\/video|ly)\/([A-Za-z0-9]+)/i);
    return match ? match[1] : undefined;
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {
      mediaType: this.mediaTypes.VIDEO,
      params: this.parseParameters(params),
      id: this.parseUrl(url),
    };
    return result.id ? result : undefined;
  }

  createUrl(base: string, vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }
    return base + vi.id + combineParams(params);
  }

  createShortUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('https://dai.ly/', vi, params);
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('https://dailymotion.com/video/', vi, params);
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('https://www.dailymotion.com/embed/video/', vi, params);
  }

  createImageUrl(vi: VideoInfo, params: UrlParameters) {
    delete params.start;
    return this.createUrl('https://www.dailymotion.com/thumbnail/video/', vi, params);
  }
}

parser.bind(new Dailymotion());
