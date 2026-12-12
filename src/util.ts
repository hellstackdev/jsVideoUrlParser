import type { UrlParameters } from './types.js';

export const getQueryParams = (query?: unknown): UrlParameters => {
  if (typeof query !== 'string') {
    return {};
  }
  const normalizedQuery = query.split('+').join(' ');

  const match = normalizedQuery.match(/(?:[?](?:[^=]+)=(?:[^&#]*)(?:[&](?:[^=]+)=(?:[^&#]*))*(?:[#].*)?)|(?:[#].*)/);
  if (match === null) {
    return {};
  }

  const parts = match[0].slice(1).split(/[&#=]/);
  const params: UrlParameters = {};

  for (let index = 0; index < parts.length; index += 2) {
    params[decodeURIComponent(parts[index])] = decodeURIComponent(parts[index + 1] || '');
  }

  return params;
};

export const combineParams = (params?: UrlParameters, hasParams = false): string => {
  if (!params || typeof params !== 'object') {
    return '';
  }

  const keys = Object.keys(params).sort();
  if (keys.length === 0) {
    return '';
  }

  let combined = '';
  let index = 0;
  if (!hasParams) {
    combined += `?${keys[0]}=${params[keys[0]]}`;
    index = 1;
  }

  for (; index < keys.length; index += 1) {
    combined += `&${keys[index]}=${params[keys[index]]}`;
  }
  return combined;
};

const getLetterTime = (timeString: string): number => {
  const timeValues: Record<string, number> = {
    s: 1,
    m: 60,
    h: 60 * 60,
    d: 60 * 60 * 24,
    w: 60 * 60 * 24 * 7,
  };
  const timePairs = timeString
    .replace(/([smhdw])/g, ' $1 ')
    .trim()
    .split(' ');

  let totalSeconds = 0;
  for (let index = 0; index < timePairs.length; index += 2) {
    totalSeconds += Number.parseInt(timePairs[index], 10) * timeValues[timePairs[index + 1] || 's'];
  }
  return totalSeconds;
};

const getColonTime = (timeString: string): number => {
  const timeValues = [1, 60, 60 * 60, 60 * 60 * 24, 60 * 60 * 24 * 7];
  const timePairs = timeString.split(':');

  let totalSeconds = 0;
  for (let index = 0; index < timePairs.length; index += 1) {
    totalSeconds += Number.parseInt(timePairs[index], 10) * timeValues[timePairs.length - index - 1];
  }
  return totalSeconds;
};

export const getTime = (timeString?: string | number | boolean): number => {
  if (typeof timeString !== 'string') {
    return 0;
  }
  if (/^(\d+[smhdw]?)+$/.test(timeString)) {
    return getLetterTime(timeString);
  }
  if (/^(\d+:?)+$/.test(timeString)) {
    return getColonTime(timeString);
  }
  return 0;
};
