// Playlist builder feature: track CRUD, render, copy/export.
// Extracted from the original monolithic app.js (behaviour unchanged).

// --- 10. Suno Playlist Builder & Helper Engine ---

function togglePlaylistDrawer() {
  playlistDrawer.classList.toggle('open');
}

function addCurrentStyleToPlaylist() {
  const currentStyle = promptOutput.value;
  if (!currentStyle || currentStyle.trim() === '' || currentStyle.startsWith('위에서 요소를')) {
    showToast('⚠️ 추가할 스타일 프롬프트가 없습니다!');
    return;
  }

  // Create a new track
  const track = {
    id: Date.now(),
    genre: activeGenre.toUpperCase(),
    stylePrompt: currentStyle,
    lyricsTheme: '',
    lyricsFullKo: '',
    lyricsFullEn: '',
    lyricsActiveLang: 'ko',
  };

  playlistTracks.push(track);
  renderPlaylist();

  // Open drawer to show success visual feedback
  if (!playlistDrawer.classList.contains('open')) {
    playlistDrawer.classList.add('open');
  }
  showToast('🎵 새로운 트랙 스타일이 플레이리스트에 추가되었습니다!');
}

function addCurrentLyricsToPlaylist() {
  const currentLyrics = lyricsThemeText.innerText;
  if (!currentLyrics || currentLyrics.trim() === '' || currentLyrics.startsWith('위 요소를 선택')) {
    showToast('⚠️ 추가할 가사 주제가 없습니다!');
    return;
  }

  // Smart Addition:
  // If the last track exists and doesn't have a lyrics theme yet, merge it.
  // Otherwise, create a new track with this lyrics.
  if (playlistTracks.length > 0) {
    const lastTrack = playlistTracks[playlistTracks.length - 1];
    if (!lastTrack.lyricsTheme || lastTrack.lyricsTheme.trim() === '') {
      lastTrack.lyricsTheme = currentLyrics;
      lastTrack.lyricsFullKo = generatedFullLyricsKo;
      lastTrack.lyricsFullEn = generatedFullLyricsEn;
      lastTrack.lyricsActiveLang = currentLyricsLang;
      renderPlaylist();
      if (!playlistDrawer.classList.contains('open')) {
        playlistDrawer.classList.add('open');
      }
      showToast('📝 마지막 트랙에 가사가 결합되었습니다!');
      return;
    }
  }

  // Fallback: Create new track
  const track = {
    id: Date.now(),
    genre: 'N/A',
    stylePrompt: '',
    lyricsTheme: currentLyrics,
    lyricsFullKo: generatedFullLyricsKo,
    lyricsFullEn: generatedFullLyricsEn,
    lyricsActiveLang: currentLyricsLang,
  };

  playlistTracks.push(track);
  renderPlaylist();

  if (!playlistDrawer.classList.contains('open')) {
    playlistDrawer.classList.add('open');
  }
  showToast('📝 새로운 트랙으로 가사가 플레이리스트에 추가되었습니다!');
}

function deleteTrack(id) {
  playlistTracks = playlistTracks.filter((track) => track.id !== id);
  renderPlaylist();
  showToast('🗑️ 트랙이 삭제되었습니다.');
}

function moveTrack(id, direction) {
  const index = playlistTracks.findIndex((track) => track.id === id);
  if (index === -1) return;

  if (direction === 'up' && index > 0) {
    const temp = playlistTracks[index];
    playlistTracks[index] = playlistTracks[index - 1];
    playlistTracks[index - 1] = temp;
  } else if (direction === 'down' && index < playlistTracks.length - 1) {
    const temp = playlistTracks[index];
    playlistTracks[index] = playlistTracks[index + 1];
    playlistTracks[index + 1] = temp;
  }
  renderPlaylist();
}

function copyTrack(id) {
  const track = playlistTracks.find((track) => track.id === id);
  if (!track) return;

  let copyText = '';
  if (track.stylePrompt) {
    copyText += `[Style of Music]\n${track.stylePrompt}\n\n`;
  }
  if (track.lyricsTheme) {
    copyText += `[Lyrics Theme / Topic]\n${track.lyricsTheme}\n\n`;
  }
  const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;
  if (hasLyrics) {
    const text = track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo;
    copyText += `[Lyrics]\n${text}`;
  }

  handleCopyToClipboard(copyText.trim(), '📋 해당 트랙 정보가 복사되었습니다!');
}

function clearPlaylist() {
  if (playlistTracks.length === 0) return;

  if (confirm('🔥 정말 플레이리스트 보관함을 비우시겠습니까?')) {
    playlistTracks = [];
    renderPlaylist();
    showToast('🔥 보관함이 초기화되었습니다.');
  }
}

function renderPlaylist() {
  // Persist the playlist on every mutation (callers update playlistTracks first).
  saveState();

  // Update badge count
  playlistBadge.innerText = playlistTracks.length;

  // Clear container
  playlistTracksContainer.innerHTML = '';

  if (playlistTracks.length === 0) {
    const emptyText = document.createElement('p');
    emptyText.className = 'empty-text';
    emptyText.innerHTML =
      "보관함이 비어 있습니다.<br>프롬프트나 가사 영역에서 <strong>'➕ 트랙 추가'</strong>를 누르세요!";
    playlistTracksContainer.appendChild(emptyText);
    return;
  }

  // Draw track items
  playlistTracks.forEach((track, index) => {
    const card = document.createElement('div');
    card.className = 'playlist-track-card';

    const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;

    card.innerHTML = `
      <div class="track-header">
        <div class="track-title-info">
          <span class="track-index">${index + 1}</span>
          <span class="track-genre">${escapeHtml(track.genre)}</span>
        </div>
        <div class="track-actions">
          <button class="btn-track-action move-up" title="위로 이동" ${index === 0 ? 'disabled style="opacity: 0.3; cursor: not-allowed;"' : ''}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>
          </button>
          <button class="btn-track-action move-down" title="아래로 이동" ${index === playlistTracks.length - 1 ? 'disabled style="opacity: 0.3; cursor: not-allowed;"' : ''}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <button class="btn-track-action copy" title="트랙 복사">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
          <button class="btn-track-action delete" title="삭제">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          </button>
        </div>
      </div>
      <div class="track-body">
        ${
          track.stylePrompt
            ? `
          <div class="track-prompt-sec">
            <span class="track-sec-label">Style Prompt</span>
            <span class="track-sec-content">${escapeHtml(track.stylePrompt)}</span>
          </div>
        `
            : ''
        }
        ${
          track.lyricsTheme
            ? `
          <div class="track-lyrics-sec">
            <span class="track-sec-label">Lyrics Theme</span>
            <span class="track-sec-content">${escapeHtml(track.lyricsTheme)}</span>
            ${
              hasLyrics
                ? `
              <div class="track-lyrics-full-toggle" style="margin-top: 0.35rem;">
                <div class="track-lyrics-lang-toggle">
                  <button class="track-lang-btn ${track.lyricsActiveLang === 'ko' ? 'active' : ''}" data-lang="ko">한글</button>
                  <button class="track-lang-btn ${track.lyricsActiveLang === 'en' ? 'active' : ''}" data-lang="en">영어</button>
                </div>
                <button class="btn-text-toggle-lyrics" data-track-id="${track.id}">📝 가사 전문 보기</button>
                <pre class="track-lyrics-full-content" id="lyrics-content-${track.id}" style="display: none;">${escapeHtml(track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo)}</pre>
              </div>
            `
                : ''
            }
          </div>
        `
            : ''
        }
      </div>
    `;

    // Event listeners inside card
    card.querySelector('.move-up').addEventListener('click', () => moveTrack(track.id, 'up'));
    card.querySelector('.move-down').addEventListener('click', () => moveTrack(track.id, 'down'));
    card.querySelector('.copy').addEventListener('click', () => copyTrack(track.id));
    card.querySelector('.delete').addEventListener('click', () => deleteTrack(track.id));

    if (hasLyrics) {
      const toggleBtn = card.querySelector('.btn-text-toggle-lyrics');
      const content = card.querySelector(`#lyrics-content-${track.id}`);
      const koBtn = card.querySelector(`.track-lang-btn[data-lang="ko"]`);
      const enBtn = card.querySelector(`.track-lang-btn[data-lang="en"]`);

      if (koBtn && enBtn && content) {
        koBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          track.lyricsActiveLang = 'ko';
          koBtn.classList.add('active');
          enBtn.classList.remove('active');
          content.innerText = track.lyricsFullKo;
          saveState();
        });

        enBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          track.lyricsActiveLang = 'en';
          enBtn.classList.add('active');
          koBtn.classList.remove('active');
          content.innerText = track.lyricsFullEn;
          saveState();
        });
      }

      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          if (content) {
            const isHidden = content.style.display === 'none';
            content.style.display = isHidden ? 'block' : 'none';
            toggleBtn.innerText = isHidden ? '❌ 가사 접기' : '📝 가사 전문 보기';
          }
        });
      }
    }

    playlistTracksContainer.appendChild(card);
  });
}

function copyAllTracks() {
  if (playlistTracks.length === 0) {
    showToast('⚠️ 복사할 트랙이 없습니다!');
    return;
  }

  const title = playlistTitleInput.value || 'My Suno Playlist';
  let output = `=== SUNO AI PLAYLIST: ${title} ===\n\n`;

  playlistTracks.forEach((track, index) => {
    output += `[TRACK ${index + 1}] (Genre: ${track.genre})\n`;
    if (track.stylePrompt) {
      output += `- STYLE PROMPT: ${track.stylePrompt}\n`;
    }
    if (track.lyricsTheme) {
      output += `- LYRICS THEME: ${track.lyricsTheme}\n`;
    }
    const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;
    if (hasLyrics) {
      const lyricsText = track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo;
      output += `- LYRICS:\n${lyricsText
        .split('\n')
        .map((line) => '  ' + line)
        .join('\n')}\n`;
    }
    output += `\n`;
  });

  handleCopyToClipboard(output.trim(), '📋 전체 플레이리스트 텍스트가 복사되었습니다!');
}

function exportPlaylistToText() {
  if (playlistTracks.length === 0) {
    showToast('⚠️ 내보낼 트랙이 없습니다!');
    return;
  }

  const title = playlistTitleInput.value || 'My Suno Playlist';
  let output = `=== SUNO AI PLAYLIST: ${title} ===\n`;
  output += `Generated Date: ${new Date().toLocaleString()}\n\n`;

  playlistTracks.forEach((track, index) => {
    output += `[TRACK ${index + 1}] (Genre: ${track.genre})\n`;
    if (track.stylePrompt) {
      output += `STYLE PROMPT:\n${track.stylePrompt}\n\n`;
    }
    if (track.lyricsTheme) {
      output += `LYRICS THEME:\n${track.lyricsTheme}\n\n`;
    }
    const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;
    if (hasLyrics) {
      const lyricsText = track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo;
      output += `LYRICS:\n${lyricsText}\n\n`;
    }
    output += `-------------------------------------------\n\n`;
  });

  const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.replace(/\s+/g, '_')}_suno_playlist.txt`;
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }, 0);

  showToast('💾 플레이리스트 파일 다운로드가 시작되었습니다!');
}

