import { combineParams, getTime } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Wistia implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'wistia';
    this.alternatives = [];
    this.defaultFormat = 'long';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
      embedjsonp: videoInfo => this.createEmbedJsonpUrl(videoInfo),
    };
    this.mediaTypes = {
      VIDEO: 'video',
      EMBEDVIDEO: 'embedvideo',
    };
  }

  parseUrl(url: string) {
    const match = url.match(/(?:(?:medias|iframe)\/|wvideo=)([\w-]+)/);
    return match ? match[1] : undefined;
  }

  parseChannel(url: string) {
    const match = url.match(/(?:(?:https?:)?\/\/)?([^.]*)\.wistia\./);
    const channel = match ? match[1] : undefined;
    if (channel === 'fast' || channel === 'content') {
      return undefined;
    }
    return channel;
  }

  parseParameters(params: UrlParameters, result: VideoInfo) {
    if (params.wtime) {
      params.start = getTime(params.wtime);
      delete params.wtime;
    }
    if (params.wvideo === result.id) {
      delete params.wvideo;
    }
    return params;
  }

  parseMediaType(result: VideoInfo) {
    if (result.id && result.channel) {
      return this.mediaTypes.VIDEO;
    } else if (result.id) {
      delete result.channel;
      return this.mediaTypes.EMBEDVIDEO;
    } else {
      return undefined;
    }
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {
      id: this.parseUrl(url),
      channel: this.parseChannel(url),
    };
    result.params = this.parseParameters(params, result);
    result.mediaType = this.parseMediaType(result);

    if (!result.id) {
      return undefined;
    }

    return result;
  }

  createUrl(vi: VideoInfo, params: UrlParameters, url: string) {
    if (params.start) {
      params.wtime = params.start;
      delete params.start;
    }

    url += combineParams(params);

    return url;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }
    const url = 'https://' + vi.channel + '.wistia.com/medias/' + vi.id;
    return this.createUrl(vi, params, url);
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || !(vi.mediaType === this.mediaTypes.VIDEO || vi.mediaType === this.mediaTypes.EMBEDVIDEO)) {
      return undefined;
    }
    const url = 'https://fast.wistia.com/embed/iframe/' + vi.id;
    return this.createUrl(vi, params, url);
  }

  createEmbedJsonpUrl(vi: VideoInfo) {
    if (!vi.id || !(vi.mediaType === this.mediaTypes.VIDEO || vi.mediaType === this.mediaTypes.EMBEDVIDEO)) {
      return undefined;
    }
    return 'https://fast.wistia.com/embed/medias/' + vi.id + '.jsonp';
  }
}

parser.bind(new Wistia());
