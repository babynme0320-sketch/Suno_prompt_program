const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');
const { makeStubs } = require('./stubs');

const FILES = ['src/core/state.js', 'src/features/prompt.js'];

test('compiled prompt includes genre, tags, and music-theory hints', () => {
  const driver = `
    activeGenre = 'pop';
    selectedTags.mood.add('uplifting');
    selectKey.value = 'minor key';
    selectTimeSig.value = '6/8 time';
    compilePrompt();
    const withHints = promptOutput.value;
    selectKey.value = ''; selectTimeSig.value = '';
    compilePrompt();
    const withoutHints = promptOutput.value;
    globalThis.__out = { withHints, withoutHints };
  `;
  const sb = loadSources(FILES, makeStubs(), [], driver);
  const { withHints, withoutHints } = sb.__out;
  assert.match(withHints, /pop/);
  assert.match(withHints, /uplifting/);
  assert.match(withHints, /minor key/);
  assert.match(withHints, /6\/8 time/);
  assert.doesNotMatch(withoutHints, /minor key/, 'cleared hint is gone');
});

test('auto-trim keeps the prompt within the 200-char limit', () => {
  const driver = `
    activeGenre = 'pop';
    toggleOptimizer.checked = true;
    // overload instruments to exceed 200 chars
    for (let i = 0; i < 40; i++) selectedTags.instruments.add('very-long-instrument-tag-' + i);
    selectedTags.subgenre.add('synth pop');
    compilePrompt();
    globalThis.__out = { len: promptOutput.value.length, hasGenre: promptOutput.value.includes('pop') };
  `;
  const sb = loadSources(FILES, makeStubs(), [], driver);
  assert.ok(sb.__out.len <= 200, 'trimmed under 200 chars (was ' + sb.__out.len + ')');
  assert.equal(sb.__out.hasGenre, true, 'highest-priority genre survives trim');
});
