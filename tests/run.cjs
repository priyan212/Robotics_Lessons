// Run the lesson code with a minimal DOM. No browser or packages required.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = read('../index.html');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 1, 'Expected one inline course script');

function element() {
  return {
    open: false, style: { setProperty() {} }, dataset: {},
    classList: { add() {}, remove() {}, toggle() {} },
    firstElementChild: { setAttribute() {} }, firstChild: { style: {} },
    setAttribute() {}, addEventListener() {}, insertAdjacentHTML() {},
    showModal() { this.open = true; },
    close() { this.open = false; },
    querySelector: element, querySelectorAll: options,
    scrollIntoView() {}, textContent: '', innerHTML: ''
  };
}

const options = () => [element(), element(), element()];
const nodes = new Map();
function find(key) {
  if (!nodes.has(key)) nodes.set(key, element());
  return nodes.get(key);
}

const context = vm.createContext({
  assert, console, performance, clearTimeout, setTimeout,
  window: { addEventListener() {}, scrollTo() {} },
  location: { hash: '' }, innerWidth: 1366,
  document: {
    getElementById: find, querySelector: find, querySelectorAll: options,
    body: element(), addEventListener() {}
  },
  localStorage: { setItem() {}, getItem() {} },
  cancelAnimationFrame() {}, requestAnimationFrame: () => 1
});
vm.runInContext(scripts[0][1], context, { filename: 'index.html' });
vm.runInContext(read('course.js'), context, { filename: 'tests/course.js' });
