# Implementation Plan: Hello World Node.js App

## Feature Description

A minimal Node.js "Hello World" application with a test suite, runnable from the repo root.

## Files to Create or Modify

| File | Action | Purpose |
|------|--------|---------|
| `package.json` | Create | npm project config, test script |
| `index.js` | Create | Main entry point, prints "Hello, World!" |
| `index.test.js` | Create | Unit test for the hello world output |

All files go directly in the repo root (`/home/droid-user/github/diyharness-test-v3`).

## Technology Choices

- **Runtime**: Node.js (no framework needed for hello world)
- **Test framework**: Jest — industry standard, zero-config for simple projects
- **Language**: Plain JavaScript (CommonJS) — no build step required

## Implementation Steps

1. Create `package.json` with:
   - `"main": "index.js"`
   - `"scripts": { "test": "jest", "build": "echo 'No build step'" }`
   - `"devDependencies": { "jest": "^29.x" }`

2. Create `index.js`:
   - Export a `hello()` function that returns `"Hello, World!"`
   - When run directly (`node index.js`), call `hello()` and print the result

3. Create `index.test.js`:
   - Import `hello` from `./index`
   - Assert `hello()` returns `"Hello, World!"`

4. Run `npm install` to install Jest.

5. Verify `npm test` passes and `node index.js` prints `Hello, World!`.

## Acceptance Criteria

- [ ] `node index.js` prints `Hello, World!` to stdout
- [ ] `npm test` exits with code 0 (all tests pass)
- [ ] `npm run build` exits with code 0 (no build errors)
- [ ] No files outside the repo root (no subdirectories for source code)
