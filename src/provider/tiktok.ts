import { combineParams } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class TikTok implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'tiktok';
    this.defaultFormat = 'long';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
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

    const match = url.match(/@([^/]+)\/video\/(\d{19})/);

    if (!match) {
      return;
    }

    result.channel = match[1];
    result.id = match[2];

    return result;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    let url = '';

    if (vi.mediaType === this.mediaTypes.VIDEO && vi.id && vi.channel) {
      url += `https://www.tiktok.com/@${vi.channel}/video/${vi.id}`;
    } else {
      return undefined;
    }

    url += combineParams(params);

    return url;
  }
}

parser.bind(new TikTok());
