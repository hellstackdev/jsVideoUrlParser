import parser from '../base.js';
import type { FormatHandler, Provider, VideoInfo } from '../types.js';

export default class Allocine implements Provider {
  provider: string;
  alternatives?: string[];
  defaultFormat?: string;
  formats: Record<string, FormatHandler>;
  mediaTypes: Record<string, string>;
  constructor() {
    this.provider = 'allocine';
    this.alternatives = [];
    this.defaultFormat = 'embed';
    this.formats = {
      embed: videoInfo => this.createEmbedUrl(videoInfo),
    };
    this.mediaTypes = {
      VIDEO: 'video',
    };
  }

  parseUrl(url: string) {
    const match = url.match(/(?:\/video\/player_gen_cmedia=)([A-Za-z0-9]+)/i);
    return match ? match[1] : undefined;
  }

  parse(url: string) {
    const result: VideoInfo = {
      mediaType: this.mediaTypes.VIDEO,
      id: this.parseUrl(url),
    };
    return result.id ? result : undefined;
  }

  createEmbedUrl(vi: VideoInfo) {
    if (!vi.id || vi.mediaType !== this.mediaTypes.VIDEO) {
      return undefined;
    }

    return 'https://player.allocine.fr/' + vi.id + '.html';
  }
}

parser.bind(new Allocine());
