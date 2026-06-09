// Shared mutable application state (genre selection, lyrics, playlist).
// Extracted from the original monolithic app.js (behaviour unchanged).

// --- 3. State Management ---
let activeGenre = 'jazz';
const selectedTags = {
  subgenre: new Set(),
  vocals: new Set(),
  vocaltexture: new Set(),
  tempo: new Set(),
  rhythmbeats: new Set(),
  instruments: new Set(),
  mood: new Set(),
  productionera: new Set(),
};

// Lyrics Wizard State
let selectedLyricsCategory = 'love';
let selectedLyricsSubcategory = 'regret';
const selectedLyricsKeywords = new Set(); // holds English keyword tags
let generatedFullLyricsKo = '';
let generatedFullLyricsEn = '';
let currentLyricsLang = 'ko'; // 'ko' or 'en'
let activeLyricsTab = 'theme'; // 'theme' or 'full'
const manuallySelectedCategories = new Set();

// Playlist State
let playlistTracks = [];

// Song Structure Builder State (ordered list of Suno meta tags, e.g. "[Intro]")
const songStructure = [];

