import { combineParams } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class CanalPlus implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'canalplus';
    this.defaultFormat = 'embed';
    this.formats = {
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
    };
  }

  parseParameters(params: UrlParameters) {
    delete params.vid;
    return params;
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {
      mediaType: this.mediaTypes.VIDEO,
      id: params.vid?.toString(),
    };
    result.params = this.parseParameters(params);

    if (!result.id) {
      return undefined;
    }
    return result;
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }
    let url = 'http://player.canalplus.fr/embed/';
    params.vid = vi.id;

    url += combineParams(params);
    return url;
  }
}

parser.bind(new CanalPlus());
