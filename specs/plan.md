# Implementation Plan: Hello World Node.js App

## Feature Description

A minimal Node.js "Hello World" application with a test suite, runnable from the repo root.

## Files to Create or Modify

| File | Action | Purpose |
|------|--------|---------|
| `package.json` | Create | npm project config with mocha test runner |
| `index.js` | Create | Main entry point — exports `hello()`, prints when run directly |
| `test/index.test.js` | Create | Unit tests for the hello function |

All files go directly in the repo root (`/home/droid-user/github/diyharness-test-v3`),
with tests in `test/`.

## Technology Choices

- **Runtime**: Node.js (no framework needed for hello world)
- **Test framework**: Mocha — lightweight, runs `test/**/*.test.js`
- **Assertion library**: Node.js built-in `assert` — no extra dependency
- **Language**: Plain JavaScript (CommonJS) — no build step required

## Implementation Steps

1. Create `package.json` with:
   - `"main": "index.js"`
   - `"scripts": { "test": "mocha 'test/**/*.test.js' --timeout 10000", "build": "echo 'No build step'" }`
   - `"devDependencies": { "mocha": "^10.x", "sinon": "^17.x", "nyc": "^15.x" }`

2. Create `index.js`:
   - Export a `hello()` function that returns `"Hello, World!"`
   - When run directly (`node index.js`), call `hello()` and print the result via `console.log`

3. Create `test/index.test.js`:
   - Import `hello` from `../index`
   - Assert `hello()` returns `"Hello, World!"` (strict equality)
   - Assert `hello()` returns a string
   - Assert output includes `"Hello"`

4. Run `npm install` to install mocha and dev dependencies.

5. Verify `npm test` passes and `node index.js` prints `Hello, World!`.

## Acceptance Criteria

- [x] `node index.js` prints `Hello, World!` to stdout
- [x] `npm test` exits with code 0 (all 3 tests pass)
- [x] `npm run build` exits with code 0 (no build errors)
- [x] No source files outside the repo root (tests in `test/`, source at root)
