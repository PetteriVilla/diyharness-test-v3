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

describe('helloName', () => {
  let helloName;

  beforeEach(() => {
    delete require.cache[require.resolve('../index')];
    helloName = require('../index').helloName;
  });

  it('returns "Hello, Alice!" when given "Alice"', () => {
    assert.strictEqual(helloName('Alice'), 'Hello, Alice!');
  });

  it('returns a string', () => {
    assert.strictEqual(typeof helloName('World'), 'string');
  });

  it('uses the provided name in the output', () => {
    const name = 'Bob';
    assert.ok(helloName(name).includes(name));
  });

  it('throws when no name provided', () => {
    assert.throws(() => helloName(), /name/i);
  });
});

describe('helloNames', () => {
  let helloNames;

  beforeEach(() => {
    delete require.cache[require.resolve('../index')];
    helloNames = require('../index').helloNames;
  });

  it('greets a single name in an array', () => {
    assert.strictEqual(helloNames(['Alice']), 'Hello, Alice!');
  });

  it('greets multiple names separated by comma and space', () => {
    assert.strictEqual(helloNames(['Alice', 'Bob']), 'Hello, Alice and Bob!');
  });

  it('returns a string', () => {
    assert.strictEqual(typeof helloNames(['World']), 'string');
  });

  it('throws when given an empty array', () => {
    assert.throws(() => helloNames([]), /names/i);
  });

  it('throws when not given an array', () => {
    assert.throws(() => helloNames('Alice'), /array/i);
  });
});
