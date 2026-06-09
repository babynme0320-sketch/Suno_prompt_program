const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');
const { makeStubs } = require('./stubs');

const FILES = ['src/core/state.js', 'src/features/structure.js'];

test('add / move / remove / copy / clear behave correctly', () => {
  const driver = `
    let copied = null;
    handleCopyToClipboard = (t) => { copied = t; };
    addStructureTag('[Intro]'); addStructureTag('[Verse]'); addStructureTag('[Chorus]');
    const afterAdd = songStructure.join(',');
    moveStructureItem(2, -1); // Chorus up
    const afterMove = songStructure.join(',');
    moveStructureItem(0, -1); // no-op at top
    const afterNoop = songStructure.join(',');
    removeStructureItem(1);
    const afterRemove = songStructure.join(',');
    copySongStructure();
    const copiedText = copied;
    clearSongStructure();
    const afterClear = songStructure.length;
    copied = null; copySongStructure(); // empty -> no copy
    globalThis.__out = { afterAdd, afterMove, afterNoop, afterRemove, copiedText, afterClear, copiedWhenEmpty: copied };
  `;
  const sb = loadSources(FILES, makeStubs(), [], driver);
  const o = sb.__out;
  assert.equal(o.afterAdd, '[Intro],[Verse],[Chorus]');
  assert.equal(o.afterMove, '[Intro],[Chorus],[Verse]');
  assert.equal(o.afterNoop, '[Intro],[Chorus],[Verse]');
  assert.equal(o.afterRemove, '[Intro],[Verse]');
  assert.equal(o.copiedText, '[Intro]\n[Verse]');
  assert.equal(o.afterClear, 0);
  assert.equal(o.copiedWhenEmpty, null);
});
