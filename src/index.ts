import './provider/allocine.js';
import './provider/canalplus.js';
import './provider/coub.js';
import './provider/dailymotion.js';
import './provider/loom.js';
import './provider/twitch.js';
import './provider/vimeo.js';
import './provider/wistia.js';
import './provider/youku.js';
import './provider/youtube.js';
import './provider/soundcloud.js';
import './provider/teachertube.js';
import './provider/tiktok.js';
import './provider/ted.js';
import './provider/facebook.js';

export { default } from './base.js';
export type {
  FormatHandler,
  Options,
  ParserOptions,
  Provider,
  UrlParameter,
  UrlParameters,
  VideoInfo,
} from './types.js';
export type * from './provider-types.js';
