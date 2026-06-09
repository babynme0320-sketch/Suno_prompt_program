// Project manager: named save/load slots, JSON export/import, and a rolling
// prompt history. Built on persistence.js's buildSnapshot() / restoreState().

const PROJECTS_KEY = 'sunoPromptWizard.projects.v1';
const HISTORY_KEY = 'sunoPromptWizard.history.v1';
const HISTORY_CAP = 20;

// --- storage helpers ---
function loadProjects() {
  try {
    return JSON.parse(localStorage.getItem(PROJECTS_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function persistProjects(obj) {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(obj));
  } catch (e) {
    /* ignore */
  }
}
function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch (e) {
    return [];
  }
}
function persistHistory(list) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  } catch (e) {
    /* ignore */
  }
}

/**
 * Pure helper: prepend `prompt` to `list` (newest first), skipping a no-op when
 * it equals the current newest entry, and capping the list length. Exported for
 * testing as well as used by recordPromptHistory().
 */
function pushHistoryEntry(list, prompt, cap = HISTORY_CAP) {
  const text = (prompt || '').trim();
  if (!text) return list.slice();
  if (list.length && list[0].prompt === text) return list.slice();
  return [{ prompt: text, at: Date.now() }, ...list].slice(0, cap);
}

// --- projects ---
function renderProjectList() {
  if (!projectList) return;
  const projects = loadProjects();
  const names = Object.keys(projects).sort();
  projectList.innerHTML = '';
  if (names.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = '저장된 프로젝트 없음';
    opt.disabled = true;
    opt.selected = true;
    projectList.appendChild(opt);
    return;
  }
  names.forEach((name) => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    projectList.appendChild(opt);
  });
}

function saveCurrentProject() {
  const name = ((projectName && projectName.value) || '').trim();
  if (!name) {
    showToast('⚠️ 프로젝트 이름을 입력해 주세요.');
    return;
  }
  const projects = loadProjects();
  projects[name] = buildSnapshot();
  persistProjects(projects);
  renderProjectList();
  if (projectList) projectList.value = name;
  showToast(`💾 '${name}' 프로젝트가 저장되었습니다.`);
}

function loadSelectedProject() {
  if (!projectList || !projectList.value) {
    showToast('⚠️ 불러올 프로젝트를 선택해 주세요.');
    return;
  }
  const projects = loadProjects();
  const snap = projects[projectList.value];
  if (snap && restoreState(snap)) {
    saveState();
    showToast(`📂 '${projectList.value}' 프로젝트를 불러왔습니다.`);
  } else {
    showToast('⚠️ 프로젝트를 불러오지 못했습니다.');
  }
}

function deleteSelectedProject() {
  if (!projectList || !projectList.value) return;
  const name = projectList.value;
  const projects = loadProjects();
  if (projects[name]) {
    delete projects[name];
    persistProjects(projects);
    renderProjectList();
    showToast(`🗑️ '${name}' 프로젝트를 삭제했습니다.`);
  }
}

// --- export / import ---
function exportConfig() {
  try {
    const json = JSON.stringify(buildSnapshot(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'suno-prompt-config.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('⬇️ 현재 구성을 JSON 파일로 내보냈습니다.');
  } catch (e) {
    showToast('⚠️ 내보내기에 실패했습니다.');
  }
}

function importConfig(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (restoreState(data)) {
        saveState();
        showToast('⬆️ JSON 설정을 불러왔습니다!');
      } else {
        showToast('⚠️ 설정을 적용하지 못했습니다.');
      }
    } catch (e) {
      showToast('⚠️ 잘못된 JSON 파일입니다.');
    }
  };
  reader.readAsText(file);
}

// --- prompt history ---
function recordPromptHistory(prompt) {
  const next = pushHistoryEntry(loadHistory(), prompt);
  persistHistory(next);
  renderHistory();
}

function renderHistory() {
  if (!historyList) return;
  const list = loadHistory();
  historyList.innerHTML = '';
  if (list.length === 0) {
    const li = document.createElement('li');
    li.className = 'history-empty';
    li.textContent = '복사한 프롬프트가 여기에 기록됩니다.';
    historyList.appendChild(li);
    return;
  }
  list.forEach((entry) => {
    const li = document.createElement('li');
    li.className = 'history-item';
    li.title = '클릭하면 다시 복사됩니다';
    li.textContent = entry.prompt;
    li.addEventListener('click', () => {
      handleCopyToClipboard(entry.prompt, '📋 기록된 프롬프트를 복사했습니다!');
    });
    historyList.appendChild(li);
  });
}

function initProjectManager() {
  if (btnSaveProject) btnSaveProject.addEventListener('click', saveCurrentProject);
  if (btnLoadProject) btnLoadProject.addEventListener('click', loadSelectedProject);
  if (btnDeleteProject) btnDeleteProject.addEventListener('click', deleteSelectedProject);
  if (btnExportConfig) btnExportConfig.addEventListener('click', exportConfig);
  if (importFileInput) {
    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      importConfig(file);
      e.target.value = ''; // allow re-importing the same file
    });
  }
  renderProjectList();
  renderHistory();
}
