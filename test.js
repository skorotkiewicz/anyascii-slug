import assert from 'node:assert/strict';
import slugify from './index.js';

assert.strictEqual(slugify('άνθρωποι'), 'anthropoi');
assert.strictEqual(slugify('Hello World'), 'hello-world');
assert.strictEqual(slugify('  Multiple   Spaces  '), 'multiple-spaces');
assert.strictEqual(slugify('Café au Lait'), 'cafe-au-lait');
assert.strictEqual(slugify('___'), '');
assert.strictEqual(slugify('Already-a-slug'), 'already-a-slug');

console.log('ok');
