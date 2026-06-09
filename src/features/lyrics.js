// Lyrics wizard feature: keyword pools, theme/lyrics generation, randomizers.
// Extracted from the original monolithic app.js (behaviour unchanged).

let currentLyricsKeywordsPool = [];

/**
 * Unbiased Fisher-Yates shuffle (returns a new array). The previously used
 * `sort(() => 0.5 - Math.random())` trick is biased and tends to keep elements
 * near their original spots, which made keyword rerolls feel repetitive.
 */
function refreshLyricsKeywordsPool(forceKeywords = []) {
  const poolSize = 30;
  const seen = new Set();
  const newPool = [];

  const pushUnique = (item) => {
    if (!item || !item.eng || seen.has(item.eng)) return;
    if (newPool.length >= poolSize) return;
    seen.add(item.eng);
    newPool.push(item);
  };

  // 1. Forced keywords first (e.g. currently selected ones, to keep them visible)
  forceKeywords.forEach(pushUnique);

  // 2. The current subcategory's themed keywords — always shown so the specific
  //    mood's signature options are available.
  shuffleArray(getCurrentSubcategoryKeywords()).forEach(pushUnique);

  // 3. Sibling subcategories of the same category — on-theme but adds variety so
  //    the visible options aren't always the same 8 words.
  shuffleArray(getCategoryRelevantKeywords()).forEach(pushUnique);

  // 4. Fill any remaining slots with the global keyword pool for extra variety.
  shuffleArray(LYRICS_GLOBAL_KEYWORDS).forEach(pushUnique);

  // Relevant (forced + subcategory) keywords stay near the front on purpose so
  // the user sees mood-appropriate options first.
  currentLyricsKeywordsPool = newPool;
}

/**
 * Maps a genre to its corresponding lyrics style key.
 * Every style (poetic/groovy/catchy/powerful/smoky/traditional) supports all
 * six themes, so each genre is matched to the lyrical tone that best fits it
 * instead of defaulting everything to "poetic".
 */
const GENRE_LYRIC_STYLE = {
  jazz: 'smoky', // 스모키하고 즉흥적인 재즈 감성
  trot: 'traditional', // 한(恨)과 정서가 짙은 전통 가요풍
  ballad: 'poetic', // 서정적이고 시적인 발라드
  acoustic: 'poetic', // 싱어송라이터·포크의 담백한 시적 가사
  pop: 'catchy', // 후크 중심의 캐치한 팝
  electronic: 'catchy', // 반복 훅이 강한 EDM
  rock: 'powerful', // 폭발적이고 강렬한 록/메탈
  rnb: 'groovy', // 그루비한 R&B/소울
  hiphop: 'groovy', // 라임과 그루브 중심의 힙합
  kpop: 'catchy', // 후크 중심의 캐치한 K-pop
  classical: 'poetic', // 서정적이고 시적인 클래식/오케스트랄
  ambient: 'poetic', // 잔잔하고 시적인 앰비언트/로파이
};

function getGenreLyricStyle(genre) {
  const g = (genre || '').toLowerCase();
  return GENRE_LYRIC_STYLE[g] || 'poetic';
}

/**
 * Compiles dynamic lyric lines into a standard song structure
 */
function compileFullLyrics(genre, category, subcategory, kw1, kw2, adj, amb, lang = 'ko') {
  const style = getGenreLyricStyle(genre);
  const styleData =
    lang === 'en' ? LYRICS_STYLE_TEMPLATES_EN[style] : LYRICS_STYLE_TEMPLATES[style];
  if (!styleData) return '가사 스타일 데이터를 찾을 수 없습니다.';

  const categoryData = styleData[category];
  if (!categoryData) return '선택한 대분류에 대응하는 가사 템플릿이 없습니다.';

  function formatLine(line) {
    if (!line) return '';
    return line
      .replace(/\[KEYWORD\]/g, kw1)
      .replace(/\[KEYWORD_2\]/g, kw2)
      .replace(/\[ADJECTIVE\]/g, adj)
      .replace(/\[AMBIENT\]/g, amb);
  }

  let fullLyrics = '';
  fullLyrics += `[Verse 1]\n${formatLine(categoryData.verse1)}\n\n`;
  fullLyrics += `[Chorus]\n${formatLine(categoryData.chorus)}\n\n`;
  fullLyrics += `[Verse 2]\n${formatLine(categoryData.verse2)}\n\n`;
  fullLyrics += `[Bridge]\n${formatLine(categoryData.bridge)}\n\n`;
  fullLyrics += `[Chorus]\n${formatLine(categoryData.chorus)}\n\n`;
  fullLyrics += `[Outro]\n${formatLine(categoryData.outro)}`;

  return fullLyrics;
}

// Vocabulary helpers for template replacement (global fallback)
/**
 * Returns the adjective/ambient pool for a given category, falling back to the
 * global pools when a category has no dedicated vocabulary.
 */
function getCategoryVocab(category) {
  const vocab = CATEGORY_VOCAB[category];
  if (vocab && vocab.adjectives.length && vocab.ambients.length) return vocab;
  return { adjectives: ADJECTIVES, ambients: AMBIENTS };
}

/**
 * Returns the themed keyword list of the currently selected subcategory.
 */
function getCurrentSubcategoryKeywords() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  if (!catData) return [];
  const subData = catData.subcategories[selectedLyricsSubcategory];
  if (!subData || !Array.isArray(subData.keywords)) return [];
  return subData.keywords;
}

/**
 * Gathers every keyword across ALL subcategories of the currently selected
 * category (deduped), with the current subcategory's keywords listed first.
 * This gives a much larger yet still on-theme pool to draw rerolls from, so
 * picks stop recycling the same 8 words.
 */
function getCategoryRelevantKeywords() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  if (!catData) return [];
  const seen = new Set();
  const list = [];
  const ordered = [
    selectedLyricsSubcategory,
    ...Object.keys(catData.subcategories).filter((k) => k !== selectedLyricsSubcategory),
  ];
  ordered.forEach((subKey) => {
    const sub = catData.subcategories[subKey];
    const kws = sub && Array.isArray(sub.keywords) ? sub.keywords : [];
    kws.forEach((kw) => {
      if (kw && kw.eng && !seen.has(kw.eng)) {
        seen.add(kw.eng);
        list.push(kw);
      }
    });
  });
  return list;
}

/**
 * Looks up a keyword object (Korean name + eng) by its English tag, searching
 * the current category's keywords first, then the global keyword pool.
 */
function findKeywordObj(eng) {
  const catKw = getCategoryRelevantKeywords().find((k) => k.eng === eng);
  if (catKw) return catKw;
  return LYRICS_GLOBAL_KEYWORDS.find((k) => k.eng === eng) || { name: eng, eng: eng };
}

// Remembers the previous reroll so we never reproduce the exact same set twice
// in a row, guaranteeing visible change on every refresh.
let lastLyricsKeywordSelection = [];

/**
 * Clears the current selection and picks `count` random keywords. Draws from the
 * whole category's keyword set (all subcategories) so rerolls stay on-theme yet
 * vary widely, uses an unbiased shuffle, and avoids repeating the previous set.
 * Returns the chosen keyword objects.
 */
function selectRandomSubcategoryKeywords(count) {
  let pool = getCategoryRelevantKeywords();
  if (pool.length < count) pool = [...pool, ...LYRICS_GLOBAL_KEYWORDS];

  const lastSig = [...lastLyricsKeywordSelection].sort().join('|');
  let chosenObjs = [];
  for (let attempt = 0; attempt < 8; attempt++) {
    const shuffled = shuffleArray(pool);
    chosenObjs = shuffled.slice(0, Math.min(count, shuffled.length));
    const sig = chosenObjs
      .map((k) => k.eng)
      .sort()
      .join('|');
    // Accept once it differs from the last reroll (or if the pool is too small
    // to differ, just accept after the first try).
    if (sig !== lastSig || pool.length <= count) break;
  }

  selectedLyricsKeywords.clear();
  chosenObjs.forEach((k) => selectedLyricsKeywords.add(k.eng));
  lastLyricsKeywordSelection = chosenObjs.map((k) => k.eng);
  return chosenObjs;
}

// --- 7. Lyrics Wizard Operations ---

/**
 * Initialize Lyrics selectors and draw keywords
 */
function initLyricsWizard() {
  // Bind 대분류 변경 시
  lyricsCategory.addEventListener('change', (e) => {
    selectedLyricsCategory = e.target.value;
    selectedLyricsKeywords.clear();
    updateLyricsSubcategoryOptions();
    refreshLyricsKeywordsPool();
    renderLyricsKeywords();
    saveState();
  });

  // Bind 중분류 변경 시
  lyricsSubcategory.addEventListener('change', (e) => {
    selectedLyricsSubcategory = e.target.value;
    selectedLyricsKeywords.clear();
    refreshLyricsKeywordsPool();
    renderLyricsKeywords();
    saveState();
  });

  // Initialize selectors
  selectedLyricsKeywords.clear();
  updateLyricsSubcategoryOptions();
  refreshLyricsKeywordsPool();
  renderLyricsKeywords();
}

/**
 * Redraw Sub-category dropdown list based on category selection
 */
function updateLyricsSubcategoryOptions() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  lyricsSubcategory.innerHTML = '';

  Object.keys(catData.subcategories).forEach((subKey) => {
    const option = document.createElement('option');
    option.value = subKey;
    option.innerText = catData.subcategories[subKey].name;
    lyricsSubcategory.appendChild(option);
  });

  // Default to first subcategory
  selectedLyricsSubcategory = Object.keys(catData.subcategories)[0];
  lyricsSubcategory.value = selectedLyricsSubcategory;
}

/**
 * Draw keyword pool (소분류)
 */
function renderLyricsKeywords() {
  poolLyricsKeywords.innerHTML = '';

  currentLyricsKeywordsPool.forEach((keywordObj) => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.dataset.eng = keywordObj.eng;
    btn.innerText = keywordObj.name;

    btn.addEventListener('click', () => {
      if (selectedLyricsKeywords.has(keywordObj.eng)) {
        selectedLyricsKeywords.delete(keywordObj.eng);
        btn.classList.remove('selected');
      } else {
        // Enforce maximum 4 keywords to avoid cluttering templates
        if (selectedLyricsKeywords.size >= 4) {
          showToast('⚠️ 세부 소재 키워드는 최대 4개까지만 선택 가능합니다.');
          return;
        }
        selectedLyricsKeywords.add(keywordObj.eng);
        btn.classList.add('selected');
      }
      saveState();
    });

    if (selectedLyricsKeywords.has(keywordObj.eng)) {
      btn.classList.add('selected');
    }

    poolLyricsKeywords.appendChild(btn);
  });
}

/**
 * Dynamically compiles a rich lyrics prompt string from templates
 */
// Appended descriptive clauses. They make every generated theme more detailed
// (Suno responds well to rich, cinematic descriptions) and consume the leftover
// selected keywords so all 4 picks appear in the prompt, not just 2.
// Remember the last template so consecutive generations don't repeat it.
let lastLyricsTemplateIndex = -1;

function generateLyricsTheme() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  const subCatData = catData.subcategories[selectedLyricsSubcategory];

  if (!subCatData) return;

  // --- Pick a template, avoiding an immediate repeat for more variety ---
  const templates = subCatData.templates;
  let idx = Math.floor(Math.random() * templates.length);
  if (templates.length > 1 && idx === lastLyricsTemplateIndex) {
    idx = (idx + 1 + Math.floor(Math.random() * (templates.length - 1))) % templates.length;
  }
  lastLyricsTemplateIndex = idx;
  const chosenTemplate = templates[idx];

  // --- Assemble up to 4 DISTINCT keywords: the user's selections first, then
  //     topped up from the category pool so the detail clause always has material ---
  const relevantPool = getCategoryRelevantKeywords();
  const fillPool =
    relevantPool.length >= 4 ? relevantPool : [...relevantPool, ...LYRICS_GLOBAL_KEYWORDS];
  const used = new Set();
  const kws = [];
  shuffleArray(Array.from(selectedLyricsKeywords)).forEach((eng) => {
    if (eng && !used.has(eng)) {
      used.add(eng);
      kws.push(eng);
    }
  });
  for (const k of shuffleArray(fillPool)) {
    if (kws.length >= 4) break;
    if (!used.has(k.eng)) {
      used.add(k.eng);
      kws.push(k.eng);
    }
  }
  while (kws.length < 4) kws.push(kws[0] || 'dream');
  const [kw1, kw2, kw3, kw4] = kws;

  // --- Two adjectives + two ambients from the category pool for richer, varied
  //     but still mood-consistent descriptive language ---
  const vocab = getCategoryVocab(selectedLyricsCategory);
  const adjs = shuffleArray(vocab.adjectives);
  const ambs = shuffleArray(vocab.ambients);
  const adj = adjs[0];
  const adj2 = adjs[1] || adjs[0];
  const amb = ambs[0];
  const amb2 = ambs[1] || ambs[0];

  // --- Base line from the template (fills [KEYWORD] and [KEYWORD_2] if present) ---
  const base = chosenTemplate
    .replace(/\[KEYWORD\]/g, kw1)
    .replace(/\[KEYWORD_2\]/g, kw2)
    .replace(/\[ADJECTIVE\]/g, adj)
    .replace(/\[AMBIENT\]/g, amb);

  // --- Detail fragment always places kw3 + kw4 ---
  const fragment = DETAIL_FRAGMENTS[Math.floor(Math.random() * DETAIL_FRAGMENTS.length)]
    .replace(/\[K3\]/g, kw3)
    .replace(/\[K4\]/g, kw4)
    .replace(/\[ADJ2\]/g, adj2)
    .replace(/\[AMB2\]/g, amb2);

  // --- Guarantee all user-selected keywords appear in the final output.
  //     Many templates lack [KEYWORD_2], so one or more selected keywords can
  //     get silently dropped. We detect missing ones and append short, natural
  //     detail sentences so every selection is visible in the prompt. ---
  const MISSING_KW_FILLS = [
    (k) => `A ${k} lingers quietly in the scene, the final ${adj2} detail.`,
    (k) => `The ${k} remains unspoken but present throughout the ${adj2} atmosphere.`,
    (k) => `Every frame carries the faint trace of a ${k} beneath the ${amb2}.`,
    (k) => `Small and telling, a ${k} completes the ${adj2} picture.`,
    (k) => `The shadow of a ${k} falls over every ${adj2} moment.`,
    (k) => `A distant ${k} colors the scene with ${adj2} undertones.`,
    (k) => `The ${k} surfaces quietly, soaked in the ${adj2} mood.`,
  ];

  let combined = base + ' ' + fragment;

  // Only check the keywords the user actually selected (not the auto-fill ones).
  const userSelectedKws = kws.slice(0, selectedLyricsKeywords.size);
  userSelectedKws.forEach((eng, i) => {
    if (eng && !combined.includes(eng)) {
      const filler = MISSING_KW_FILLS[i % MISSING_KW_FILLS.length](eng);
      combined += ' ' + filler;
    }
  });

  lyricsThemeText.innerText = combined;

  // Compile full lyrics locally (uses the two primary keywords + mood words)
  generatedFullLyricsKo = compileFullLyrics(
    activeGenre,
    selectedLyricsCategory,
    selectedLyricsSubcategory,
    kw1,
    kw2,
    adj,
    amb,
    'ko'
  );
  generatedFullLyricsEn = compileFullLyrics(
    activeGenre,
    selectedLyricsCategory,
    selectedLyricsSubcategory,
    kw1,
    kw2,
    adj,
    amb,
    'en'
  );
  updateLyricsFullTextDisplay();
  saveState();
}

function updateLyricsFullTextDisplay() {
  if (lyricsFullText) {
    const text = currentLyricsLang === 'en' ? generatedFullLyricsEn : generatedFullLyricsKo;
    if (text && text.trim() !== '') {
      lyricsFullText.innerText = text;
      lyricsFullText.classList.remove('placeholder');
    } else {
      lyricsFullText.innerText = '가사 주제를 생성하면 여기에 실제 가사 전문이 렌더링됩니다.';
      lyricsFullText.classList.add('placeholder');
    }
  }
}

/**
 * Randomize tags only inside the current selected Mood (Category & Subcategory locked)
 */
function randomizeLyricsWithinMood() {
  // Category & subcategory stay locked → pick relevant keywords from this mood.
  const count = Math.floor(Math.random() * 4) + 1;
  const chosenObjs = selectRandomSubcategoryKeywords(count);

  refreshLyricsKeywordsPool(chosenObjs);
  renderLyricsKeywords();
  generateLyricsTheme();
  showToast('🎲 현재 주제 및 무드가 고정된 상태에서 소재가 랜덤 조합되었습니다!');
}

/**
 * Randomize Mood & Keywords inside the current selected Category (Category locked)
 */
function randomizeLyricsWithinCategory() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];

  // Pick random subcategory (mood) within the locked category
  const subKeys = Object.keys(catData.subcategories);
  selectedLyricsSubcategory = subKeys[Math.floor(Math.random() * subKeys.length)];
  lyricsSubcategory.value = selectedLyricsSubcategory;

  // Pick relevant keywords from the newly chosen subcategory
  const count = Math.floor(Math.random() * 4) + 1;
  const chosenObjs = selectRandomSubcategoryKeywords(count);

  refreshLyricsKeywordsPool(chosenObjs);
  renderLyricsKeywords();
  generateLyricsTheme();
  showToast(`🎲 ${catData.name} 대분류 안에서 무드와 소재가 랜덤 조합되었습니다!`);
}

/**
 * Totally randomize Category, Mood, and Keywords
 */
function randomizeLyricsAll() {
  const categories = Object.keys(LYRICS_DATABASE);
  selectedLyricsCategory = categories[Math.floor(Math.random() * categories.length)];
  lyricsCategory.value = selectedLyricsCategory;

  updateLyricsSubcategoryOptions();

  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  const subKeys = Object.keys(catData.subcategories);
  selectedLyricsSubcategory = subKeys[Math.floor(Math.random() * subKeys.length)];
  lyricsSubcategory.value = selectedLyricsSubcategory;

  // Pick relevant keywords from the newly chosen subcategory
  const kwCount = Math.floor(Math.random() * 4) + 1;
  const chosenObjs = selectRandomSubcategoryKeywords(kwCount);

  refreshLyricsKeywordsPool(chosenObjs);
  renderLyricsKeywords();
  generateLyricsTheme();
  showToast('🎲 가사 위자드의 모든 요소가 완전 무작위 랜덤 조합되었습니다!');
}

