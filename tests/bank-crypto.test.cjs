'use strict';
// Kiểm tra kho câu hỏi mã hóa: bản mã không lộ nội dung, giải mã đúng bằng WebCrypto (như trình duyệt),
// sai khóa hoặc bản mã bị sửa thì giải mã thất bại, và trang không còn nạp câu hỏi dạng văn bản thường.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(ROOT, 'scripts', 'build-bank.cjs');
const AAD = new TextEncoder().encode('biomaster11-bank-v1');

const b64 = (buf) => Buffer.from(buf).toString('base64');
const fromB64 = (s) => new Uint8Array(Buffer.from(s, 'base64'));

function build(key, out) {
  return execFileSync(process.execPath, [SCRIPT, out], {
    cwd: ROOT, env: { ...process.env, BANK_KEY: key }, encoding: 'utf8'
  });
}

async function decrypt(enc, keyB64) {
  const key = await crypto.subtle.importKey('raw', fromB64(keyB64), { name: 'AES-GCM' }, false, ['decrypt']);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(enc.iv), additionalData: AAD }, key, fromB64(enc.ct));
  return new TextDecoder().decode(plain);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bank-test-'));
const keyA = b64(Buffer.alloc(32, 7));
const keyB = b64(Buffer.alloc(32, 9));
const outA = path.join(tmp, 'bank.enc.json');
build(keyA, outA);
const enc = JSON.parse(fs.readFileSync(outA, 'utf8'));
const sources = ['questions.js', 'lessons-extra.js'].map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n');

test('bản mã không chứa nội dung câu hỏi và có định dạng đúng', () => {
  assert.equal(enc.v, 1);
  assert.equal(enc.alg, 'AES-256-GCM');
  const raw = fs.readFileSync(outA, 'utf8');
  assert.ok(!raw.includes('originalMCQData'));
  assert.ok(!raw.includes('QUESTION_TOPICS'));
  const probe = sources.match(/question:\s*'([^']{30,})'/) || sources.match(/question:\s*"([^"]{30,})"/);
  if (probe) assert.ok(!raw.includes(probe[1].slice(0, 30)), 'câu hỏi lộ trong bản mã');
});

test('giải mã đúng khóa trả về đúng mã nguồn ngân hàng', async () => {
  assert.equal(await decrypt(enc, keyA), sources);
});

test('sai khóa hoặc bản mã bị sửa đều bị từ chối', async () => {
  await assert.rejects(decrypt(enc, keyB));
  const tampered = { ...enc, ct: Buffer.from(enc.ct, 'base64').map((x, i, a) => (i === a.length - 1 ? x ^ 1 : x)).toString('base64') };
  await assert.rejects(decrypt(tampered, keyA));
});

test('build từ chối khi thiếu hoặc sai BANK_KEY', () => {
  assert.throws(() => build('', path.join(tmp, 'x.json')), /BANK_KEY/);
  assert.throws(() => build(b64(Buffer.alloc(16)), path.join(tmp, 'y.json')), /BANK_KEY/);
});

test('trang và workflow không còn đưa câu hỏi dạng văn bản thường lên Pages', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const admin = fs.readFileSync(path.join(ROOT, 'admin.html'), 'utf8');
  const wf = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'static.yml'), 'utf8');
  for (const src of [html, admin]) {
    assert.ok(!/src="questions\.js/.test(src));
    assert.ok(!/src="lessons-extra\.js/.test(src));
    assert.ok(/bank-loader\.js/.test(src));
  }
  assert.ok(!/cp .*questions\.js/.test(wf));
  assert.ok(/build-bank\.cjs/.test(wf));
});

test('cổng không còn mở khi thiếu cấu hình và không đặt data-auth="ok" trực tiếp', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(!/dataset\.auth = 'ok'/.test(html));
  const gate = fs.readFileSync(path.join(ROOT, 'auth-gate.js'), 'utf8');
  assert.ok(/await openVault\(\)/.test(gate));
});

test('khởi chạy trang không tham chiếu trực tiếp hàm trong kho câu hỏi (kho chưa mở lúc đó)', () => {
  // Trước đây DIAGRAMS = { grasshopper: getGrasshopperExperimentSVG } làm script ném ReferenceError,
  // khiến listener khởi động không được đăng ký và các thẻ chủ đề không hiện.
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(!/:\s*get[A-Za-z0-9]+SVG\s*[,}\n]/.test(html), 'còn tham chiếu trực tiếp tới hàm vẽ của kho câu hỏi');
  assert.ok(/grasshopper:\s*'getGrasshopperExperimentSVG'/.test(html), 'DIAGRAMS phải lưu tên hàm dạng chuỗi');
  assert.ok(/window\[name\]/.test(html), 'diagramFor phải tra hàm lúc gọi');
});
