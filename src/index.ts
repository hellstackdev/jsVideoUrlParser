import UrlParser from './urlParser.js';
import Allocine from './provider/allocine.js';
import CanalPlus from './provider/canalplus.js';
import Coub from './provider/coub.js';
import Dailymotion from './provider/dailymotion.js';
import Facebook from './provider/facebook.js';
import Loom from './provider/loom.js';
import SoundCloud from './provider/soundcloud.js';
import TeacherTube from './provider/teachertube.js';
import Ted from './provider/ted.js';
import TikTok from './provider/tiktok.js';
import Twitch from './provider/twitch.js';
import Vimeo from './provider/vimeo.js';
import Wistia from './provider/wistia.js';
import Youku from './provider/youku.js';
import YouTube from './provider/youtube.js';
import type { Provider } from './types.js';

export { createParser, UrlParser } from './core.js';
export type {
  FormatHandler,
  Options,
  ParserOptions,
  Provider,
  UrlParameter,
  UrlParameters,
  UrlParserConfig,
  VideoInfo,
} from './types.js';
export type * from './provider-types.js';

export const createDefaultParser = (): UrlParser =>
  new UrlParser({
    providers: [
      new Allocine(),
      new CanalPlus(),
      new Coub(),
      new Dailymotion(),
      new Facebook(),
      new Loom(),
      new SoundCloud(),
      new TeacherTube(),
      new Ted(),
      new TikTok(),
      new Twitch(),
      new Vimeo(),
      new Wistia(),
      new Youku(),
      new YouTube(),
    ] satisfies Provider[],
  });

export {
  Allocine,
  CanalPlus,
  Coub,
  Dailymotion,
  Facebook,
  Loom,
  SoundCloud,
  TeacherTube,
  Ted,
  TikTok,
  Twitch,
  Vimeo,
  Wistia,
  Youku,
  YouTube,
};
