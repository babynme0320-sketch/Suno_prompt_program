// App entry point: init() wiring + DOMContentLoaded bootstrap.
// Extracted from the original monolithic app.js (behaviour unchanged).

// --- 9. Initializer ---
function init() {
  // --- Theme toggle (dark/light), persisted in localStorage ---
  const THEME_KEY = 'sunoPromptWizard.theme';
  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    if (themeToggle) {
      const icon = themeToggle.querySelector('.theme-icon');
      const label = themeToggle.querySelector('.theme-label');
      if (icon) icon.textContent = theme === 'light' ? '☀️' : '🌙';
      if (label) label.textContent = theme === 'light' ? '라이트' : '다크';
    }
  };
  let currentTheme = 'dark';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') currentTheme = saved;
  } catch (e) {
    /* storage unavailable — default dark */
  }
  applyTheme(currentTheme);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      currentTheme = currentTheme === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_KEY, currentTheme);
      } catch (e) {
        /* ignore */
      }
      applyTheme(currentTheme);
    });
  }

  // Bind main genre cards with click and Drag-and-Drop sorting
  const genreSelector = document.getElementById('genre-selector');
  let draggedCard = null;
  let dragOccurred = false;

  document.querySelectorAll('.genre-card').forEach((card) => {
    // Standard click event for selection
    card.addEventListener('click', (e) => {
      if (dragOccurred) return;
      switchGenre(card.dataset.genre);
    });

    // Drag start
    card.addEventListener('dragstart', (e) => {
      draggedCard = card;
      dragOccurred = true;
      // Delay adding dragging class slightly to allow browser to capture the ghost image properly
      setTimeout(() => {
        card.classList.add('dragging');
      }, 0);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.dataset.genre);
    });

    // Drag end
    card.addEventListener('dragend', () => {
      draggedCard = null;
      card.classList.remove('dragging');
      document.querySelectorAll('.genre-card').forEach((c) => c.classList.remove('dragging'));
      // Reset dragOccurred after a tiny delay so click handler bypasses
      setTimeout(() => {
        dragOccurred = false;
      }, 50);
    });
  });

  if (genreSelector) {
    genreSelector.addEventListener('dragover', (e) => {
      e.preventDefault();
      const afterElement = getDragAfterElement(genreSelector, e.clientX, e.clientY);
      const dragging = document.querySelector('.genre-card.dragging');
      if (dragging) {
        if (afterElement == null) {
          genreSelector.appendChild(dragging);
        } else {
          genreSelector.insertBefore(dragging, afterElement);
        }
      }
    });

    genreSelector.addEventListener('drop', (e) => {
      e.preventDefault();
      saveState();
    });
  }

  // Bind main console buttons
  btnCopy.addEventListener('click', () => {
    handleCopyToClipboard(promptOutput.value, '📋 스타일 프롬프트가 복사되었습니다!');
    recordPromptHistory(promptOutput.value);
  });
  btnPreview.addEventListener('click', playVibePreview);
  btnRandom.addEventListener('click', randomizePrompt);
  btnRandomGenre.addEventListener('click', () => {
    randomizeWithinGenre(false);
  });
  btnRandomUnselected.addEventListener('click', () => {
    randomizeUnselectedTags();
  });
  btnReset.addEventListener('click', () => {
    resetSelections(true);
    showToast('🔄 모든 선택이 초기화되었습니다.');
  });
  if (btnShare) {
    btnShare.addEventListener('click', () => {
      handleCopyToClipboard(
        buildShareUrl(),
        '🔗 현재 구성이 담긴 공유 링크가 복사되었습니다!'
      );
    });
  }

  // Bind music-theory hint selects (compilePrompt persists via saveState)
  if (selectKey) selectKey.addEventListener('change', compilePrompt);
  if (selectTimeSig) selectTimeSig.addEventListener('change', compilePrompt);

  // Bind auto-optimizer toggle
  toggleOptimizer.addEventListener('change', compilePrompt);
  if (toggleRestrained) {
    toggleRestrained.addEventListener('change', compilePrompt);
  }
  if (toggleCalmVerse) {
    toggleCalmVerse.addEventListener('change', compilePrompt);
  }
  if (toggleHumanVocal) {
    toggleHumanVocal.addEventListener('change', compilePrompt);
  }

  // Bind Lyrics Actions
  if (
    tabBtnTheme &&
    tabBtnFull &&
    lyricsThemeContainer &&
    lyricsFullContainer &&
    lyricsLangSelector
  ) {
    tabBtnTheme.addEventListener('click', () => {
      tabBtnTheme.classList.add('active');
      tabBtnFull.classList.remove('active');
      lyricsThemeContainer.classList.add('active');
      lyricsFullContainer.classList.remove('active');
      lyricsLangSelector.style.display = 'none';
      activeLyricsTab = 'theme';
      saveState();
    });

    tabBtnFull.addEventListener('click', () => {
      tabBtnFull.classList.add('active');
      tabBtnTheme.classList.remove('active');
      lyricsFullContainer.classList.add('active');
      lyricsThemeContainer.classList.remove('active');
      lyricsLangSelector.style.display = 'flex';
      activeLyricsTab = 'full';
      saveState();
    });
  }

  if (btnLangKo && btnLangEn) {
    btnLangKo.addEventListener('click', () => {
      currentLyricsLang = 'ko';
      btnLangKo.classList.add('active');
      btnLangEn.classList.remove('active');
      updateLyricsFullTextDisplay();
      saveState();
    });

    btnLangEn.addEventListener('click', () => {
      currentLyricsLang = 'en';
      btnLangEn.classList.add('active');
      btnLangKo.classList.remove('active');
      updateLyricsFullTextDisplay();
      saveState();
    });
  }

  btnCopyLyrics.addEventListener('click', () => {
    if (activeLyricsTab === 'theme') {
      handleCopyToClipboard(lyricsThemeText.innerText, '📋 가사 테마 프롬프트가 복사되었습니다!');
    } else {
      const text = currentLyricsLang === 'en' ? generatedFullLyricsEn : generatedFullLyricsKo;
      handleCopyToClipboard(text, '📋 가사 전문이 복사되었습니다!');
    }
  });

  btnGenerateLyrics.addEventListener('click', () => {
    generateLyricsTheme();
    showToast('🔮 가사 주제 및 전문이 성공적으로 빌드되었습니다!');
  });
  btnRandomLyricsMood.addEventListener('click', randomizeLyricsWithinMood);
  btnRandomLyricsCat.addEventListener('click', randomizeLyricsWithinCategory);
  btnRandomLyrics.addEventListener('click', randomizeLyricsAll);

  const btnRerollKeywords = document.getElementById('btn-reroll-keywords');
  if (btnRerollKeywords) {
    btnRerollKeywords.addEventListener('click', () => {
      // Pick 4 fresh, mood-relevant keywords, auto-select them, and rebuild the
      // lyrics prompt so the new keywords are placed into it right away.
      const chosenObjs = selectRandomSubcategoryKeywords(4);
      refreshLyricsKeywordsPool(chosenObjs);
      renderLyricsKeywords();
      generateLyricsTheme();
      showToast('🔄 상세 소재 4개가 새로 뽑혀 가사 프롬프트에 반영되었습니다!');
    });
  }

  // Bind Playlist Actions
  drawerToggle.addEventListener('click', togglePlaylistDrawer);
  btnCloseDrawer.addEventListener('click', togglePlaylistDrawer);
  btnAddToPlaylistStyle.addEventListener('click', addCurrentStyleToPlaylist);
  btnAddToPlaylistLyrics.addEventListener('click', addCurrentLyricsToPlaylist);
  btnCopyAllTracks.addEventListener('click', copyAllTracks);
  btnExportPlaylist.addEventListener('click', exportPlaylistToText);
  btnClearPlaylist.addEventListener('click', clearPlaylist);
  if (playlistTitleInput) {
    playlistTitleInput.addEventListener('input', saveState);
  }

  // Bind Suno Meta Chips copy
  document.querySelectorAll('.meta-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const tag = chip.dataset.tag;
      handleCopyToClipboard(tag, `📋 메타 태그 ${tag}가 복사되었습니다!`);
    });
  });

  // Init modules
  renderArtistPresets();
  initLyricsWizard();
  initResizablePanels();
  initExclude();
  initStructureBuilder();
  initProjectManager();

  // Restore state: a shared URL (#s=...) wins over the saved localStorage
  // session, which in turn wins over the default genre/lyrics state.
  const urlState = readStateFromUrl();
  const saved = urlState || loadSavedState();
  if (!(saved && restoreState(saved))) {
    switchGenre('jazz');
    generateLyricsTheme(); // initial render
  }
  // A shared link is a one-shot import: clean the address bar so future
  // refreshes use the (about-to-be-saved) local session instead.
  if (urlState) clearUrlState();

  // Reflect the restored lyrics language + active tab in their controls.
  if (btnLangKo && btnLangEn) {
    btnLangKo.classList.toggle('active', currentLyricsLang === 'ko');
    btnLangEn.classList.toggle('active', currentLyricsLang === 'en');
    updateLyricsFullTextDisplay();
  }
  if (activeLyricsTab === 'full' && tabBtnFull) {
    tabBtnFull.click(); // reuse the tab handler to switch panes + show lang selector
  }

  // From here on, every state change is persisted.
  enablePersistence();
  saveState();
}

document.addEventListener('DOMContentLoaded', init);
