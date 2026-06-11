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

// When on, a long multi-section instrumental structure is appended to the
// compiled style prompt (Suno's Instrumental mode has no separate lyrics field).
let longInstrumentalActive = false;

// A long, multi-section instrumental arrangement. Suno keeps generating until it
// has worked through every section, so this scaffold nudges 4~5+ minute tracks
// instead of the 1~2 minute clips you get from a bare "Instrumental" toggle.
const LONG_INSTRUMENTAL_STRUCTURE = [
  '[Intro]',
  '[Build Up]',
  '[Main Theme]',
  '[Breakdown]',
  '[Extended Solo]',
  '[Bridge]',
  '[Climax]',
  '[Outro]',
];

