# style-selector [![CI](https://github.com/jonkemp/style-selector/actions/workflows/main.yml/badge.svg?branch=master)](https://github.com/jonkemp/style-selector/actions/workflows/main.yml)

[![NPM](https://nodei.co/npm/style-selector.png?downloads=true)](https://nodei.co/npm/style-selector/)

> CSS selector constructor

Uses [Slick](https://github.com/subtleGradient/slick) to parse and tokenize the CSS selectors.

## Install

Install with [npm](https://npmjs.org/package/style-selector)

```
npm install --save style-selector
```

## Usage v2

```js
var selector = require('style-selector'),
    bodySelector = selector('body', [ 0, 0, 0, 1 ]);

console.log(bodySelector);                  // { text: 'body', spec: [ 0, 0, 0, 1 ] }
console.log(bodySelector.parsed());         // { '0': { combinator: ' ', tag: 'body' }, length: 1 }
console.log(bodySelector.specificity());    // [ 0, 0, 0, 1 ]
```

## Usage v1

```js
var Selector = require('style-selector'),
    bodySelector = new Selector('body', [ 0, 0, 0, 1 ]);

console.log(bodySelector);                  // { text: 'body', spec: [ 0, 0, 0, 1 ] }
console.log(bodySelector.parsed());         // { '0': { combinator: ' ', tag: 'body' }, length: 1 }
console.log(bodySelector.specificity());    // [ 0, 0, 0, 1 ]
```

## v2 API

### selector(text, spec)

CSS selector constructor

#### text

Type: `String`  
Default: `none`

Selector text

#### spec

Type: `Array`  
Default: `none`

Optional, precalculated specificity

### selector.parsed()

Get parsed selector

### selector.specificity()

Lazy specificity getter

## v1 API

### Selector(text, spec)

CSS selector constructor

#### text

Type: `String`  
Default: `none`

Selector text

#### spec

Type: `Array`  
Default: `none`

Optional, precalculated specificity

### Selector.prototype.parsed()

Get parsed selector

### Selector.prototype.specificity()

Lazy specificity getter

## Credit

The code for this module was originally taken from the [Juice](https://github.com/Automattic/juice) library.

## License

MIT

## Development

Use Node 24 and run `npm ci`, `npm run lint` and `npm test`.
For watch mode, run `node --watch test.js`. CI also runs the synchronous
assertions on Node 10 and 12 for compatibility.

The npm overrides for `test-exclude` keep c8 on patched versions of `glob`
and `minimatch`. Recheck both overrides when updating c8.

## Coverage

Use Node 24 with full Git history. Run `npm run coverage:gate` for a fresh
suite and both checks, `npm run coverage` for reports alone, or
`npm run test:coverage-gate` for policy fixtures.

The inventory covers `index.js`.
The c8 line floor is 112/134, measured using the tests from `78c3f94`.
The old nyc count was 28/40. The providers count lines differently.
At least 80% of changed code lines must have hits. Blanks, comments and
lines containing only grouping delimiters, commas or semicolons are excluded
from this comparison. Zero eligible lines is N/A. Branches, statements
and functions are informational.

The Linux Node 24 job reports missed lines in the Actions summary and keeps
`gate.json`, `coverage-final.json` and `lcov.info` for seven days.
PRs compare with the merge base and pushes with the previous tip.
Clean local and manual runs use the first parent. A root commit counts all
production lines. Local edits compare with HEAD.
