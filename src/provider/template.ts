import { combineParams, getTime } from '../util.js';
import parser from '../base.js';
import type { FormatHandler, Provider, UrlParameters, VideoInfo } from '../types.js';

export default class Template implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    //Main urls that the provider users
    this.provider = 'template';
    //Alternatives such as shortened versions e.g. youtube.com, youtu.be
    this.alternatives = ['temp'];
    this.defaultFormat = 'long';
    //List of formats and their functions
    this.formats = {
      long: (videoInfo, params) => this.createLongUrl(videoInfo, params),
      short: (videoInfo, params) => this.createShortUrl(videoInfo, params),
    };
    this.mediaTypes = {
      VIDEO: 'video',
      PLAYLIST: 'playlist',
    };
  }

  parse(url: string, params: UrlParameters = {}) {
    //Set up the videoInfo object with relevant information
    const result: VideoInfo = {
      params: params,
      mediaType: this.mediaTypes.VIDEO,
    };

    //Parse the url with regex or the query parameters might contain the id
    const match = url.match(/com\/(?:example\/id\/)?([\w-]+)/);
    result.id = match ? match[1] : params.id?.toString();

    //Parse time parameters to turn it from the string 1m30s into the number 90
    if (params.start) {
      params.start = getTime(params.start);
    }

    //Return nothing when parsing failed
    if (!result.id) {
      return undefined;
    }

    return result;
  }

  createLongUrl(vi: VideoInfo, params: UrlParameters) {
    let url = '';

    //Create the url depending on the media type
    if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      url += 'https://template.com/example/id/' + vi.id;
    } else {
      return undefined;
    }

    //Add query parameters back e.g.
    //https://template.com/example/id/abcde?foo=bar&baz=qux
    url += combineParams(params);

    return url;
  }

  createShortUrl(vi: VideoInfo, params: UrlParameters) {
    let url = '';

    //Create shortened urls
    if (vi.mediaType === this.mediaTypes.VIDEO && vi.id) {
      url += 'https://temp.com/' + vi.id;
    } else {
      return undefined;
    }

    url += combineParams(params);

    return url;
  }
}

parser.bind(new Template());
