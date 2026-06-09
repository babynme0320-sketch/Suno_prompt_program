// Factory for a fresh set of browser/DOM stubs used by the headless tests.
// Each call returns an independent sandbox seed (no shared mutable state).

function selectStub(value = '') {
  return { value };
}
function checkboxStub(checked = false) {
  return { checked };
}

function elementStub() {
  return {
    innerHTML: '',
    value: '',
    textContent: '',
    className: '',
    style: {},
    classList: { add() {}, remove() {}, toggle() {} },
    appendChild() {},
    querySelector() {
      return { addEventListener() {} };
    },
    querySelectorAll() {
      return [];
    },
  };
}

function makeStubs(overrides = {}) {
  const _store = {};
  const warnEl = elementStub();
  const base = {
    _store,
    localStorage: {
      getItem: (k) => (k in _store ? _store[k] : null),
      setItem: (k, v) => {
        _store[k] = String(v);
      },
      removeItem: (k) => {
        delete _store[k];
      },
    },
    location: { origin: 'https://example.com', pathname: '/app/', hash: '' },
    history: { replaceState() {} },
    btoa: (s) => Buffer.from(s, 'binary').toString('base64'),
    atob: (s) => Buffer.from(s, 'base64').toString('binary'),
    document: {
      querySelectorAll: () => [],
      getElementById: (id) => (id === 'output-warning' ? warnEl : null),
      createElement: () => elementStub(),
    },

    // App DOM element refs
    toggleOptimizer: checkboxStub(true),
    toggleRestrained: checkboxStub(false),
    toggleCalmVerse: checkboxStub(false),
    toggleHumanVocal: checkboxStub(true),
    selectKey: selectStub(''),
    selectTimeSig: selectStub(''),
    excludeInput: selectStub(''),
    excludeChips: null,
    btnCopyExclude: null,
    lyricsCategory: selectStub(''),
    lyricsSubcategory: selectStub(''),
    playlistTitleInput: selectStub(''),
    structureList: elementStub(),
    promptOutput: selectStub(''),
    charCounter: elementStub(),

    // Minimal data
    GENRE_DATABASE: { jazz: { engTag: 'jazz' }, pop: { engTag: 'pop' }, rock: { engTag: 'rock' } },
    LYRICS_DATABASE: { love: { subcategories: { regret: {}, betrayal: {} } } },

    // Render / helper no-ops (real impls override these when their file loads)
    renderAllOptionPools() {},
    compilePrompt() {},
    updateLyricsSubcategoryOptions() {},
    refreshLyricsKeywordsPool() {},
    findKeywordObj(e) {
      return { name: e, eng: e };
    },
    renderLyricsKeywords() {},
    generateLyricsTheme() {},
    renderPlaylist() {},
    syncExcludeChips() {},
    renderSongStructure() {},
    clearArtistPresetHighlight() {},
    showToast() {},
    handleCopyToClipboard() {},
    saveState() {},
    enablePersistence() {},
  };
  return Object.assign(base, overrides);
}

module.exports = { makeStubs, elementStub, selectStub, checkboxStub };
