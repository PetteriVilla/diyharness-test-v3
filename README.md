# Hello World Node.js App

A minimal Node.js application that demonstrates a greeting module with unit tests.

## What it does

- Exports a `hello()` function that returns `"Hello, World!"`
- Exports a `helloName(name)` function that returns `"Hello, <name>!"`
- Prints `Hello, World!` when run directly

## Install

```bash
npm install
```

## Run

```bash
node index.js
# Hello, World!
```

## Test

```bash
npm test
```

Runs all tests under `test/` with [Mocha](https://mochajs.org/). Coverage report:

```bash
npm run test:coverage
```

## API

### `hello()`

Returns `"Hello, World!"`.

```js
const { hello } = require('./index');
hello(); // "Hello, World!"
```

### `helloName(name)`

Returns `"Hello, <name>!"`. Throws if `name` is not provided.

```js
const { helloName } = require('./index');
helloName('Alice'); // "Hello, Alice!"
helloName();        // throws Error: name is required
```

## Project structure

```
.
├── index.js          # Main module
├── TEST.txt          # Static text file containing "hello world"
├── package.json
└── test/
    └── index.test.js # Mocha unit tests
```

## TEST.txt

A plain text file in the repository root containing exactly:

```
hello world
```
