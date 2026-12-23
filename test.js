// Checks the refresh interval
const assert = require("assert");
const ms = require("ms");
assert.strictEqual(ms("6h"), 21600000);
console.log("ok");
