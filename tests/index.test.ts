import { expect, test } from 'vite-plus/test';
import { createDefaultParser } from '../src/index.js';

test('createDefaultParser: includes built-in providers', () => {
  const parser = createDefaultParser();

  expect(parser.parse('https://youtu.be/HRb7B9fPhfA')?.provider).toBe('youtube');
  expect(parser.parse('https://vimeo.com/76979871')?.provider).toBe('vimeo');
});

test('createDefaultParser: returns an isolated parser instance', () => {
  expect(createDefaultParser()).not.toBe(createDefaultParser());
});
