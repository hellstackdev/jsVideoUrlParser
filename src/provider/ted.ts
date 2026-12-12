import { combineParams } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Ted implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'ted';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
      PLAYLIST: 'playlist',
    };
  }

  parseUrl(url: string, result: VideoInfo) {
    const match = url.match(/\/(talks|playlists\/(\d+))\/([\w-]+)/i);
    if (!match) {
      return result;
    }

    const channel = match[1];
    result.channel = channel.split('/')[0];
    result.id = match[3];

    if (result.channel === 'playlists') {
      result.list = match[2];
    }

    return result;
  }

  parseMediaType(result: VideoInfo) {
    if (result.id && result.channel === 'playlists') {
      delete result.channel;
      result.mediaType = this.mediaTypes.PLAYLIST;
    }
    if (result.id && result.channel === 'talks') {
      delete result.channel;
      result.mediaType = this.mediaTypes.VIDEO;
    }

    return result;
  }

  parse(url: string, params: UrlParameters = {}) {
    let result: VideoInfo = {
      params: params,
    };

    result = this.parseUrl(url, result);
    result = this.parseMediaType(result);

    if (!result.id) {
      return undefined;
    }

    return result;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    let url = '';

    if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      url += 'https://ted.com/talks/' + vi.id;
    } else if (vi.mediaType === this.mediaTypes.PLAYLIST && vi.id) {
      url += 'https://ted.com/playlists/' + vi.list + '/' + vi.id;
    } else {
      return undefined;
    }

    url += combineParams(params);

    return url;
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    let url = 'https://embed.ted.com/';

    if (vi.mediaType === this.mediaTypes.PLAYLIST && vi.id) {
      url += 'playlists/' + vi.list + '/' + vi.id;
    } else if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      url += 'talks/' + vi.id;
    } else {
      return undefined;
    }

    url += combineParams(params);
    return url;
  }
}

parser.bind(new Ted());
