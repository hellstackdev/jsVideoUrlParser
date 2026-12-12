import { combineParams, getTime } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Vimeo implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'vimeo';
    this.alternatives = ['vimeopro'];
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
    const match = url.match(
      /(?:\/showcase\/\d+)?(?:\/(?:channels\/[\w]+|(?:(?:album\/\d+|groups\/[\w]+)\/)?videos?))?\/(\d+)/i,
    );
    return match ? match[1] : undefined;
  }

  parseHash(url: string) {
    const match = url.match(/\/\d+\/(\w+)$/i);
    return match ? match[1] : undefined;
  }

  parseParameters(params: UrlParameters) {
    if (params.t) {
      params.start = getTime(params.t);
      delete params.t;
    }
    if (params.h) {
      params.hash = params.h;
      delete params.h;
    }
    return params;
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {
      mediaType: this.mediaTypes.VIDEO,
      params: this.parseParameters(params),
      id: this.parseUrl(url),
    };
    const hash = this.parseHash(url);
    if (hash) {
      result.params = result.params ?? {};
      result.params.hash = hash;
    }
    return result.id ? result : undefined;
  }

  createUrl(baseUrl: string, vi: VideoInfo, params: UrlParameters, type: string) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }

    let url = baseUrl + vi.id;
    const startTime = params.start;
    delete params.start;

    if (params.hash) {
      if (type === 'embed') {
        params.h = params.hash;
      } else if (type === 'long') {
        url += '/' + params.hash;
      }
      delete params.hash;
    }

    url += combineParams(params);

    if (startTime) {
      url += '#t=' + startTime;
    }
    return url;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('https://vimeo.com/', vi, params, 'long');
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('//player.vimeo.com/video/', vi, params, 'embed');
  }
}

parser.bind(new Vimeo());
