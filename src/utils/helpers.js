// Generic helpers: array shuffle, clipboard/toast, drag positioning.
// Extracted from the original monolithic app.js (behaviour unchanged).

/**
 * Escape a string for safe interpolation into innerHTML. User-controlled values
 * (playlist tracks, lyrics) can arrive via shared #s= links or JSON import, so
 * any field rendered through innerHTML must pass through this first.
 */
function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- 8. Clipboard & Toast Helpers ---

function handleCopyToClipboard(text, successMessage) {
  if (
    !text ||
    text.trim() === '' ||
    text.startsWith('위 요소를 선택') ||
    text.startsWith('위에서 요소를')
  ) {
    showToast('⚠️ 복사할 내용이 없습니다!');
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast(successMessage);
    })
    .catch((err) => {
      // fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        showToast(successMessage);
      } catch (e) {
        showToast('❌ 복사에 실패했습니다.');
      }
      document.body.removeChild(textArea);
    });
}

function showToast(message) {
  const existingToast = document.querySelector('.toast-msg');
  if (existingToast) {
    document.body.removeChild(existingToast);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerText = message;
  document.body.appendChild(toast);

  toast.offsetHeight; // trigger reflow
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) document.body.removeChild(toast);
    }, 300);
  }, 2200);
}

/**
 * Calculates the closest element to insert the dragged element before or after
 */
function getDragAfterElement(container, x, y) {
  const draggableElements = [...container.querySelectorAll('.genre-card:not(.dragging)')];
  const isHorizontal = window.innerWidth <= 768; // matching the media query in style.css

  return draggableElements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      if (isHorizontal) {
        const offset = x - box.left - box.width / 2;
        if (offset < 0 && offset > closest.offset) {
          return { offset: offset, element: child };
        } else {
          return closest;
        }
      } else {
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
          return { offset: offset, element: child };
        } else {
          return closest;
        }
      }
    },
    { offset: Number.NEGATIVE_INFINITY }
  ).element;
}

