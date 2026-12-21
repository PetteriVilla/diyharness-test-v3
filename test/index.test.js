'use strict';
const assert = require('assert');

describe('hello', () => {
  let hello;

  beforeEach(() => {
    delete require.cache[require.resolve('../index')];
    hello = require('../index').hello;
  });

  it('returns "Hello, World!"', () => {
    assert.strictEqual(hello(), 'Hello, World!');
  });

  it('returns a string', () => {
    assert.strictEqual(typeof hello(), 'string');
  });

  it('output contains "Hello"', () => {
    assert.ok(hello().includes('Hello'));
  });
});
