const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

// Nạp features.js với DOM giả để kiểm tra bảng thông báo "câu hỏi đã sửa".
function load(store = {}) {
  const made = {};
  const el = (id) => ({ id, hidden: true, style: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, appendChild() {}, addEventListener() {}, focus() {},
    querySelector(sel) { return (made[sel] = made[sel] || el(sel)); }, querySelectorAll: () => [], set innerHTML(v) { this.html = v; }, get innerHTML() { return this.html || ''; }, set textContent(v) { this.text = v; }, get textContent() { return this.text || ''; } });
  const win = { addEventListener() {}, scrollTo() {} };
  const document = { readyState: 'complete', body: el('body'), head: el('head'), createElement: () => el('x'), getElementById: () => el('g'), querySelectorAll: () => [], addEventListener() {}, documentElement: el('html') };
  const localStorage = { getItem: k => (k in store ? store[k] : null), setItem(k, v) { store[k] = String(v); }, removeItem(k) { delete store[k]; } };
  const ctx = { window: win, document, localStorage, console, Date, Math, JSON, Object, Array, String, Number, RegExp, setTimeout: () => 0, clearTimeout() {}, setInterval() {}, clearInterval() {}, Promise };
  win.window = win; win.document = document; win.localStorage = localStorage;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(require.resolve('../features.js'), 'utf8'), ctx);
  return { fx: win.bioFx, made, store };
}

test('bảng thông báo liệt kê đủ các câu đã sửa', () => {
  const { fx, made, store } = load();
  assert.equal(fx.notice.changed.length, 5);
  assert.equal(fx.notice.edited.length, 3);
  fx.openNotice();
  const html = made['#fx-modal-body'].html;
  for (const c of [...fx.notice.changed, ...fx.notice.edited]) assert.ok(html.includes(c.at), c.at);
  assert.equal(store.bm_notice_seen, undefined, 'mở bảng chưa được coi là đã đọc');
});

test('chỉ khi bấm "Đã đọc" mới ghi nhớ để không hiện lại', () => {
  const { fx, store } = load();
  fx.openNotice();
  assert.equal(store.bm_notice_seen, undefined);
  fx.confirmNotice();
  assert.equal(store.bm_notice_seen, fx.notice.id);
});

test('nút trong bảng là "Đã đọc" và không phải nút đóng thường', () => {
  const { fx, made } = load();
  fx.openNotice();
  assert.match(made['#fx-modal-body'].html, /data-fx="notice-read"[^>]*>[^<]*<i[^>]*><\/i> Đã đọc/);
});

test('mỗi mục đổi đáp án có đáp án cũ khác đáp án mới và có lí do', () => {
  const { fx } = load();
  for (const c of fx.notice.changed) {
    assert.ok(['Đúng', 'Sai'].includes(c.from) && ['Đúng', 'Sai'].includes(c.to));
    assert.notEqual(c.from, c.to);
    assert.ok(c.why && c.what);
  }
});

test('nút chuông có trong thanh đầu trang', () => {
  const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  assert.match(html, /id="nav-notice"[^>]*bioFx\.openNotice\(\)/);
  assert.match(html, /data-notice-dot/);
});
