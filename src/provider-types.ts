import type { UrlParameter, VideoInfo } from './types.js';

export interface AllocineUrlParameters {
  [key: string]: UrlParameter;
}

export type AllocineMediaTypes = 'video';

export interface AllocineVideoInfo extends VideoInfo<AllocineUrlParameters, AllocineMediaTypes> {
  provider: 'allocine';
}

export type AllocineParseResult = AllocineVideoInfo | undefined;

export interface CanalPlusUrlParameters {
  [key: string]: UrlParameter;
}

export type CanalPlusMediaTypes = 'video';

export interface CanalPlusVideoInfo extends VideoInfo<CanalPlusUrlParameters, CanalPlusMediaTypes> {
  provider: 'canalplus';
}

export type CanalPlusParseResult = CanalPlusVideoInfo | undefined;

export interface CoubUrlParameters {
  [key: string]: UrlParameter;
}

export type CoubMediaTypes = 'video';

export interface CoubVideoInfo extends VideoInfo<CoubUrlParameters, CoubMediaTypes> {
  provider: 'coub';
}

export type CoubParseResult = CoubVideoInfo | undefined;

export interface DailymotionUrlParameters {
  [key: string]: UrlParameter;
  start?: number;
}

export type DailymotionMediaTypes = 'video';

export interface DailymotionVideoInfo extends VideoInfo<DailymotionUrlParameters, DailymotionMediaTypes> {
  provider: 'dailymotion';
}

export type DailymotionParseResult = DailymotionVideoInfo | undefined;

export interface FacebookUrlParameters {
  [key: string]: UrlParameter;
}

export type FacebookMediaTypes = 'video';

export interface FacebookVideoInfo extends VideoInfo<FacebookUrlParameters, FacebookMediaTypes> {
  provider: 'facebook';
  pageId?: string;
}

export type FacebookParseResult = FacebookVideoInfo | undefined;

export interface LoomUrlParameters {
  [key: string]: UrlParameter;
}

export type LoomMediaTypes = 'video';

export interface LoomVideoInfo extends VideoInfo<LoomUrlParameters, LoomMediaTypes> {
  provider: 'loom';
}

export type LoomParseResult = LoomVideoInfo | undefined;

export interface SoundCloudUrlParameters {
  [key: string]: UrlParameter;
  start?: number;
}

export type SoundCloudMediaTypes = 'track' | 'playlist' | 'apitrack' | 'apiplaylist';

export interface SoundCloudVideoInfo extends VideoInfo<SoundCloudUrlParameters, SoundCloudMediaTypes> {
  provider: 'soundcloud';
  list?: string;
  channel?: string;
}

export type SoundCloudParseResult = SoundCloudVideoInfo | undefined;

export interface TeacherTubeUrlParameters {
  [key: string]: UrlParameter;
}

export type TeacherTubeMediaTypes = 'video' | 'audio' | 'document' | 'channel' | 'collection' | 'group';

export interface TeacherTubeVideoInfo extends VideoInfo<TeacherTubeUrlParameters, TeacherTubeMediaTypes> {
  provider: 'teachertube';
  list?: string;
}

export type TeacherTubeParseResult = TeacherTubeVideoInfo | undefined;

export interface TedUrlParameters {
  [key: string]: UrlParameter;
}

export type TedMediaTypes = 'video' | 'playlist';

export interface TedVideoInfo extends VideoInfo<TedUrlParameters, TedMediaTypes> {
  provider: 'ted';
  list?: string;
}

export type TedParseResult = TedVideoInfo | undefined;

export interface TemplateUrlParameters {
  start?: number;
  [key: string]: UrlParameter;
}

export type TemplateMediaTypes = 'video' | 'playlist';

export interface TemplateVideoInfo extends VideoInfo<TemplateUrlParameters, TemplateMediaTypes> {
  provider: 'template';
}

export type TemplateParseResult = TemplateVideoInfo | undefined;

export interface TiktokUrlParameters {
  [key: string]: UrlParameter;
}

export type TiktokMediaTypes = 'video';

export interface TiktokVideoInfo extends VideoInfo<TiktokUrlParameters, TiktokMediaTypes> {
  provider: 'tiktok';
  channel: string;
}

export type TiktokParseResult = TiktokVideoInfo | undefined;

export interface TwitchUrlParameters {
  [key: string]: UrlParameter;
  start?: number;
}

export type TwitchMediaTypes = 'stream' | 'video' | 'clip';

export interface TwitchVideoInfo extends VideoInfo<TwitchUrlParameters, TwitchMediaTypes> {
  provider: 'twitch';
  channel?: string;
}

export type TwitchParseResult = TwitchVideoInfo | undefined;

export interface VimeoUrlParameters {
  [key: string]: UrlParameter;
  start?: number;
}

export type VimeoMediaTypes = 'video';

export interface VimeoVideoInfo extends VideoInfo<VimeoUrlParameters, VimeoMediaTypes> {
  provider: 'vimeo';
}

export type VimeoParseResult = VimeoVideoInfo | undefined;

export interface WistiaUrlParameters {
  [key: string]: UrlParameter;
  start?: number;
}

export type WistiaMediaTypes = 'video' | 'embedvideo';

export interface WistiaVideoInfo extends VideoInfo<WistiaUrlParameters, WistiaMediaTypes> {
  provider: 'wistia';
  channel?: string;
}

export type WistiaParseResult = WistiaVideoInfo | undefined;

export interface YoukuUrlParameters {
  [key: string]: UrlParameter;
}

export type YoukuMediaTypes = 'video';

export interface YoukuVideoInfo extends VideoInfo<YoukuUrlParameters, YoukuMediaTypes> {
  provider: 'youku';
}

export type YoukuParseResult = YoukuVideoInfo | undefined;

export interface YouTubeUrlParameters {
  start?: number;
  [key: string]: UrlParameter;
}

export type YouTubeMediaTypes = 'video' | 'playlist' | 'share' | 'channel';

export interface YouTubeVideoInfo extends VideoInfo<YouTubeUrlParameters, YouTubeMediaTypes> {
  provider: 'youtube';
  list?: string;
}

export type YouTubeParseResult = YouTubeVideoInfo | undefined;
