// localStorage persistence: serialize the live app state and restore it on load
// so genre/tag selections, the lyrics wizard, and the playlist survive a refresh.

const STORAGE_KEY = 'sunoPromptWizard.v1';

// Saving is gated until the initial restore finishes, so restoring doesn't
// trigger a cascade of saves while the UI is still being rebuilt.
let persistenceReady = false;

function enablePersistence() {
  persistenceReady = true;
}

/**
 * Serialize the current state to localStorage. Called from the natural "commit"
 * points (compilePrompt / renderPlaylist / lyrics changes). Fails silently when
 * storage is unavailable (private mode, quota, file:// sandbox).
 */
/** Build a plain-object snapshot of the whole app state (used by save + share). */
function buildSnapshot() {
  return {
    v: 1,
    activeGenre,
    selectedTags: Object.fromEntries(
      Object.keys(selectedTags).map((k) => [k, Array.from(selectedTags[k])])
    ),
    manualCats: Array.from(manuallySelectedCategories),
    toggles: {
      optimizer: toggleOptimizer ? toggleOptimizer.checked : true,
      restrained: toggleRestrained ? toggleRestrained.checked : false,
      calmVerse: toggleCalmVerse ? toggleCalmVerse.checked : false,
      humanVocal: toggleHumanVocal ? toggleHumanVocal.checked : true,
    },
    lyrics: {
      category: selectedLyricsCategory,
      subcategory: selectedLyricsSubcategory,
      keywords: Array.from(selectedLyricsKeywords),
      lang: currentLyricsLang,
      tab: activeLyricsTab,
    },
    playlist: playlistTracks,
    playlistTitle: playlistTitleInput ? playlistTitleInput.value : '',
    exclude: excludeInput ? excludeInput.value : '',
    structure: songStructure.slice(),
    longInstrumental: longInstrumentalActive,
    theory: {
      key: selectKey ? selectKey.value : '',
      timeSig: selectTimeSig ? selectTimeSig.value : '',
    },
    genreOrder: Array.from(document.querySelectorAll('.genre-card')).map(card => card.dataset.genre),
  };
}

function saveState() {
  if (!persistenceReady) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(buildSnapshot()));
  } catch (e) {
    /* storage unavailable — ignore */
  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function clearSavedState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    /* ignore */
  }
}

/**
 * Apply a previously saved snapshot to the live state and re-render the UI.
 * Returns true when a usable snapshot was applied.
 */
function restoreState(data) {
  if (!data) return false;

  // --- Restore genre order ---
  if (data.genreOrder && Array.isArray(data.genreOrder)) {
    const genreSelector = document.getElementById('genre-selector');
    if (genreSelector) {
      const cards = Array.from(document.querySelectorAll('.genre-card'));
      data.genreOrder.forEach((genreId) => {
        const card = cards.find(c => c.dataset.genre === genreId);
        if (card) {
          genreSelector.appendChild(card);
        }
      });
    }
  }

  // --- Style side (genre, tags, toggles) ---
  if (data.activeGenre && GENRE_DATABASE[data.activeGenre]) {
    activeGenre = data.activeGenre;
  }
  document.querySelectorAll('.genre-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.genre === activeGenre);
  });

  Object.keys(selectedTags).forEach((k) => {
    selectedTags[k].clear();
    const arr = data.selectedTags && data.selectedTags[k];
    if (Array.isArray(arr)) arr.forEach((v) => selectedTags[k].add(v));
  });

  manuallySelectedCategories.clear();
  (data.manualCats || []).forEach((c) => manuallySelectedCategories.add(c));

  if (data.toggles) {
    if (toggleOptimizer) toggleOptimizer.checked = !!data.toggles.optimizer;
    if (toggleRestrained) toggleRestrained.checked = !!data.toggles.restrained;
    if (toggleCalmVerse) toggleCalmVerse.checked = !!data.toggles.calmVerse;
    if (toggleHumanVocal) toggleHumanVocal.checked = !!data.toggles.humanVocal;
  }

  // Music-theory hints (set before compile so they appear in the prompt).
  if (data.theory) {
    if (selectKey) selectKey.value = data.theory.key || '';
    if (selectTimeSig) selectTimeSig.value = data.theory.timeSig || '';
  }

  // Long instrumental structure flag (set before compile so it appears in prompt).
  longInstrumentalActive = !!data.longInstrumental;
  if (typeof updateLongInstrumentalButton === 'function') updateLongInstrumentalButton();

  renderAllOptionPools();
  compilePrompt();

  // --- Lyrics wizard ---
  if (data.lyrics) {
    if (data.lyrics.category && LYRICS_DATABASE[data.lyrics.category]) {
      selectedLyricsCategory = data.lyrics.category;
      if (lyricsCategory) lyricsCategory.value = selectedLyricsCategory;
    }
    updateLyricsSubcategoryOptions(); // rebuilds dropdown, defaults to first sub
    const subs = LYRICS_DATABASE[selectedLyricsCategory].subcategories;
    if (data.lyrics.subcategory && subs[data.lyrics.subcategory]) {
      selectedLyricsSubcategory = data.lyrics.subcategory;
      if (lyricsSubcategory) lyricsSubcategory.value = selectedLyricsSubcategory;
    }

    const savedKw = Array.isArray(data.lyrics.keywords) ? data.lyrics.keywords : [];
    // Keep the saved picks visible in the pool by forcing them to the front.
    refreshLyricsKeywordsPool(savedKw.map(findKeywordObj));
    selectedLyricsKeywords.clear();
    savedKw.forEach((k) => selectedLyricsKeywords.add(k));
    renderLyricsKeywords();

    if (data.lyrics.lang) currentLyricsLang = data.lyrics.lang;
    if (data.lyrics.tab) activeLyricsTab = data.lyrics.tab;
    generateLyricsTheme();
  }

  // --- Playlist ---
  if (Array.isArray(data.playlist)) {
    playlistTracks = data.playlist;
    renderPlaylist();
  }
  if (data.playlistTitle && playlistTitleInput) {
    playlistTitleInput.value = data.playlistTitle;
  }

  // --- Exclude styles ---
  if (excludeInput) {
    excludeInput.value = data.exclude || '';
    syncExcludeChips();
  }

  // --- Song structure ---
  songStructure.length = 0;
  if (Array.isArray(data.structure)) {
    data.structure.forEach((t) => songStructure.push(t));
  }
  renderSongStructure();

  return true;
}

// --- Shareable URL: encode the whole snapshot into the location hash ---

// UTF-8 safe base64 (the state contains Korean text).
function _b64encode(str) {
  return btoa(unescape(encodeURIComponent(str)));
}
function _b64decode(b64) {
  return decodeURIComponent(escape(atob(b64)));
}

/** Build a shareable URL whose hash carries the full app state. */
function buildShareUrl() {
  const encoded = _b64encode(JSON.stringify(buildSnapshot()));
  return location.origin + location.pathname + '#s=' + encoded;
}

/** If the URL hash carries a state payload, decode and return it (else null). */
function readStateFromUrl() {
  try {
    const m = (location.hash || '').match(/[#&]s=([^&]+)/);
    if (!m) return null;
    return JSON.parse(_b64decode(decodeURIComponent(m[1])));
  } catch (e) {
    return null;
  }
}

/** Strip the state payload from the address bar without reloading. */
function clearUrlState() {
  try {
    history.replaceState(null, '', location.origin + location.pathname);
  } catch (e) {
    /* ignore */
  }
}
