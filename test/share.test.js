const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');
const { makeStubs } = require('./stubs');

const FILES = ['src/core/state.js', 'src/core/persistence.js'];

test('share URL encodes state and survives a base64 round-trip (incl. Korean)', () => {
  const driver = `
    enablePersistence();
    activeGenre = 'pop';
    selectedTags.mood.add('uplifting');
    excludeInput.value = 'rap, autotune';
    selectedLyricsKeywords.add('네온');
    songStructure.push('[Intro]'); songStructure.push('[Chorus]');

    const url = buildShareUrl();
    location.hash = url.substring(url.indexOf('#'));
    const decoded = readStateFromUrl();

    globalThis.__out = {
      urlOk: url.startsWith('https://example.com/app/#s='),
      genre: decoded && decoded.activeGenre,
      exclude: decoded && decoded.exclude,
      moodHas: decoded && decoded.selectedTags.mood.includes('uplifting'),
      korean: decoded && decoded.lyrics.keywords.includes('네온'),
      structure: decoded && decoded.structure,
    };
  `;
  const sb = loadSources(FILES, makeStubs(), [], driver);
  const o = sb.__out;
  assert.equal(o.urlOk, true);
  assert.equal(o.genre, 'pop');
  assert.equal(o.exclude, 'rap, autotune');
  assert.equal(o.moodHas, true);
  assert.equal(o.korean, true, 'Korean text survives UTF-8 base64');
  assert.deepEqual(o.structure, ['[Intro]', '[Chorus]']);
});

test('readStateFromUrl returns null without a payload', () => {
  const sb = loadSources(
    FILES,
    makeStubs(),
    [],
    `location.hash=''; globalThis.__out = { v: readStateFromUrl() };`
  );
  assert.equal(sb.__out.v, null);
});
