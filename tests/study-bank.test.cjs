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

test('Bài 10 câu 12 trắc nghiệm có đáp án B: 2 giải thích đúng', () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(require.resolve('../questions.js'), 'utf8') +
    fs.readFileSync(require.resolve('../lessons-extra.js'), 'utf8') +
    ';globalThis.question = originalMCQData.find(q => q.uid === "b10_mcq_12");', ctx);
  assert.equal(ctx.question.options[ctx.question.correct], '2');
  assert.equal(ctx.question.correct, 1);
  assert.match(ctx.question.explanation, /2 giải thích đúng.*I và II/);
});

test('Bài 9 câu 4 ý a được sửa thành nhận định đúng về hô hấp ở chim', () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(require.resolve('../questions.js'), 'utf8') +
    ';globalThis.question = originalTFData.find(q => q.uid === "b9_tf_4");', ctx);
  const statement = ctx.question.statements.find(s => s.label === 'a');
  assert.equal(statement.isTrue, true);
  assert.match(statement.text, /đi một chiều.*xuyên ngang/);
  assert.match(statement.explanation, /Đúng/);
});

test('Bài 8 câu 4 ý c có đáp án Đúng và lời giải phù hợp', () => {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(require.resolve('../questions.js'), 'utf8') +
    ';globalThis.question = originalTFData.find(q => q.uid === "b8_tf_4");', ctx);
  const statement = ctx.question.statements.find(s => s.label === 'c');
  assert.equal(statement.isTrue, true);
  assert.match(statement.explanation, /Đúng/);
  assert.match(statement.explanation, /15\s*–\s*20%/);
  assert.doesNotMatch(statement.explanation, /20\s*–\s*25%/);
});
