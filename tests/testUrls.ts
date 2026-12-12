import { expect } from 'vite-plus/test';
import type UrlParser from '../src/urlParser.js';
import type { VideoInfo } from '../src/types.js';

interface UrlTestCase {
  urls: string[];
  videoInfo: VideoInfo;
  formats: Record<string, string | undefined>;
}

export const testUrls = (parser: UrlParser, obj: UrlTestCase): void => {
  const { urls, videoInfo, formats } = obj;
  for (const url of urls) {
    expect(parser.parse(url), 'Parse Url: ' + url).toEqual(videoInfo);
  }
  for (const format of Object.keys(formats)) {
    const createdUrl = parser.create({ videoInfo, format, params: videoInfo.params });
    expect(createdUrl, 'Created Url: ' + createdUrl).toBe(formats[format]);
  }
};
