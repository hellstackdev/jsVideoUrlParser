import { combineParams, getTime } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Twitch implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'twitch';
    this.defaultFormat = 'long';
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      embed: (videoInfo, params) => this.createEmbedUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
      STREAM: 'stream',
      CLIP: 'clip',
    };
  }

  seperateId(id: string) {
    return {
      pre: id[0],
      id: id.substr(1),
    };
  }

  parseChannel(result: VideoInfo, params: UrlParameters) {
    const channel = params.channel || params.utm_content || result.channel;
    delete params.utm_content;
    delete params.channel;
    return channel?.toString();
  }

  parseUrl(url: string, result: VideoInfo, params: UrlParameters) {
    const match = url.match(/(clips\.)?twitch\.tv\/(?:(?:videos\/(\d+))|(\w+(?:-[\w\d-]+)?)(?:\/clip\/(\w+))?)/i);

    if (match && match[2]) {
      //video
      result.id = 'v' + match[2];
    } else if (params.video) {
      //video embed
      result.id = params.video.toString();
      delete params.video;
    } else if (params.clip) {
      //clips embed
      result.id = params.clip.toString();
      result.isClip = true;
      delete params.clip;
    } else if (match && match[1] && match[3]) {
      //clips.twitch.tv/id
      result.id = match[3];
      result.isClip = true;
    } else if (match && match[3] && match[4]) {
      //twitch.tv/channel/clip/id
      result.channel = match[3];
      result.id = match[4];
      result.isClip = true;
    } else if (match && match[3]) {
      result.channel = match[3];
    }
    return result;
  }

  parseMediaType(result: VideoInfo) {
    let mediaType;
    if (result.id) {
      if (result.isClip) {
        mediaType = this.mediaTypes.CLIP;
        delete result.isClip;
      } else {
        mediaType = this.mediaTypes.VIDEO;
      }
    } else if (result.channel) {
      mediaType = this.mediaTypes.STREAM;
    }
    return mediaType;
  }

  parseParameters(params: UrlParameters) {
    if (params.t) {
      params.start = getTime(params.t);
      delete params.t;
    }
    return params;
  }

  parse(url: string, params: UrlParameters = {}) {
    let result: VideoInfo = {};
    result = this.parseUrl(url, result, params);
    result.channel = this.parseChannel(result, params);
    result.mediaType = this.parseMediaType(result);
    result.params = this.parseParameters(params);
    return result.channel || result.id ? result : undefined;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    let url = '';

    if (vi.mediaType === this.mediaTypes.STREAM && vi.channel) {
      url = 'https://twitch.tv/' + vi.channel;
    } else if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      const sep = this.seperateId(vi.id);
      url = 'https://twitch.tv/videos/' + sep.id;
      if (params.start) {
        params.t = params.start + 's';
        delete params.start;
      }
    } else if (vi.mediaType === this.mediaTypes.CLIP && vi.id) {
      if (vi.channel) {
        url = 'https://www.twitch.tv/' + vi.channel + '/clip/' + vi.id;
      } else {
        url = 'https://clips.twitch.tv/' + vi.id;
      }
    } else {
      return undefined;
    }
    url += combineParams(params);

    return url;
  }

  createEmbedUrl(vi: VideoInfo, params: UrlParameters) {
    let url = 'https://player.twitch.tv/';

    if (vi.mediaType === this.mediaTypes.STREAM && vi.channel) {
      params.channel = vi.channel;
    } else if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      params.video = vi.id;
      if (params.start) {
        params.t = params.start + 's';
        delete params.start;
      }
    } else if (vi.mediaType === this.mediaTypes.CLIP && vi.id) {
      url = 'https://clips.twitch.tv/embed';
      params.clip = vi.id;
    } else {
      return undefined;
    }

    url += combineParams(params);

    return url;
  }
}

parser.bind(new Twitch());
