import { combineParams } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class TeacherTube implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'teachertube';
    this.alternatives = [];
    this.defaultFormat = 'long';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
      AUDIO: 'audio',
      DOCUMENT: 'document',
      CHANNEL: 'channel',
      COLLECTION: 'collection',
      GROUP: 'group',
    };
  }

  parse(url: string, params: UrlParameters = {}) {
    const result: VideoInfo = {};

    result.list = this.parsePlaylist(params);
    result.params = params;

    const match = url.match(/\/(audio|video|document|user\/channel|collection|group)\/(?:[\w-]+-)?(\w+)/);

    if (!match) {
      return undefined;
    }
    result.mediaType = this.parseMediaType(match[1]);
    result.id = match[2];

    return result;
  }

  parsePlaylist(params: UrlParameters) {
    if (params['playlist-id']) {
      const list = params['playlist-id'];
      delete params['playlist-id'];
      return list?.toString();
    }
    return undefined;
  }

  parseMediaType(mediaTypeMatch: string) {
    switch (mediaTypeMatch) {
      case 'audio':
        return this.mediaTypes.AUDIO;
      case 'video':
        return this.mediaTypes.VIDEO;
      case 'document':
        return this.mediaTypes.DOCUMENT;
      case 'user/channel':
        return this.mediaTypes.CHANNEL;
      case 'collection':
        return this.mediaTypes.COLLECTION;
      case 'group':
        return this.mediaTypes.GROUP;
    }
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    if (!vi.id) {
      return undefined;
    }
    let url = 'https://www.teachertube.com/';

    if (vi.list) {
      params['playlist-id'] = vi.list;
    }

    if (vi.mediaType === this.mediaTypes.CHANNEL) {
      url += 'user/channel/';
    } else {
      url += vi.mediaType + '/';
    }
    url += vi.id;

    url += combineParams(params);

    return url;
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    if (!vi.id) {
      return undefined;
    }

    let url = 'https://www.teachertube.com/embed/';

    if (vi.mediaType === this.mediaTypes.VIDEO || vi.mediaType === this.mediaTypes.AUDIO) {
      url += vi.mediaType + '/' + vi.id;
    } else {
      return undefined;
    }

    url += combineParams(params);

    return url;
  }
}

parser.bind(new TeacherTube());
