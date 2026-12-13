const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

// Nạp features.js với DOM giả để kiểm tra bảng thông báo "câu hỏi đã sửa".
function load(store = {}, options = {}) {
  const made = {};
  const el = (id) => ({ id, hidden: true, dataset: {}, style: {}, listeners: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, appendChild() {},
    addEventListener(type, cb) { this.listeners[type] = cb; }, focus() {},
    querySelector(sel) { return (made[sel] = made[sel] || el(sel)); }, querySelectorAll: () => [], set innerHTML(v) { this.html = v; }, get innerHTML() { return this.html || ''; }, set textContent(v) { this.text = v; }, get textContent() { return this.text || ''; } });
  const listeners = {};
  const win = { addEventListener(type, cb) { (listeners[type] ||= []).push(cb); }, scrollTo() {} };
  if (options.bankOpen) win.bioBank = { isOpen: () => true };
  const body = el('body');
  body.dataset.auth = options.auth || 'gate';
  body.appendChild = child => { if (child.id === 'fx-modal') made.modal = child; };
  const dot = el('dot');
  const document = { readyState: 'complete', body, head: el('head'), createElement: () => el('x'), getElementById: () => el('g'), querySelectorAll: sel => sel === '[data-notice-dot]' ? [dot] : [], addEventListener() {}, documentElement: el('html') };
  const localStorage = { getItem: k => (k in store ? store[k] : null), setItem(k, v) { store[k] = String(v); }, removeItem(k) { delete store[k]; } };
  const ctx = { window: win, document, localStorage, console, Date, Math, JSON, Object, Array, String, Number, RegExp, setTimeout: () => 0, clearTimeout() {}, setInterval() {}, clearInterval() {}, Promise };
  win.window = win; win.document = document; win.localStorage = localStorage;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(require.resolve('../features.js'), 'utf8'), ctx);
  return { fx: win.bioFx, made, store, dot, dispatch: type => (listeners[type] || []).forEach(cb => cb()) };
}

test('bảng thông báo liệt kê đủ các câu đã sửa', () => {
  const { fx, made, store } = load();
  assert.equal(fx.notice.changed.length, 6);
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
    assert.ok(c.from && c.to);
    assert.notEqual(c.from, c.to);
    assert.ok(c.why && c.what);
  }
});

test('thông báo thêm Bài 10 câu 12 đổi đáp án từ B sang C và hiện lại với người đã đọc bản cũ', () => {
  const oldNoticeId = '2026-12-13-sua-cau-hoi-b8-c4c';
  const page = load({ bm_notice_seen: oldNoticeId });
  const correction = page.fx.notice.changed.find(c => c.at === 'Bài 10 · Trắc nghiệm câu 12');
  assert.equal(correction.from, 'B');
  assert.equal(correction.to, 'C');
  assert.match(correction.why, /C \(3 giải thích\).*I, II và III/);
  assert.notEqual(page.fx.notice.id, oldNoticeId);
  page.dispatch('bio:app-ready');
  assert.equal(page.made.modal.hidden, false);
  const html = page.made['#fx-modal-body'].html;
  assert.ok(html.includes('Bài 10 · Trắc nghiệm câu 12'));
  assert.ok(html.includes('>B</span>'));
  assert.ok(html.includes('>C</span>'));
});

test('nút chuông có trong thanh đầu trang', () => {
  const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  assert.match(html, /id="nav-notice"[^>]*bioFx\.openNotice\(\)/);
  assert.match(html, /data-notice-dot/);
});

test('chỉ tự mở khi vào trang, không mở khi kho vừa giải mã hoặc còn bảo trì', () => {
  const page = load();
  page.dispatch('bio:bank-ready');
  assert.equal(page.made.modal, undefined);
  assert.equal(page.dot.hidden, false);
  page.dispatch('bio:app-ready');
  assert.equal(page.made.modal.hidden, false);
  assert.equal(page.store.bm_notice_seen, undefined);
});

test('đóng bằng dấu X không ghi đã đọc và thông báo hiện lại lần vào tiếp theo', () => {
  const store = {};
  const first = load(store);
  first.dispatch('bio:app-ready');
  first.made['#fx-modal-close'].listeners.click();
  assert.equal(first.made.modal.hidden, true);
  assert.equal(store.bm_notice_seen, undefined);
  const next = load(store);
  next.dispatch('bio:app-ready');
  assert.equal(next.made.modal.hidden, false);
});

test('bấm nút Đã đọc lưu trạng thái, lần sau không tự mở nhưng vẫn xem lại được', () => {
  const store = {};
  const first = load(store);
  first.dispatch('bio:app-ready');
  const button = { getAttribute: () => 'notice-read' };
  first.made['#fx-modal-body'].listeners.click({ target: { closest: () => button } });
  assert.equal(store.bm_notice_seen, first.fx.notice.id);
  assert.equal(first.made.modal.hidden, true);
  assert.equal(first.dot.hidden, true);
  const next = load(store);
  next.dispatch('bio:app-ready');
  assert.equal(next.made.modal, undefined);
  assert.equal(next.dot.hidden, true);
  next.fx.openNotice();
  assert.equal(next.made.modal.hidden, false);
});

test('thông báo mới hoặc mã tính năng nạp muộn vẫn được tự mở', () => {
  const page = load({ bm_notice_seen: 'thong-bao-cu' }, { auth: 'ok', bankOpen: true });
  assert.equal(page.made.modal.hidden, false);
  assert.equal(page.dot.hidden, false);
  const waiting = load({}, { auth: 'maintenance', bankOpen: true });
  assert.equal(waiting.made.modal, undefined);
  waiting.dispatch('bio:app-ready');
  assert.equal(waiting.made.modal.hidden, false);
});

test('cổng chỉ báo vào trang sau khi mở khóa thành công và không báo lại khi cập nhật hồ sơ', async () => {
  const source = fs.readFileSync(require.resolve('../auth-gate.js'), 'utf8');
  const unlockCode = source.slice(source.indexOf('async function unlock(user)'), source.indexOf('\nfunction lock(user)'));
  const events = [];
  const nodes = {};
  const ctx = {
    document: { body: { dataset: { auth: 'pending' } } },
    window: { dispatchEvent: event => events.push(event.type) },
    Event: class { constructor(type) { this.type = type; } },
    maintenance: false, restore: null,
    openVault: async () => {}, showMaintenance() {}, showError(e) { throw e; },
    setCloud() {}, startRecheck() {},
    $: id => (nodes[id] ||= { style: {} })
  };
  vm.createContext(ctx);
  const unlock = vm.runInContext(unlockCode + '\nunlock;', ctx);
  const user = { uid: '1', displayName: 'Học sinh', email: 'student@example.com' };
  await unlock(user);
  assert.equal(ctx.document.body.dataset.auth, 'ok');
  assert.deepEqual(events, ['bio:app-ready']);
  await unlock(user);
  assert.deepEqual(events, ['bio:app-ready']);
  ctx.document.body.dataset.auth = 'maintenance';
  ctx.maintenance = true;
  await unlock(user);
  assert.deepEqual(events, ['bio:app-ready']);
  ctx.maintenance = false;
  await unlock(user);
  assert.deepEqual(events, ['bio:app-ready', 'bio:app-ready']);
});

test('thông báo sửa Bài 8 câu 4 ý c từ Sai thành Đúng và hiện lại với người đã đọc bản cũ', () => {
  const page = load({ bm_notice_seen: '2026-12-13-sua-cau-hoi' });
  const correction = page.fx.notice.changed.find(c => c.at === 'Bài 8 · Đúng/Sai câu 4 · ý c');
  assert.equal(correction.from, 'Sai');
  assert.equal(correction.to, 'Đúng');
  assert.match(correction.why, /15\s*–\s*20%/);
  page.dispatch('bio:app-ready');
  assert.equal(page.made.modal.hidden, false);
});
