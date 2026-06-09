const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');

// Regression guard for P0-1: every genre must map to a real lyric style, and
// that style must have a template for every lyric theme (no dead/unreachable
// templates, no missing combinations).
test('every genre maps to a style that exists for all themes (KO + EN)', () => {
  const sb = loadSources(
    ['src/data/genres.js', 'src/data/lyrics-database.js', 'src/data/lyrics-templates.js', 'src/features/lyrics.js'],
    {},
    ['GENRE_DATABASE', 'LYRICS_DATABASE', 'LYRICS_STYLE_TEMPLATES', 'LYRICS_STYLE_TEMPLATES_EN', 'getGenreLyricStyle']
  );

  const themes = Object.keys(sb.LYRICS_DATABASE);
  for (const genre of Object.keys(sb.GENRE_DATABASE)) {
    const style = sb.getGenreLyricStyle(genre);
    assert.ok(sb.LYRICS_STYLE_TEMPLATES[style], `${genre} -> KO style "${style}" exists`);
    assert.ok(sb.LYRICS_STYLE_TEMPLATES_EN[style], `${genre} -> EN style "${style}" exists`);
    for (const theme of themes) {
      assert.ok(sb.LYRICS_STYLE_TEMPLATES[style][theme], `KO ${style}/${theme} present`);
      assert.ok(sb.LYRICS_STYLE_TEMPLATES_EN[style][theme], `EN ${style}/${theme} present`);
    }
  }
});

test('all six lyric styles are reachable from some genre (no dead templates)', () => {
  const sb = loadSources(
    ['src/data/genres.js', 'src/features/lyrics.js'],
    {},
    ['GENRE_DATABASE', 'getGenreLyricStyle']
  );
  const reached = new Set(
    Object.keys(sb.GENRE_DATABASE).map((g) => sb.getGenreLyricStyle(g))
  );
  for (const style of ['poetic', 'groovy', 'catchy', 'powerful', 'smoky', 'traditional']) {
    assert.ok(reached.has(style), `style "${style}" is reachable`);
  }
});
