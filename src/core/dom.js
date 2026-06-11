// Cached DOM element references.
// Extracted from the original monolithic app.js (behaviour unchanged).

// --- 4. DOM Elements ---
const genreSelector = document.getElementById('genre-selector');
const poolSubgenre = document.getElementById('pool-subgenre');
const poolVocals = document.getElementById('pool-vocals');
const poolVocaltexture = document.getElementById('pool-vocaltexture');
const poolTempo = document.getElementById('pool-tempo');
const poolRhythmbeats = document.getElementById('pool-rhythmbeats');
const poolInstruments = document.getElementById('pool-instruments');
const poolMood = document.getElementById('pool-mood');
const poolProductionera = document.getElementById('pool-productionera');

const promptOutput = document.getElementById('prompt-output');
const charCounter = document.getElementById('char-counter');
// Note: the output-warning box is looked up on demand inside compilePrompt()
// rather than cached here, so it stays resolvable in the headless tests.
const toggleOptimizer = document.getElementById('toggle-optimizer');
const toggleRestrained = document.getElementById('toggle-restrained');
const toggleCalmVerse = document.getElementById('toggle-calm-verse');
const toggleHumanVocal = document.getElementById('toggle-human-vocal');
const selectKey = document.getElementById('select-key');
const selectTimeSig = document.getElementById('select-timesig');

const excludeInput = document.getElementById('exclude-input');
const excludeChips = document.getElementById('exclude-chips');
const btnCopyExclude = document.getElementById('btn-copy-exclude');

const themeToggle = document.getElementById('theme-toggle');

const btnCopy = document.getElementById('btn-copy');
const btnPreview = document.getElementById('btn-preview');
const btnRandom = document.getElementById('btn-random');
const btnRandomGenre = document.getElementById('btn-random-genre');
const btnRandomUnselected = document.getElementById('btn-random-unselected');
const btnReset = document.getElementById('btn-reset');
const btnShare = document.getElementById('btn-share');

// Lyrics DOM
const lyricsCategory = document.getElementById('lyrics-category');
const lyricsSubcategory = document.getElementById('lyrics-subcategory');
const poolLyricsKeywords = document.getElementById('pool-lyrics-keywords');
const lyricsThemeText = document.getElementById('lyrics-theme-text');
const btnCopyLyrics = document.getElementById('btn-copy-lyrics');
const btnGenerateLyrics = document.getElementById('btn-generate-lyrics');
const btnRandomLyricsMood = document.getElementById('btn-random-lyrics-mood');
const btnRandomLyricsCat = document.getElementById('btn-random-lyrics-cat');
const btnRandomLyrics = document.getElementById('btn-random-lyrics');

// Lyrics Tabs DOM
const tabBtnTheme = document.getElementById('tab-btn-theme');
const tabBtnFull = document.getElementById('tab-btn-full');
const lyricsThemeContainer = document.getElementById('lyrics-theme-container');
const lyricsFullContainer = document.getElementById('lyrics-full-container');
const lyricsFullText = document.getElementById('lyrics-full-text');
const lyricsLangSelector = document.getElementById('lyrics-lang-selector');
const btnLangKo = document.getElementById('btn-lang-ko');
const btnLangEn = document.getElementById('btn-lang-en');

// Song Structure Builder DOM
const structurePalette = document.getElementById('structure-palette');
const structureList = document.getElementById('structure-list');
const btnCopyStructure = document.getElementById('btn-copy-structure');
const btnClearStructure = document.getElementById('btn-clear-structure');
const btnLongInstrumental = document.getElementById('btn-long-instrumental');

// Playlist DOM
const playlistDrawer = document.getElementById('playlist-drawer');
const drawerToggle = document.getElementById('drawer-toggle');
const btnCloseDrawer = document.getElementById('btn-close-drawer');
const playlistTracksContainer = document.getElementById('playlist-tracks');
const playlistBadge = document.getElementById('playlist-badge');
const playlistTitleInput = document.getElementById('playlist-title');
const btnCopyAllTracks = document.getElementById('btn-copy-all-tracks');
const btnExportPlaylist = document.getElementById('btn-export-playlist');
const btnClearPlaylist = document.getElementById('btn-clear-playlist');
const btnAddToPlaylistStyle = document.getElementById('btn-add-to-playlist-style');
const btnAddToPlaylistLyrics = document.getElementById('btn-add-to-playlist-lyrics');

const visualizerContainer = document.getElementById('visualizer-container');

// Project manager DOM
const projectName = document.getElementById('project-name');
const projectList = document.getElementById('project-list');
const btnSaveProject = document.getElementById('btn-save-project');
const btnLoadProject = document.getElementById('btn-load-project');
const btnDeleteProject = document.getElementById('btn-delete-project');
const btnExportConfig = document.getElementById('btn-export-config');
const importFileInput = document.getElementById('import-file');
const historyList = document.getElementById('history-list');

