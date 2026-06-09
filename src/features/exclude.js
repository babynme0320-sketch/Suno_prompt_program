// Exclude-styles feature: a separate, copyable field that users paste into
// Suno's "Exclude Styles" box. Quick-toggle chips cover common unwanted
// elements; the free-text input accepts anything, comma-separated.

/** Parse the input into a clean list of non-empty, trimmed terms. */
function getExcludeTerms() {
  const raw = excludeInput && excludeInput.value ? excludeInput.value : '';
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Highlight chips whose term is currently present in the input. */
function syncExcludeChips() {
  if (!excludeChips) return;
  const terms = getExcludeTerms().map((t) => t.toLowerCase());
  excludeChips.querySelectorAll('.exclude-chip').forEach((chip) => {
    chip.classList.toggle('active', terms.includes((chip.dataset.ex || '').toLowerCase()));
  });
}

/** Add or remove a term from the input (used by the preset chips). */
function toggleExcludeChip(term) {
  if (!excludeInput) return;
  const terms = getExcludeTerms();
  const lower = term.toLowerCase();
  const idx = terms.findIndex((t) => t.toLowerCase() === lower);
  if (idx >= 0) {
    terms.splice(idx, 1);
  } else {
    terms.push(term);
  }
  excludeInput.value = terms.join(', ');
  syncExcludeChips();
  saveState();
}

function initExclude() {
  if (excludeInput) {
    excludeInput.addEventListener('input', () => {
      syncExcludeChips();
      saveState();
    });
  }
  if (excludeChips) {
    excludeChips.querySelectorAll('.exclude-chip').forEach((chip) => {
      chip.addEventListener('click', () => toggleExcludeChip(chip.dataset.ex));
    });
  }
  if (btnCopyExclude) {
    btnCopyExclude.addEventListener('click', () => {
      const val = ((excludeInput && excludeInput.value) || '').trim();
      if (!val) {
        showToast('⚠️ 제외할 스타일이 입력되지 않았습니다.');
        return;
      }
      handleCopyToClipboard(val, '📋 제외 스타일 목록이 복사되었습니다!');
    });
  }
  syncExcludeChips();
}
