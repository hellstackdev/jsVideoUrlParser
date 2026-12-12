import { combineParams } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Youku implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'youku';
    this.defaultFormat = 'long';
    this.formats = {
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      flash: (videoInfo, params) => this.createFlashUrl(videoInfo, params),
      static: (videoInfo, params) => this.createStaticUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
    };
  }

  parseUrl(url: string) {
    const match = url.match(/(?:(?:embed|sid)\/|v_show\/id_|VideoIDS=)([a-zA-Z0-9]+)/);
    return match ? match[1] : undefined;
  }

  parseParameters(params: UrlParameters) {
    if (params.VideoIDS) {
      delete params.VideoIDS;
    }
    return params;
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {
      mediaType: this.mediaTypes.VIDEO,
      id: this.parseUrl(url),
      params: this.parseParameters(params),
    };

    if (!result.id) {
      return undefined;
    }
    return result;
  }

  createUrl(baseUrl: string, vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }
    let url = baseUrl + vi.id;

    url += combineParams(params);
    return url;
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('http://player.youku.com/embed/', vi, params);
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('http://v.youku.com/v_show/id_', vi, params);
  }

  createStaticUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createUrl('http://static.youku.com/v1.0.0638/v/swf/loader.swf?VideoIDS=', vi, params);
  }

  createFlashUrl(vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }
    let url = 'http://player.youku.com/player.php/sid/' + vi.id + '/v.swf';

    url += combineParams(params);
    return url;
  }
}

parser.bind(new Youku());
