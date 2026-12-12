import { expect, test } from 'vite-plus/test';
import UrlParser from '../src/urlParser.js';
import type { ParserOptions, Provider, UrlParameters, VideoInfo } from '../src/types.js';

class Foo implements Provider {
  provider = 'foo';
  alternatives = ['bar'];
  defaultFormat = 'long';
  mediaTypes = {};
  formats = {
    long: (videoInfo: VideoInfo, params: UrlParameters) => `${videoInfo.provider}:${params.foo ?? 'empty'}`,
  };

  parse(url: string): VideoInfo {
    return { id: url };
  }
}

class NoParser implements Provider {
  provider = 'nopc';
  formats = {};
}

test('UrlParser: undefined', () => {
  expect(new UrlParser().parse('https://')).toBe(undefined);
  expect(new UrlParser().parse('asdasd')).toBe(undefined);
  expect(new UrlParser().parse()).toBe(undefined);
  expect(new UrlParser().create()).toBe(undefined);
  // @ts-expect-error Invalid options are rejected at runtime.
  expect(new UrlParser().create({})).toBe(undefined);
  // @ts-expect-error Invalid video info is rejected at runtime.
  expect(new UrlParser().create({ videoInfo: 'asd' })).toBe(undefined);
  expect(new UrlParser().create({ videoInfo: {} })).toBe(undefined);
});

test('UrlParser: construct with a provider', () => {
  const parser = new UrlParser({ providers: [new Foo()] });

  expect(parser.parse('https://abc.foo.def')?.provider).toBe('foo');
});

test('UrlParser: register a provider on an instance', () => {
  const parser = new UrlParser();
  parser.register(new Foo());

  expect(parser.parse('https://abc.foo.def')?.provider).toBe('foo');
});

test('UrlParser: parse invalid url', () => {
  const parser = new UrlParser({ providers: [new Foo()] });

  expect(parser.parse('abc.def')).toBeUndefined();
});

test('UrlParser: parse urls handled by foo plugin', () => {
  const parser = new UrlParser({ providers: [new Foo()] });

  expect(parser.parse('http://bar.def')?.provider).toBe('foo');
  expect(parser.parse('https://abc.foo.def/ghi')?.provider).toBe('foo');
  expect(parser.parse('//abc.foo.def/ghi')?.provider).toBe('foo');
});

test('UrlParser: create with known provider and format', () => {
  const parser = new UrlParser({ providers: [new Foo()] });

  const obj = {
    videoInfo: {
      provider: 'foo',
    },
    format: 'long',
  };
  expect(parser.create(obj)).toBe('foo:empty');
});

test('UrlParser: create with unknown format', () => {
  const parser = new UrlParser({ providers: [new Foo()] });

  const obj = {
    videoInfo: {
      provider: 'foo',
    },
    format: 'abc',
  };
  expect(parser.create(obj)).toBeUndefined();
});

test('UrlParser: try to create with unknown provider', () => {
  const parser = new UrlParser({ providers: [new Foo()] });

  const obj = {
    videoInfo: {
      provider: 'abc',
    },
  };
  expect(parser.create(obj)).toBeUndefined();
});

test('UrlParser: create with internal params', () => {
  const parser = new UrlParser({ providers: [new Foo()] });

  const obj: ParserOptions = {
    videoInfo: {
      provider: 'foo',
      params: {
        foo: 'bar',
      },
    },
    params: 'internal',
  };
  expect(parser.create(obj)).toBe('foo:bar');
});

test('UrlParser: plugin with no parse', () => {
  const parser = new UrlParser({ providers: [new NoParser()] });

  expect(parser.parse('http://abc.com')).toBeUndefined();
});

test('UrlParser: plugin with no create', () => {
  const parser = new UrlParser({ providers: [new NoParser()] });

  const obj = {
    videoInfo: {
      provider: 'nopc',
    },
  };
  expect(parser.create(obj)).toBeUndefined();
});

test('UrlParser: reject duplicate provider names and aliases', () => {
  expect(() => new UrlParser({ providers: [new Foo(), new Foo()] })).toThrow(
    'Provider name or alias "foo" is already registered',
  );
});

test('UrlParser: provider registrations are isolated between instances', () => {
  const withFoo = new UrlParser({ providers: [new Foo()] });
  const withoutFoo = new UrlParser();

  expect(withFoo.parse('https://abc.foo.def')?.provider).toBe('foo');
  expect(withoutFoo.parse('https://abc.foo.def')).toBeUndefined();
});
