const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('51 public study/practice questions remain available after removing the separate exam', () => {
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(require.resolve('../questions.js'), 'utf8') +
    ';globalThis.bank=[...originalMCQData,...originalTFData,...originalSAData];', ctx);
  const bank = ctx.bank;
  assert.equal(bank.length, 51);
  assert.equal(bank.filter(q => q.topic === 'b9').length, 26);
  assert.equal(bank.filter(q => q.topic === 'b8').length, 25);
  assert.equal(new Set(bank.map(q => q.uid)).size, 51);
});
