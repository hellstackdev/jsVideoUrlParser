import { combineParams } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Facebook implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'facebook';
    this.alternatives = [];
    this.defaultFormat = 'long';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      watch: (videoInfo, params) => this.createWatchUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
    };
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {
      params: params,
      mediaType: this.mediaTypes.VIDEO,
    };

    const match = url.match(/(?:\/(\d+))?\/videos(?:\/.*?)?\/(\d+)/i);
    if (match) {
      if (match[1]) {
        result.pageId = match[1];
      }
      result.id = match[2];
    }
    if (params.v && !result.id) {
      result.id = params.v.toString();
      delete params.v;
      result.params = params;
    }

    if (!result.id) {
      return undefined;
    }

    return result;
  }

  createWatchUrl(vi: VideoInfo, params: UrlParameters) {
    let url = 'https://facebook.com/watch/';

    if (vi.mediaType !== this.mediaTypes.VIDEO || !vi.id) {
      return undefined;
    }
    params = { v: vi.id };
    url += combineParams(params);

    return url;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    let url = 'https://facebook.com/';

    if (vi.pageId) {
      url += vi.pageId;
    } else {
      return undefined;
    }

    if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      url += '/videos/' + vi.id;
    } else {
      return undefined;
    }

    url += combineParams(params);

    return url;
  }
}

parser.bind(new Facebook());
