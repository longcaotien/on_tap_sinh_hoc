// Nạp ngân hàng câu hỏi đã mã hóa (bank.enc.json) và chốt trạng thái cổng.
// - Khóa giải mã chỉ có sau khi Firestore (firestore.rules, secrets/bank) xác nhận tài khoản được phép.
// - Không có khóa thì không có câu hỏi: sửa data-auth trong DevTools không mở được nội dung.
// - Watchdog: nếu ai đó đặt data-auth="ok" khi chưa giải mã kho, trang tự tải lại về màn hình đăng nhập.
(function () {
  'use strict';

  var AAD = new TextEncoder().encode('biomaster11-bank-v1');  // khớp scripts/build-bank.cjs
  var opened = false;   // đã giải mã và nạp thành công trong phiên này
  var pending = null;   // lời hứa đang chạy (tránh nạp song song)

  function bytes(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function looksLikeBank(b) {
    return !!b && Array.isArray(b.topics) && Array.isArray(b.mcq) && Array.isArray(b.tf) && Array.isArray(b.sa) && b.mcq.length > 0;
  }

  function load(keyB64, url) {
    if (opened) return Promise.resolve(window.BIO_BANK);
    if (pending) return pending;
    pending = (async function () {
      if (!window.crypto || !window.crypto.subtle) throw new Error('no-subtle');
      var key = await crypto.subtle.importKey('raw', bytes(keyB64), { name: 'AES-GCM' }, false, ['decrypt']);
      var res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) throw new Error('bank-fetch');
      var enc = await res.json();
      if (!enc || enc.v !== 1 || enc.alg !== 'AES-256-GCM') throw new Error('bank-format');
      // Giải mã thất bại (sai khóa / bị sửa bản mã) sẽ ném lỗi, không nạp gì cả.
      var plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(enc.iv), additionalData: AAD }, key, bytes(enc.ct));
      var s = document.createElement('script');
      s.textContent = new TextDecoder().decode(plain);
      document.head.appendChild(s);   // script nội tuyến chạy đồng bộ khi được gắn vào
      s.remove();
      if (!looksLikeBank(window.BIO_BANK)) throw new Error('bank-shape');
      opened = true;
      window.dispatchEvent(new Event('bio:bank-ready'));
      return window.BIO_BANK;
    })();
    pending.catch(function () { pending = null; });
    return pending;
  }

  // Watchdog chống sửa: data-auth="ok" chỉ hợp lệ khi kho đã được nạp trong phiên này.
  function onAttrChange() {
    var b = document.body;
    if (b && b.getAttribute('data-auth') === 'ok' && !opened) location.reload();
  }
  var mo = new MutationObserver(onAttrChange);
  mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-auth'] });

  window.bioBank = {
    load: load,
    isOpen: function () { return opened; }
  };
})();
