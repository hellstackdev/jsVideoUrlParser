import { combineParams, getTime } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class SoundCloud implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'soundcloud';
    this.defaultFormat = 'long';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
    };
    this.mediaTypes = {
      TRACK: 'track',
      PLAYLIST: 'playlist',
      APITRACK: 'apitrack',
      APIPLAYLIST: 'apiplaylist',
    };
  }

  parseUrl(url: string, result: VideoInfo) {
    const match = url.match(/(?:m\.)?soundcloud\.com\/(?:([\w-]+)\/(sets\/)?)([\w-]+)/i);
    if (!match) {
      return result;
    }
    result.channel = match[1];
    if (match[1] === 'playlists' || match[2]) {
      //playlist
      result.list = match[3];
    } else {
      //track
      result.id = match[3];
    }
    return result;
  }

  parseParameters(params: UrlParameters) {
    if (params.t) {
      params.start = getTime(params.t);
      delete params.t;
    }
    return params;
  }

  parseMediaType(result: VideoInfo) {
    const params = result.params ?? {};
    result.params = params;
    if (result.id) {
      if (result.channel === 'tracks') {
        delete result.channel;
        delete params.url;
        result.mediaType = this.mediaTypes.APITRACK;
      } else {
        result.mediaType = this.mediaTypes.TRACK;
      }
    }
    if (result.list) {
      if (result.channel === 'playlists') {
        delete result.channel;
        delete params.url;
        result.mediaType = this.mediaTypes.APIPLAYLIST;
      } else {
        result.mediaType = this.mediaTypes.PLAYLIST;
      }
    }
    return result;
  }

  parse(url: string, params: UrlParameters = {}) {
    let result: VideoInfo = {};
    result = this.parseUrl(url, result);
    result.params = this.parseParameters(params);
    result = this.parseMediaType(result);
    if (!result.id && !result.list) {
      return undefined;
    }
    return result;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    let url = '';
    const startTime = params.start;
    delete params.start;

    if (vi.mediaType === this.mediaTypes.TRACK && vi.id && vi.channel) {
      url = 'https://soundcloud.com/' + vi.channel + '/' + vi.id;
    } else if (vi.mediaType === this.mediaTypes.PLAYLIST && vi.list && vi.channel) {
      url = 'https://soundcloud.com/' + vi.channel + '/sets/' + vi.list;
    } else if (vi.mediaType === this.mediaTypes.APITRACK && vi.id) {
      url = 'https://api.soundcloud.com/tracks/' + vi.id;
    } else if (vi.mediaType === this.mediaTypes.APIPLAYLIST && vi.list) {
      url = 'https://api.soundcloud.com/playlists/' + vi.list;
    } else {
      return undefined;
    }

    url += combineParams(params);

    if (startTime) {
      url += '#t=' + startTime;
    }
    return url;
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    let url = 'https://w.soundcloud.com/player/';
    delete params.start;

    if (vi.mediaType === this.mediaTypes.APITRACK && vi.id) {
      params.url = 'https%3A//api.soundcloud.com/tracks/' + vi.id;
    } else if (vi.mediaType === this.mediaTypes.APIPLAYLIST && vi.list) {
      params.url = 'https%3A//api.soundcloud.com/playlists/' + vi.list;
    } else {
      return undefined;
    }

    url += combineParams(params);
    return url;
  }
}

parser.bind(new SoundCloud());
