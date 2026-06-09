const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');
const { makeStubs } = require('./stubs');

// projects.js references buildSnapshot/restoreState/saveState + many DOM refs.
// We stub the DOM refs as null (the CRUD/history logic under test doesn't need
// them) and provide buildSnapshot/restoreState so save/load round-trips work.
function stubs() {
  return makeStubs({
    projectName: null,
    projectList: null,
    btnSaveProject: null,
    btnLoadProject: null,
    btnDeleteProject: null,
    btnExportConfig: null,
    importFileInput: null,
    historyList: null,
    buildSnapshot: () => ({ activeGenre: 'pop', tag: 'snapshot' }),
    restoreState: () => true,
  });
}

const FILES = ['src/features/projects.js'];

test('pushHistoryEntry dedups consecutive duplicates and caps length', () => {
  const sb = loadSources(
    FILES,
    stubs(),
    [],
    `
    let l = [];
    l = pushHistoryEntry(l, 'aaa');
    l = pushHistoryEntry(l, 'aaa');      // duplicate of newest -> ignored
    l = pushHistoryEntry(l, '   ');      // blank -> ignored
    l = pushHistoryEntry(l, 'bbb');
    const afterFew = l.map(e => e.prompt);
    let big = [];
    for (let i = 0; i < 30; i++) big = pushHistoryEntry(big, 'p' + i, 20);
    globalThis.__out = { afterFew, newest: big[0].prompt, len: big.length };
    `
  );
  assert.deepEqual(sb.__out.afterFew, ['bbb', 'aaa'], 'newest first, no dup, no blank');
  assert.equal(sb.__out.newest, 'p29', 'newest entry kept');
  assert.equal(sb.__out.len, 20, 'capped at 20');
});

test('projects save / load / delete via localStorage', () => {
  const sb = loadSources(
    FILES,
    stubs(),
    [],
    `
    const projects0 = loadProjects();
    persistProjects({ alpha: { x: 1 }, beta: { y: 2 } });
    const names = Object.keys(loadProjects()).sort();
    const p = loadProjects();
    delete p.alpha;
    persistProjects(p);
    const after = Object.keys(loadProjects());
    globalThis.__out = { empty0: Object.keys(projects0).length, names, after };
    `
  );
  assert.equal(sb.__out.empty0, 0, 'starts empty');
  assert.deepEqual(sb.__out.names, ['alpha', 'beta']);
  assert.deepEqual(sb.__out.after, ['beta'], 'delete removes one');
});

test('recordPromptHistory persists to the history key', () => {
  const sb = loadSources(
    FILES,
    stubs(),
    [],
    `
    recordPromptHistory('first prompt');
    recordPromptHistory('second prompt');
    recordPromptHistory('second prompt'); // dup ignored
    const raw = localStorage.getItem('sunoPromptWizard.history.v1');
    globalThis.__out = { list: JSON.parse(raw).map(e => e.prompt) };
    `
  );
  assert.deepEqual(sb.__out.list, ['second prompt', 'first prompt']);
});
