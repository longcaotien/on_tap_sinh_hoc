const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

// Nạp features.js với DOM giả tối thiểu để kiểm tra phạm vi "Ôn tập câu sai" theo bài.
function load(wrongIds) {
  const store = { bm_progress_guest: JSON.stringify({ wrong: wrongIds }) };
  const el = () => ({ hidden: true, style: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, appendChild() {}, addEventListener() {}, querySelector: () => el(), querySelectorAll: () => [], set innerHTML(v) { this.html = v; }, set textContent(v) { this.text = v; } });
  const calls = { startTopic: [], modal: [] };
  const win = { addEventListener() {}, startTopic: (t, m) => calls.startTopic.push([t, m]), clearAnswers() {}, scrollTo() {} };
  const document = { readyState: 'complete', body: el(), createElement: el, getElementById: () => el(), querySelectorAll: () => [], addEventListener() {}, documentElement: el() };
  const localStorage = { getItem: k => (k in store ? store[k] : null), setItem(k, v) { store[k] = String(v); }, removeItem(k) { delete store[k]; } };
  const ctx = { window: win, document, localStorage, console, Date, Math, JSON, Object, Array, String, Number, RegExp, setTimeout, clearTimeout, setInterval() {}, clearInterval() {}, Promise };
  win.window = win; win.document = document; win.localStorage = localStorage;
  vm.createContext(ctx);
  let src = fs.readFileSync(require.resolve('../features.js'), 'utf8');
  vm.runInContext(src, ctx);
  return { fx: win.bioFx, calls };
}

const wrong = ['b4_mcq_1', 'b4_tf_2', 'b8_mcq_3', 'b9_sa_1', 'b10_mcq_5'];

test('đếm câu sai theo từng bài, không gộp bài khác', () => {
  const { fx } = load(wrong);
  assert.equal(fx.wrongCount('all'), 5);
  assert.equal(fx.wrongCount('b4'), 2);
  assert.equal(fx.wrongCount('b8'), 1);
  assert.equal(fx.wrongCount('b10'), 1);   // b10 không bị nhầm với b1…
  assert.equal(fx.wrongCount('b6'), 0);
});

test('snapshotReview theo bài chỉ giữ câu sai của bài đó', () => {
  const { fx } = load(wrong);
  fx.snapshotReview('b4');
  assert.equal(fx.reviewScope(), 'b4');
  assert.equal(fx.inReview('b4_mcq_1'), true);
  assert.equal(fx.inReview('b4_tf_2'), true);
  assert.equal(fx.inReview('b8_mcq_3'), false);
  fx.snapshotReview('all');
  assert.equal(fx.inReview('b8_mcq_3'), true);
  fx.snapshotReview('wrong');            // mã không phải bài => tất cả
  assert.equal(fx.reviewScope(), 'all');
});

test('startReview(bài) mở bộ lọc câu sai với đúng phạm vi', () => {
  const { fx, calls } = load(wrong);
  fx.startReview('b8');
  assert.deepEqual(calls.startTopic, [['wrong', 'practice']]);
  assert.equal(fx.reviewScope(), 'b8');
  assert.equal(fx.inReview('b4_mcq_1'), false);
  assert.equal(fx.inReview('b8_mcq_3'), true);
});
