# VideoUrlParser

A javascript parser to extract information like provider, id, channel, start time from media urls.

A community-maintained continuation of [js-video-url-parser](https://www.npmjs.com/package/js-video-url-parser).

Originally created and maintained by
[Zod- (Julian Hangstörfer)](https://github.com/Zod-).

This fork exists to continue development, provide maintenance,
fix bugs, and introduce new features following the original
project's direction where appropriate.

## Original Project

- **Original repository:** https://github.com/Zod-/jsVideoUrlParser
- **Original author:** [Original Author](https://github.com/Zod-)
- **Original npm package:** [js-video-url-parser](https://www.npmjs.com/package/js-video-url-parser)

## Maintainers

- **Current maintainer:** [Your Name](https://github.com/your-username)

## Usage

Create an isolated parser and select the providers it supports:

```ts
import { createParser } from 'js-video-url-parser/core';
import YouTube from 'js-video-url-parser/providers/youtube';

const parser = createParser({ providers: [new YouTube()] });
const video = parser.parse('https://youtu.be/HRb7B9fPhfA');
```

`createParser()` starts with no providers. Add a custom provider through the `Provider` contract:

```ts
import { createParser, type Provider } from 'js-video-url-parser/core';

const exampleProvider: Provider = {
  provider: 'example',
  formats: {},
  parse: url => {
    const match = url.match(/example\.com\/videos\/(\w+)/);
    return match ? { id: match[1] } : undefined;
  },
};

const parser = createParser({ providers: [exampleProvider] });
```

Or use `createDefaultParser()` from the package root to create a parser with all built-in providers. Each parser owns its own provider registry; importing provider modules does not register them globally.

The package root also exports the `UrlParser` class, `createParser`, `createDefaultParser`, built-in provider classes, and public types. The default singleton export has been removed.

## License

This project retains the original MIT license.

See [LICENSE](./LICENSE) for details.
