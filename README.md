# anyascii-slug

Slugify strings by transliterating Unicode to ASCII with [any-ascii](https://www.npmjs.com/package/any-ascii), then collapsing non-alphanumeric runs into `-`.

## Install

```sh
npm install anyascii-slug
```

## Usage

```js
import slugify from 'anyascii-slug';

slugify('άνθρωποι');
// 'anthropoi'

slugify('Hello World');
// 'hello-world'

slugify('Café au Lait');
// 'cafe-au-lait'
```

## License

MIT
