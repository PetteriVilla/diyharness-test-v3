# Implementation Plan: Rename TEST.txt to TEST-SERVER.js (Node.js hello world)

## Feature Description

Rename `TEST.txt` to `TEST-SERVER.js` and replace its plain-text content with a valid
Node.js script that prints `hello world` to stdout using `console.log`.

## Files to Create or Modify

- **DELETE**: `TEST.txt` — plain text file no longer needed
- **CREATE**: `TEST-SERVER.js` — Node.js script in repo root
- **MODIFY**: `README.md` — update file references from TEST.txt → TEST-SERVER.js
- **MODIFY**: `test/` — update any test that checks for TEST.txt to check TEST-SERVER.js

## Technology Choices

- Node.js (already in use; `package.json` present)
- `console.log` for stdout — idiomatic Node.js, no dependencies needed
- Mocha test suite (already configured) to verify file existence and content

## Implementation Steps

1. Remove `TEST.txt` from the working tree and git index (`git rm TEST.txt`)
2. Create `TEST-SERVER.js` in the repo root with content:
   ```js
   console.log('hello world');
   ```
3. Update `README.md` to reference `TEST-SERVER.js` instead of `TEST.txt`
4. Update any Mocha tests in `test/` that reference `TEST.txt` to target `TEST-SERVER.js`
5. Run `npm test` to confirm the green suite
6. Commit all changes

## Acceptance Criteria

- `TEST.txt` does not exist in the repository
- `TEST-SERVER.js` exists in the repository root
- Running `node TEST-SERVER.js` prints `hello world`
- `npm test` passes with no failures
- `README.md` and test files reference `TEST-SERVER.js`, not `TEST.txt`
