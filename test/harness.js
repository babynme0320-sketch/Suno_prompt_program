// Test harness for the global-script app: loads selected src files into a fresh
// VM context together with caller-provided stubs, so the real functions can be
// exercised headlessly (no browser). Returns the populated sandbox.
//
// Note: in a vm script, top-level `const`/`let` bindings are lexically scoped
// and do NOT attach to the context global, so callers list the names they need
// in `expose`; an epilogue copies those bindings onto globalThis (the sandbox).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

/**
 * @param {string[]} files   src paths relative to project root, in load order
 * @param {object}   stubs   globals to seed before the source runs (DOM, etc.)
 * @param {string[]} expose  top-level identifiers to surface on the sandbox
 * @returns {object} the VM sandbox after running the sources
 */
function loadSources(files, stubs = {}, expose = [], inline = '') {
  const sandbox = Object.assign({ console }, stubs);
  vm.createContext(sandbox);
  let src = files.map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
  if (inline) src += '\n' + inline;
  if (expose.length) {
    src +=
      '\n;' +
      expose
        .map((n) => `try{ globalThis.${n} = ${n}; }catch(e){ globalThis.${n} = undefined; }`)
        .join('\n');
  }
  vm.runInContext(src, sandbox, { filename: 'bundle.js' });
  return sandbox;
}

module.exports = { loadSources, ROOT };
