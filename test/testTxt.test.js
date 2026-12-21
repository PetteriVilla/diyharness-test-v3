'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const TEST_TXT_PATH = path.join(__dirname, '..', 'TEST.txt');

describe('TEST.txt', () => {
  it('exists in repo root', () => {
    assert.ok(fs.existsSync(TEST_TXT_PATH), 'TEST.txt does not exist in repo root');
  });

  it('contains exactly "hello world"', () => {
    assert.ok(fs.existsSync(TEST_TXT_PATH), 'TEST.txt does not exist');
    const content = fs.readFileSync(TEST_TXT_PATH, 'utf8');
    assert.strictEqual(content.trim(), 'hello world');
  });

  it('content starts with "hello world"', () => {
    assert.ok(fs.existsSync(TEST_TXT_PATH), 'TEST.txt does not exist');
    const content = fs.readFileSync(TEST_TXT_PATH, 'utf8');
    assert.ok(content.startsWith('hello world'), `Expected content to start with "hello world", got: "${content}"`);
  });
});
