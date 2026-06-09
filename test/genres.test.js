const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');

const CATS = [
  'subgenres',
  'vocals',
  'vocalTextures',
  'tempos',
  'rhythmBeats',
  'instruments',
  'moods',
  'productionEra',
];

test('every genre has complete, well-formed category data', () => {
  const sb = loadSources(['src/data/genres.js'], {}, ['GENRE_DATABASE']);
  const db = sb.GENRE_DATABASE;
  assert.ok(db && typeof db === 'object', 'GENRE_DATABASE exists');

  for (const [key, data] of Object.entries(db)) {
    assert.ok(typeof data.name === 'string' && data.name, `${key}.name`);
    assert.ok(typeof data.engTag === 'string' && data.engTag, `${key}.engTag`);
    for (const c of CATS) {
      assert.ok(Array.isArray(data[c]) && data[c].length > 0, `${key}.${c} non-empty`);
      for (const it of data[c]) {
        assert.ok(
          it && typeof it.name === 'string' && typeof it.eng === 'string',
          `${key}.${c} item has name+eng`
        );
      }
    }
    assert.ok(
      data.tempos.every((t) => /\d/.test(t.eng)),
      `${key}.tempos every eng carries a bpm digit (synth needs it)`
    );
  }
});

test('the newly added genres are present', () => {
  const sb = loadSources(['src/data/genres.js'], {}, ['GENRE_DATABASE']);
  for (const g of ['kpop', 'classical', 'ambient']) {
    assert.ok(sb.GENRE_DATABASE[g], `${g} present`);
  }
});
