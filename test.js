// Node 10 and 12 run the same synchronous assertions without node:test.
const test = Number(process.versions.node.split('.')[0]) >= 18 ?
    require('node:test') :
    (name, run) => {
        run();
        console.log('ok', name);
    };
const assert = require('assert');
const sel = require('./');

test('selector should return an object', () => {
    const selector = sel('body', [ 0, 0, 0, 1 ]);

    assert(selector);
    assert.equal(selector.text, 'body');
    assert.deepEqual(selector.spec, [ 0, 0, 0, 1 ]);
});

test('selector.parsed should get parsed selector', () => {
    const selector = sel('body');

    assert(selector.parsed());
    assert.equal(selector.parsed()['0'].tag, 'body');
    assert.equal(selector.parsed().length, 1);
});

test('selector.specificity should get specificity', () => {
    const selector = sel('body');

    assert.deepEqual(selector.specificity(), [ 0, 0, 0, 1 ]);
});
