// Style-prompt feature: tag rendering, prompt compilation, randomizers, presets.
// Extracted from the original monolithic app.js (behaviour unchanged).

// --- 6. Tag Renderer & UI Builders ---

function renderAllOptionPools() {
  const data = GENRE_DATABASE[activeGenre];

  renderPool(poolSubgenre, 'subgenre', data.subgenres, true);
  renderPool(poolVocals, 'vocals', data.vocals, true);
  renderPool(poolVocaltexture, 'vocaltexture', data.vocalTextures, false);
  renderPool(poolTempo, 'tempo', data.tempos, true);
  renderPool(poolRhythmbeats, 'rhythmbeats', data.rhythmBeats, true);
  renderPool(poolInstruments, 'instruments', data.instruments, false);
  renderPool(poolMood, 'mood', data.moods, false);
  renderPool(poolProductionera, 'productionera', data.productionEra, false);
}

function renderPool(container, category, tagArray, isSingleSelect) {
  container.innerHTML = '';

  tagArray.forEach((tagObj) => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.dataset.eng = tagObj.eng;
    btn.dataset.category = category;
    btn.title = tagObj.desc || '';

    btn.innerHTML = `${tagObj.name} <span class="eng-tag">(${tagObj.eng})</span>`;

    btn.addEventListener('click', () => {
      toggleTag(category, tagObj.eng, btn, isSingleSelect);
    });

    if (selectedTags[category].has(tagObj.eng)) {
      btn.classList.add('selected');
    }

    container.appendChild(btn);
  });
}

function toggleTag(category, engTag, buttonEl, isSingleSelect) {
  const set = selectedTags[category];

  if (set.has(engTag)) {
    set.delete(engTag);
    buttonEl.classList.remove('selected');
    if (set.size === 0) {
      manuallySelectedCategories.delete(category);
    }
  } else {
    if (isSingleSelect) {
      set.clear();
      buttonEl.parentNode.querySelectorAll('.tag-btn').forEach((btn) => {
        btn.classList.remove('selected');
      });
    }
    set.add(engTag);
    buttonEl.classList.add('selected');
    manuallySelectedCategories.add(category);
  }

  // A manual tag edit means the result no longer matches a clean preset.
  clearArtistPresetHighlight();
  compilePrompt();
}

// Character budget for the compiled style prompt; auto-trim keeps it under this.
const PROMPT_CHAR_LIMIT = 400;

/**
 * Priority-based Prompt Compiler and Optimizer (Auto-Trim under PROMPT_CHAR_LIMIT)
 */
function compilePrompt() {
  const outputWarningBox = document.getElementById('output-warning');

  // Tag Categories in ORDER of importance (highest to lowest) for Auto-Trim priority
  const categoriesPriority = [
    { key: 'genre', name: '장르' },
    { key: 'subgenre', name: '서브 장르' },
    { key: 'vocals', name: '보컬 구성' },
    { key: 'tempo', name: '템포(BPM)' },
    { key: 'rhythmbeats', name: '리듬/비트' },
    { key: 'vocaltexture', name: '보컬 음색' },
    { key: 'instruments', name: '악기' },
    { key: 'mood', name: '분위기' },
    { key: 'productionera', name: '음향/믹스' },
  ];

  let finalPrompt = '';
  let isTrimmed = false;
  const removedTags = [];

  // Helper to compile a temporary prompt from the active sets
  function makePromptString(activeState) {
    const parts = [];
    // 1. Genre
    const genreData = GENRE_DATABASE[activeGenre];
    if (genreData) parts.push(genreData.engTag);

    // Remaining in category order
    categoriesPriority.slice(1).forEach((cat) => {
      const set = activeState[cat.key];
      if (set) {
        set.forEach((tag) => parts.push(tag));
      }
    });

    if (toggleRestrained && toggleRestrained.checked) {
      parts.push('restrained', 'steady melody');
    }
    if (toggleCalmVerse && toggleCalmVerse.checked) {
      parts.push('quiet verse', 'intimate verse');
    }
    if (toggleHumanVocal && toggleHumanVocal.checked) {
      parts.push(
        'raw vocals',
        'no autotune',
        'live performance feel',
        'naturally strained on high notes',
        'slightly breathy'
      );
    }

    // Long instrumental structure — appended like the toggles so it always stays
    // in the prompt and is never auto-trimmed (Suno Instrumental has no lyrics box).
    if (longInstrumentalActive) {
      LONG_INSTRUMENTAL_STRUCTURE.forEach((tag) => parts.push(tag));
    }

    // Music-theory hints (key/scale, time signature) — appended like the toggles.
    if (selectKey && selectKey.value) parts.push(selectKey.value);
    if (selectTimeSig && selectTimeSig.value) parts.push(selectTimeSig.value);

    return parts.join(', ');
  }

  // Clone current selections state
  const tempState = {};
  categoriesPriority.forEach((cat) => {
    if (cat.key !== 'genre') {
      tempState[cat.key] = new Set(selectedTags[cat.key]);
    }
  });

  let rawPrompt = makePromptString(selectedTags);

  // Check if we need to optimize
  if (toggleOptimizer.checked && rawPrompt.length > PROMPT_CHAR_LIMIT) {
    isTrimmed = true;

    // Trim loop: remove lowest priority elements one by one until within limit.
    // We loop backwards through the categoriesPriority array (i.e. starting from productionera)
    for (let i = categoriesPriority.length - 1; i >= 1; i--) {
      const catKey = categoriesPriority[i].key;
      const set = tempState[catKey];

      if (set && set.size > 0) {
        // Remove tags from this category until empty or prompt fits
        const tagsArr = Array.from(set);
        // Remove tags from the end of the set
        for (let j = tagsArr.length - 1; j >= 0; j--) {
          const removedTag = tagsArr[j];
          set.delete(removedTag);
          removedTags.push(removedTag);

          rawPrompt = makePromptString(tempState);
          if (rawPrompt.length <= PROMPT_CHAR_LIMIT) break;
        }
      }
      if (rawPrompt.length <= PROMPT_CHAR_LIMIT) break;
    }
    finalPrompt = rawPrompt;
  } else {
    finalPrompt = rawPrompt;
  }

  // Update textarea
  promptOutput.value = finalPrompt;
  const charLength = finalPrompt.length;
  charCounter.innerText = `${charLength} / ${PROMPT_CHAR_LIMIT}자`;

  // Clear classes
  charCounter.className = 'char-counter';

  if (charLength === 0) {
    charCounter.classList.add('safe');
    outputWarningBox.style.display = 'none';
  } else if (charLength <= PROMPT_CHAR_LIMIT * 0.75) {
    charCounter.classList.add('safe');
    outputWarningBox.style.display = 'none';
  } else if (charLength <= PROMPT_CHAR_LIMIT) {
    charCounter.classList.add('warning');
    if (isTrimmed && removedTags.length > 0) {
      outputWarningBox.innerHTML = `⚙️ <strong>자동 최적화 완료 (Auto-Trim)</strong>: 글자 수 초과로 덜 중요한 태그(${removedTags.join(', ')})가 제외되었습니다.`;
      outputWarningBox.style.display = 'block';
      outputWarningBox.style.color = 'var(--secondary)';
    } else {
      outputWarningBox.style.display = 'none';
    }
  } else {
    charCounter.classList.add('overflow');
    outputWarningBox.innerHTML = `⚠️ <strong>글자 수 초과!</strong> (${charLength}/${PROMPT_CHAR_LIMIT}자) 자동 최적화 기능이 꺼져있거나 태그가 너무 많습니다. 일부 태그를 수동으로 해제해주세요.`;
    outputWarningBox.style.display = 'block';
    outputWarningBox.style.color = 'var(--accent-red)';
  }

  saveState();
}

/**
 * Renders the artist "feel" preset buttons into the genre panel.
 */
function renderArtistPresets() {
  const pool = document.getElementById('artist-preset-pool');
  if (!pool) return;
  pool.innerHTML = '';

  ARTIST_PRESETS.forEach((preset) => {
    const btn = document.createElement('button');
    btn.className = 'artist-preset-btn';
    btn.dataset.presetId = preset.id;
    btn.title = `${preset.desc} · ${GENRE_DATABASE[preset.genre] ? GENRE_DATABASE[preset.genre].name : preset.genre}`;
    btn.innerHTML = `<span class="ap-emoji">${preset.emoji}</span><span class="ap-text"><span class="ap-name">${preset.name}</span><span class="ap-desc">${preset.desc}</span></span>`;
    btn.addEventListener('click', () => applyArtistPreset(preset.id));
    pool.appendChild(btn);
  });
}

/**
 * Applies an artist preset: switches genre, auto-selects the signature tags,
 * and lets compilePrompt() build the ready-to-paste, on-vibe style prompt.
 */
function applyArtistPreset(presetId) {
  const preset = ARTIST_PRESETS.find((p) => p.id === presetId);
  if (!preset || !GENRE_DATABASE[preset.genre]) return;
  if (isPreviewPlaying) stopVibePreview();

  // Switch to the preset's genre and clear any existing selection.
  activeGenre = preset.genre;
  document.querySelectorAll('.genre-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.genre === preset.genre);
  });
  Object.keys(selectedTags).forEach((c) => selectedTags[c].clear());
  manuallySelectedCategories.clear();

  // Auto-select the signature tags (single-value and multi-value categories).
  const t = preset.tags;
  const addOne = (cat, val) => {
    if (val) {
      selectedTags[cat].add(val);
      manuallySelectedCategories.add(cat);
    }
  };
  const addMany = (cat, arr) => {
    (arr || []).forEach((v) => {
      selectedTags[cat].add(v);
      manuallySelectedCategories.add(cat);
    });
  };
  addOne('subgenre', t.subgenre);
  addOne('vocals', t.vocals);
  addOne('tempo', t.tempo);
  addOne('rhythmbeats', t.rhythmbeats);
  addOne('productionera', t.productionera);
  addMany('vocaltexture', t.vocaltexture);
  addMany('instruments', t.instruments);
  addMany('mood', t.mood);

  // Highlight the active preset button.
  document.querySelectorAll('.artist-preset-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.presetId === presetId);
  });

  renderAllOptionPools();
  compilePrompt();
  showToast(
    `🎤 '${preset.name}' 느낌으로 세팅 완료! 가수 이름 없이 음색·악기·프로덕션으로 재현했어요.`
  );
}

/**
 * Main Genre Switcher
 */
function clearArtistPresetHighlight() {
  document
    .querySelectorAll('.artist-preset-btn.active')
    .forEach((btn) => btn.classList.remove('active'));
}

function switchGenre(genreId) {
  if (!GENRE_DATABASE[genreId]) return;
  if (isPreviewPlaying) stopVibePreview();

  clearArtistPresetHighlight();
  activeGenre = genreId;
  resetSelections(false);

  document.querySelectorAll('.genre-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.genre === genreId);
  });

  renderAllOptionPools();
  compilePrompt();
}

function resetSelections(shouldCompile = true) {
  Object.keys(selectedTags).forEach((c) => selectedTags[c].clear());
  manuallySelectedCategories.clear();
  if (shouldCompile) {
    document.querySelectorAll('.tag-btn').forEach((btn) => btn.classList.remove('selected'));
    compilePrompt();
  }
}

/**
 * Randomize tags within the CURRENT active genre
 */
function randomizeWithinGenre(silent = false) {
  if (isPreviewPlaying) stopVibePreview();

  Object.keys(selectedTags).forEach((c) => selectedTags[c].clear());
  manuallySelectedCategories.clear();

  const data = GENRE_DATABASE[activeGenre];
  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pickRandomMultiple = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  // Pick Subgenre
  if (data.subgenres.length > 0) selectedTags.subgenre.add(pickRandom(data.subgenres).eng);
  // Pick Basic Vocals
  if (data.vocals.length > 0) selectedTags.vocals.add(pickRandom(data.vocals).eng);
  // Pick Vocal Texture
  if (data.vocalTextures.length > 0 && Math.random() > 0.3) {
    selectedTags.vocaltexture.add(pickRandom(data.vocalTextures).eng);
  }
  // Pick Tempo
  if (data.tempos.length > 0) selectedTags.tempo.add(pickRandom(data.tempos).eng);
  // Pick Rhythm
  if (data.rhythmBeats.length > 0 && Math.random() > 0.2) {
    selectedTags.rhythmbeats.add(pickRandom(data.rhythmBeats).eng);
  }
  // Pick 1-3 Instruments
  if (data.instruments.length > 0) {
    const chosen = pickRandomMultiple(data.instruments, Math.floor(Math.random() * 3) + 1);
    chosen.forEach((i) => selectedTags.instruments.add(i.eng));
  }
  // Pick 1-2 Moods
  if (data.moods.length > 0) {
    const chosen = pickRandomMultiple(data.moods, Math.floor(Math.random() * 2) + 1);
    chosen.forEach((m) => selectedTags.mood.add(m.eng));
  }
  // Pick Production Era
  if (data.productionEra.length > 0 && Math.random() > 0.4) {
    selectedTags.productionera.add(pickRandom(data.productionEra).eng);
  }

  renderAllOptionPools();
  compilePrompt();
  if (!silent) {
    showToast(`🎲 ${data.name} 장르 내에서 태그가 랜덤 조합되었습니다!`);
  }
}

/**
 * Completely randomize main genre + tag combinations
 */
function randomizePrompt() {
  if (isPreviewPlaying) stopVibePreview();

  const genres = Object.keys(GENRE_DATABASE);
  activeGenre = genres[Math.floor(Math.random() * genres.length)];

  document.querySelectorAll('.genre-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.genre === activeGenre);
  });

  randomizeWithinGenre(true);
  showToast('🎲 전체 메인 장르 및 세부 태그가 무작위 조합되었습니다!');
}

/**
 * Randomize only UNSELECTED detailed options, preserving current manual choices
 */
function randomizeUnselectedTags() {
  if (isPreviewPlaying) stopVibePreview();

  // Clear any existing tags in categories that were NOT manually selected by the user
  Object.keys(selectedTags).forEach((category) => {
    if (!manuallySelectedCategories.has(category)) {
      selectedTags[category].clear();
    }
  });

  const data = GENRE_DATABASE[activeGenre];
  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pickRandomMultiple = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  let filledCount = 0;

  // 1. Subgenre (single-select)
  if (selectedTags.subgenre.size === 0 && data.subgenres.length > 0) {
    selectedTags.subgenre.add(pickRandom(data.subgenres).eng);
    filledCount++;
  }

  // 2. Basic Vocals (single-select)
  if (selectedTags.vocals.size === 0 && data.vocals.length > 0) {
    selectedTags.vocals.add(pickRandom(data.vocals).eng);
    filledCount++;
  }

  // 3. Vocal Texture (multi-select)
  if (selectedTags.vocaltexture.size === 0 && data.vocalTextures.length > 0) {
    if (Math.random() > 0.2) {
      const count = Math.floor(Math.random() * 2) + 1;
      const chosen = pickRandomMultiple(data.vocalTextures, count);
      chosen.forEach((t) => selectedTags.vocaltexture.add(t.eng));
      filledCount++;
    }
  }

  // 4. Tempo (single-select)
  if (selectedTags.tempo.size === 0 && data.tempos.length > 0) {
    selectedTags.tempo.add(pickRandom(data.tempos).eng);
    filledCount++;
  }

  // 5. Rhythm Beats (single-select)
  if (selectedTags.rhythmbeats.size === 0 && data.rhythmBeats.length > 0) {
    selectedTags.rhythmbeats.add(pickRandom(data.rhythmBeats).eng);
    filledCount++;
  }

  // 6. Instruments (multi-select)
  if (selectedTags.instruments.size === 0 && data.instruments.length > 0) {
    const count = Math.floor(Math.random() * 3) + 1;
    const chosen = pickRandomMultiple(data.instruments, count);
    chosen.forEach((i) => selectedTags.instruments.add(i.eng));
    filledCount++;
  }

  // 7. Moods (multi-select)
  if (selectedTags.mood.size === 0 && data.moods.length > 0) {
    const count = Math.floor(Math.random() * 2) + 1;
    const chosen = pickRandomMultiple(data.moods, count);
    chosen.forEach((m) => selectedTags.mood.add(m.eng));
    filledCount++;
  }

  // 8. Production/Era (multi-select)
  if (selectedTags.productionera.size === 0 && data.productionEra.length > 0) {
    if (Math.random() > 0.3) {
      selectedTags.productionera.add(pickRandom(data.productionEra).eng);
      filledCount++;
    }
  }

  if (filledCount > 0) {
    renderAllOptionPools();
    compilePrompt();
    showToast('🎲 선택하신 항목은 유지하고 나머지 빈 요소를 랜덤으로 채웠습니다!');
  } else {
    showToast('ℹ️ 이미 모든 세부 카테고리에 최소 하나의 옵션이 선택되어 있습니다.');
  }
}

