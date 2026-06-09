const { test } = require('node:test');
const assert = require('node:assert');
const { loadSources } = require('./harness');
const { makeStubs, elementStub } = require('./stubs');

// excludeChips stub whose chips expose their active state for assertions.
function chipStubs() {
  const chips = ['rap', 'autotune', 'lo-fi'].map((ex) => {
    let on = false;
    return {
      dataset: { ex },
      classList: {
        toggle: (c, v) => {
          on = v === undefined ? !on : v;
        },
      },
      _on: () => on,
    };
  });
  return { chips, container: { querySelectorAll: () => chips } };
}

test('toggle add/remove keeps the comma list and chip highlight in sync', () => {
  const { chips, container } = chipStubs();
  const sb = loadSources(
    ['src/features/exclude.js'],
    makeStubs({ excludeChips: container, syncExcludeChips: undefined }),
    [],
    `
      toggleExcludeChip('rap');
      const afterAdd = excludeInput.value;
      toggleExcludeChip('autotune');
      const afterTwo = excludeInput.value;
      toggleExcludeChip('rap'); // remove
      const afterRemove = excludeInput.value;
      excludeInput.value = 'RAP'; toggleExcludeChip('rap'); // case-insensitive remove
      const afterCase = excludeInput.value;
      globalThis.__out = { afterAdd, afterTwo, afterRemove, afterCase };
    `
  );
  assert.equal(sb.__out.afterAdd, 'rap');
  assert.equal(sb.__out.afterTwo, 'rap, autotune');
  assert.equal(sb.__out.afterRemove, 'autotune');
  assert.equal(sb.__out.afterCase, '');
});

test('syncExcludeChips highlights chips present in the input', () => {
  const { chips, container } = chipStubs();
  const sb = loadSources(
    ['src/features/exclude.js'],
    makeStubs({ excludeChips: container, syncExcludeChips: undefined }),
    [],
    `excludeInput.value = 'lo-fi, rap'; syncExcludeChips();`
  );
  assert.equal(chips[0]._on(), true, 'rap active');
  assert.equal(chips[1]._on(), false, 'autotune inactive');
  assert.equal(chips[2]._on(), true, 'lo-fi active');
});
