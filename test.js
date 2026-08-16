const assert = require('node:assert');
const { transform } = require('./index');
assert.strictEqual(String(transform('one two three')), '1');
console.log('test passed');
