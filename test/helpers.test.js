const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');

// escapeHtml guards the playlist's innerHTML interpolation against payloads that
// can arrive via shared #s= links or JSON import. Lock the behaviour in.
const FILES = ['src/utils/helpers.js'];

test('escapeHtml neutralizes HTML-significant characters', () => {
  const driver = `globalThis.__out = escapeHtml('<img src=x onerror="alert(1)">');`;
  const sb = loadSources(FILES, {}, ['escapeHtml'], driver);
  const out = sb.__out;
  assert.doesNotMatch(out, /<img/, 'angle brackets are escaped');
  assert.ok(out.includes('&lt;img'), 'opening tag is encoded');
  assert.ok(out.includes('&quot;') || out.includes('&#39;'), 'quotes are encoded');
});

test('escapeHtml handles null/undefined/number without throwing', () => {
  const driver = `
    globalThis.__out = [escapeHtml(null), escapeHtml(undefined), escapeHtml(42)];
  `;
  const sb = loadSources(FILES, {}, ['escapeHtml'], driver);
  assert.deepEqual(sb.__out, ['', '', '42']);
});

test('escapeHtml leaves ordinary text (incl. Korean) untouched', () => {
  const driver = `globalThis.__out = escapeHtml('잔잔한 발라드 ballad 2024');`;
  const sb = loadSources(FILES, {}, ['escapeHtml'], driver);
  assert.equal(sb.__out, '잔잔한 발라드 ballad 2024');
});
