// Song structure builder: arrange Suno meta tags ([Intro], [Verse], [Chorus]…)
// into a custom running order, reorder/remove them, and copy the block to paste
// into Suno's lyrics field. State lives in `songStructure` (core/state.js).

function renderSongStructure() {
  if (!structureList) return;
  structureList.innerHTML = '';

  if (songStructure.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'structure-empty';
    empty.textContent = '위 태그를 클릭해 곡 구조를 배치하세요. (예: Intro → Verse → Chorus → Bridge …)';
    structureList.appendChild(empty);
    saveState();
    return;
  }

  songStructure.forEach((tag, idx) => {
    const li = document.createElement('li');
    li.className = 'structure-item';
    li.innerHTML = `
      <span class="structure-tag">${tag}</span>
      <span class="structure-item-actions">
        <button class="struct-btn up" title="위로 이동" ${idx === 0 ? 'disabled' : ''}>▲</button>
        <button class="struct-btn down" title="아래로 이동" ${idx === songStructure.length - 1 ? 'disabled' : ''}>▼</button>
        <button class="struct-btn del" title="삭제">✕</button>
      </span>`;
    li.querySelector('.up').addEventListener('click', () => moveStructureItem(idx, -1));
    li.querySelector('.down').addEventListener('click', () => moveStructureItem(idx, 1));
    li.querySelector('.del').addEventListener('click', () => removeStructureItem(idx));
    structureList.appendChild(li);
  });

  saveState();
}

function addStructureTag(tag) {
  if (!tag) return;
  songStructure.push(tag);
  renderSongStructure();
}

function moveStructureItem(idx, dir) {
  const j = idx + dir;
  if (j < 0 || j >= songStructure.length) return;
  const tmp = songStructure[idx];
  songStructure[idx] = songStructure[j];
  songStructure[j] = tmp;
  renderSongStructure();
}

function removeStructureItem(idx) {
  if (idx < 0 || idx >= songStructure.length) return;
  songStructure.splice(idx, 1);
  renderSongStructure();
}

function clearSongStructure() {
  if (songStructure.length === 0) return;
  songStructure.length = 0;
  renderSongStructure();
  showToast('🗑️ 곡 구조를 비웠습니다.');
}

function copySongStructure() {
  if (songStructure.length === 0) {
    showToast('⚠️ 먼저 곡 구조를 만들어 주세요.');
    return;
  }
  handleCopyToClipboard(songStructure.join('\n'), '📋 곡 구조가 복사되었습니다!');
}

function initStructureBuilder() {
  if (structurePalette) {
    structurePalette.querySelectorAll('.meta-chip').forEach((btn) => {
      btn.addEventListener('click', () => addStructureTag(btn.dataset.tag));
    });
  }
  if (btnCopyStructure) btnCopyStructure.addEventListener('click', copySongStructure);
  if (btnClearStructure) btnClearStructure.addEventListener('click', clearSongStructure);
  renderSongStructure();
}
