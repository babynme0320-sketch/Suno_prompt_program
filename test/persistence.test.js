const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');
const { makeStubs } = require('./stubs');

const FILES = ['src/core/state.js', 'src/core/persistence.js'];

// Drive a save -> wipe -> restore cycle inside the VM scope (so the let-bound
// state can be reassigned), then surface the outcome on globalThis.__out.
const driver = `
enablePersistence();
activeGenre = 'rock';
selectedTags.subgenre.add('hard rock');
selectedTags.instruments.add('electric guitar');
selectedTags.instruments.add('drums');
manuallySelectedCategories.add('subgenre');
toggleRestrained.checked = true;
selectedLyricsCategory = 'love';
selectedLyricsSubcategory = 'betrayal';
selectedLyricsKeywords.add('tears');
currentLyricsLang = 'en';
activeLyricsTab = 'full';
excludeInput.value = 'rap, autotune';
songStructure.push('[Intro]'); songStructure.push('[Chorus]');
selectKey.value = 'minor key'; selectTimeSig.value = '6/8 time';
playlistTracks = [{ id: 1, genre: 'ROCK' }];
playlistTitleInput.value = 'My Mixtape';

saveState();
const savedRaw = localStorage.getItem('sunoPromptWizard.v1');

// wipe
activeGenre = 'jazz';
Object.keys(selectedTags).forEach((k) => selectedTags[k].clear());
manuallySelectedCategories.clear();
toggleRestrained.checked = false;
selectedLyricsKeywords.clear();
currentLyricsLang = 'ko'; activeLyricsTab = 'theme';
excludeInput.value = ''; songStructure.length = 0;
selectKey.value = ''; selectTimeSig.value = '';
playlistTracks = []; playlistTitleInput.value = '';

const ok = restoreState(loadSavedState());

globalThis.__out = {
  savedIsString: typeof savedRaw === 'string',
  ok,
  activeGenre,
  hasSubgenre: selectedTags.subgenre.has('hard rock'),
  instrumentCount: selectedTags.instruments.size,
  manual: manuallySelectedCategories.has('subgenre'),
  restrained: toggleRestrained.checked,
  lyricsCategory: selectedLyricsCategory,
  lyricsSub: selectedLyricsSubcategory,
  hasKeyword: selectedLyricsKeywords.has('tears'),
  lang: currentLyricsLang,
  tab: activeLyricsTab,
  exclude: excludeInput.value,
  structure: songStructure.slice(),
  key: selectKey.value,
  timeSig: selectTimeSig.value,
  playlistLen: playlistTracks.length,
  title: playlistTitleInput.value,
};
`;

test('full state round-trips through localStorage', () => {
  const sb = loadSources(FILES, makeStubs(), [], driver);
  const o = sb.__out;
  assert.equal(o.savedIsString, true, 'snapshot saved as JSON string');
  assert.equal(o.ok, true, 'restoreState returns true');
  assert.equal(o.activeGenre, 'rock');
  assert.equal(o.hasSubgenre, true);
  assert.equal(o.instrumentCount, 2);
  assert.equal(o.manual, true);
  assert.equal(o.restrained, true);
  assert.equal(o.lyricsCategory, 'love');
  assert.equal(o.lyricsSub, 'betrayal');
  assert.equal(o.hasKeyword, true);
  assert.equal(o.lang, 'en');
  assert.equal(o.tab, 'full');
  assert.equal(o.exclude, 'rap, autotune');
  assert.deepEqual(o.structure, ['[Intro]', '[Chorus]']);
  assert.equal(o.key, 'minor key');
  assert.equal(o.timeSig, '6/8 time');
  assert.equal(o.playlistLen, 1);
  assert.equal(o.title, 'My Mixtape');
});

test('clearSavedState removes the snapshot', () => {
  const sb = loadSources(
    FILES,
    makeStubs(),
    [],
    `enablePersistence(); activeGenre='pop'; saveState();
     const before = loadSavedState();
     clearSavedState();
     globalThis.__out = { before: !!before, after: loadSavedState() };`
  );
  assert.equal(sb.__out.before, true);
  assert.equal(sb.__out.after, null);
});
