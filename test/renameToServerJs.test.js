'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TEST_SERVER_PATH = path.join(ROOT, 'TEST-SERVER.js');
const TEST_TXT_PATH = path.join(ROOT, 'TEST.txt');

describe('Rename TEST.txt → TEST-SERVER.js', () => {
  it('TEST-SERVER.js exists in repo root', () => {
    assert.ok(
      fs.existsSync(TEST_SERVER_PATH),
      'TEST-SERVER.js must exist in repo root after rename'
    );
  });

  it('TEST.txt no longer exists (was renamed away)', () => {
    assert.ok(
      !fs.existsSync(TEST_TXT_PATH),
      'TEST.txt must not exist — it should have been renamed to TEST-SERVER.js'
    );
  });

  it('TEST-SERVER.js has .js extension', () => {
    assert.strictEqual(path.extname(TEST_SERVER_PATH), '.js');
  });

  it('content includes console.log call', () => {
    const content = fs.readFileSync(TEST_SERVER_PATH, 'utf8');
    assert.ok(
      content.includes('console.log'),
      `Expected console.log in TEST-SERVER.js, got: "${content}"`
    );
  });

  it("content prints 'hello world' via console.log", () => {
    const content = fs.readFileSync(TEST_SERVER_PATH, 'utf8');
    assert.ok(
      content.includes("console.log('hello world')"),
      `Expected console.log('hello world'), got: "${content}"`
    );
  });

  it('content is non-empty', () => {
    const content = fs.readFileSync(TEST_SERVER_PATH, 'utf8').trim();
    assert.ok(content.length > 0, 'TEST-SERVER.js must not be empty');
  });

  it('file is parseable as JavaScript (no syntax errors)', () => {
    const content = fs.readFileSync(TEST_SERVER_PATH, 'utf8');
    assert.doesNotThrow(
      () => new Function(content),
      'TEST-SERVER.js must contain valid JavaScript'
    );
  });
});
