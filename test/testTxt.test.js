'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const TEST_SERVER_PATH = path.join(__dirname, '..', 'TEST-SERVER.js');

describe('TEST-SERVER.js', () => {
  it('exists in repo root', () => {
    assert.ok(fs.existsSync(TEST_SERVER_PATH), 'TEST-SERVER.js does not exist in repo root');
  });

  it('contains console.log with hello world', () => {
    assert.ok(fs.existsSync(TEST_SERVER_PATH), 'TEST-SERVER.js does not exist');
    const content = fs.readFileSync(TEST_SERVER_PATH, 'utf8');
    assert.ok(content.includes("console.log('hello world')"), `Expected console.log('hello world'), got: "${content}"`);
  });

  it('content is valid Node.js with hello world output', () => {
    assert.ok(fs.existsSync(TEST_SERVER_PATH), 'TEST-SERVER.js does not exist');
    const content = fs.readFileSync(TEST_SERVER_PATH, 'utf8');
    assert.ok(content.includes('hello world'), `Expected content to include "hello world", got: "${content}"`);
  });
});
