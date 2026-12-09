const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('the 5-lesson bank exposes all 136 study/practice questions', () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(require.resolve('../questions.js'), 'utf8') +
    fs.readFileSync(require.resolve('../lessons-extra.js'), 'utf8') +
    ';globalThis.bank=[...originalMCQData,...originalTFData,...originalSAData];', ctx);
  const bank = ctx.bank;
  assert.equal(bank.length, 136);
  assert.equal(bank.filter(q => q.topic === 'b4').length, 29);
  assert.equal(bank.filter(q => q.topic === 'b6').length, 25);
  assert.equal(bank.filter(q => q.topic === 'b8').length, 25);
  assert.equal(bank.filter(q => q.topic === 'b9').length, 26);
  assert.equal(bank.filter(q => q.topic === 'b10').length, 31);
  assert.equal(new Set(bank.map(q => q.uid)).size, 136);
});
