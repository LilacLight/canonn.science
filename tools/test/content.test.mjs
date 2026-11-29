import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkNameOrNames, toNames } from '../lib/content.mjs';

const check = (meta, key, opts) => {
  const errors = [];
  checkNameOrNames('demo', meta, key, (slug, msg) => errors.push(msg), opts);
  return errors;
};

test('toNames normalizes string, array and absent values', () => {
  assert.deepEqual(toNames(undefined), []);
  assert.deepEqual(toNames(null), []);
  assert.deepEqual(toNames('Jane Doe'), ['Jane Doe']);
  assert.deepEqual(toNames(['Jane Doe', 'John Roe']), ['Jane Doe', 'John Roe']);
});

test('author accepts a plain string or an array of names', () => {
  assert.deepEqual(check({ author: 'Jane Doe' }, 'author'), []);
  assert.deepEqual(check({ author: ['Delmonte', 'Outspan'] }, 'author'), []);
  assert.deepEqual(check({}, 'author'), []);
});

test('author rejects bad values', () => {
  assert.ok(check({ author: '' }, 'author').length);
  assert.ok(check({ author: [] }, 'author').length);
  assert.ok(check({ author: ['Jane', 'Jane'] }, 'author').length); // duplicate
  assert.ok(check({ author: ['<b>Jane</b>'] }, 'author').length); // no < or >
  assert.ok(check({ author: Array.from({ length: 9 }, (_, i) => `Author ${i}`) }, 'author').length); // over max
  assert.ok(check({ author: { not: 'a string or array' } }, 'author').length);
});

test('contributors must be an array, even for a single name', () => {
  assert.deepEqual(check({ contributors: ['ByteSturm'] }, 'contributors', { arrayOnly: true, max: 60 }), []);
  assert.ok(check({ contributors: 'ByteSturm' }, 'contributors', { arrayOnly: true, max: 60 }).length);
});
