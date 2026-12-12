import { combineParams, getTime } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class YouTube implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  imageQualities: Record<string, string>;
  defaultImageQuality: string;
  constructor() {
    this.provider = 'youtube';
    this.alternatives = ['youtu', 'ytimg'];
    this.defaultFormat = 'long';
    this.formats = {
      short: (videoInfo, params) => this.createShortUrl(videoInfo, params),
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
      shortImage: (videoInfo, params) => this.createShortImageUrl(videoInfo, params),
      longImage: (videoInfo, params) => this.createLongImageUrl(videoInfo, params),
    };
    this.imageQualities = {
      0: '0',
      1: '1',
      2: '2',
      3: '3',
      DEFAULT: 'default',
      HQDEFAULT: 'hqdefault',
      SDDEFAULT: 'sddefault',
      MQDEFAULT: 'mqdefault',
      MAXRESDEFAULT: 'maxresdefault',
    };
    this.defaultImageQuality = this.imageQualities.HQDEFAULT;
    this.mediaTypes = {
      VIDEO: 'video',
      PLAYLIST: 'playlist',
      SHARE: 'share',
      CHANNEL: 'channel',
    };
  }

  parseVideoUrl(url: string) {
    const match = url.match(/(?:(?:v|vi|be|videos|embed)\/(?!videoseries)|(?:v|ci)=)([\w-]{11})/i);
    return match ? match[1] : undefined;
  }

  parseChannelUrl(url: string) {
    // Match an opaque channel ID
    let match = url.match(/\/channel\/([\w-]+)/);
    if (match) {
      return { id: match[1], mediaType: this.mediaTypes.CHANNEL };
    }

    // Match a vanity channel name or a user name. User urls are deprecated and
    // currently redirect to the channel of that same name.
    match = url.match(/\/(?:c|user)\/([\w-]+)/);
    if (match) {
      return { name: match[1], mediaType: this.mediaTypes.CHANNEL };
    }
  }

  parseParameters(params: UrlParameters, result: VideoInfo) {
    if (params.start || params.t) {
      params.start = getTime(params.start || params.t);
      delete params.t;
    }
    if (params.v === result.id) {
      delete params.v;
    }
    if (params.list === result.id) {
      delete params.list;
    }

    return params;
  }

  parseMediaType(result: VideoInfo) {
    const params = result.params ?? {};
    result.params = params;
    if (params.list) {
      result.list = String(params.list);
      delete params.list;
    }
    if (result.id && !params.ci) {
      result.mediaType = this.mediaTypes.VIDEO;
    } else if (result.list) {
      delete result.id;
      result.mediaType = this.mediaTypes.PLAYLIST;
    } else if (params.ci) {
      delete params.ci;
      result.mediaType = this.mediaTypes.SHARE;
    } else {
      return undefined;
    }
    return result;
  }

  parse(url: string, params: UrlParameters = {}) {
    const channelResult = this.parseChannelUrl(url);
    if (channelResult) {
      return channelResult;
    } else {
      const result: VideoInfo = {
        params: params,
        id: this.parseVideoUrl(url),
      };
      result.params = this.parseParameters(params, result);
      return this.parseMediaType(result);
    }
  }

  createShortUrl(vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }

    let url = 'https://youtu.be/' + vi.id;
    if (params.start) {
      url += '#t=' + params.start;
    }
    return url;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    let url = '';
    const startTime = params.start;
    delete params.start;

    if (vi.mediaType === this.mediaTypes.CHANNEL) {
      if (vi.id) {
        url += 'https://www.youtube.com/channel/' + vi.id;
      } else if (vi.name) {
        url += 'https://www.youtube.com/c/' + vi.name;
      } else {
        return undefined;
      }
    } else if (vi.mediaType === this.mediaTypes.PLAYLIST && vi.list) {
      params.feature = 'share';
      url += 'https://www.youtube.com/playlist';
    } else if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      params.v = vi.id;
      url += 'https://www.youtube.com/watch';
    } else if (vi.mediaType === this.mediaTypes.SHARE && vi.id) {
      params.ci = vi.id;
      url += 'https://www.youtube.com/shared';
    } else {
      return undefined;
    }

    if (vi.list) {
      params.list = vi.list;
    }

    url += combineParams(params);

    if (vi.mediaType !== this.mediaTypes.PLAYLIST && startTime) {
      url += '#t=' + startTime;
    }
    return url;
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    let url = 'https://www.youtube.com/embed';

    if (vi.mediaType === this.mediaTypes.PLAYLIST && vi.list) {
      params.listType = 'playlist';
    } else if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      url += '/' + vi.id;
      //loop hack
      if (params.loop === '1') {
        params.playlist = vi.id;
      }
    } else {
      return undefined;
    }

    if (vi.list) {
      params.list = vi.list;
    }

    url += combineParams(params);

    return url;
  }

  createImageUrl(baseUrl: string, vi: VideoInfo, params: UrlParameters) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }
    const url = baseUrl + vi.id + '/';
    const quality = params.imageQuality || this.defaultImageQuality;

    return url + quality + '.jpg';
  }

  createShortImageUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createImageUrl('https://i.ytimg.com/vi/', vi, params);
  }

  createLongImageUrl(vi: VideoInfo, params: UrlParameters) {
    return this.createImageUrl('https://img.youtube.com/vi/', vi, params);
  }
}

parser.bind(new YouTube());
