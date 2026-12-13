// Cổng đăng nhập Google cho trang làm bài.
// Được index.html nạp khi firebase-config.js đã điền đủ.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, onAuthStateChanged, signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore, doc, getDoc, getDocs, setDoc, updateDoc, onSnapshot, serverTimestamp, increment,
  collection, query, orderBy, limit
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const app = initializeApp(window.BIO_FIREBASE);
const auth = getAuth(app);
const db = getFirestore(app);

const $ = (id) => document.getElementById(id);
const panels = ['loading', 'login', 'blocked', 'notallowed', 'error', 'maintenance'];

function showPanel(name) {
  panels.forEach((p) => { $('gate-' + p).hidden = p !== name; });
}
function showError(text) {
  restore = () => showError(text);
  if (maintenance) return;
  $('gate-error-text').textContent = text;
  document.body.dataset.auth = 'gate';
  showPanel('error');
}
function adminEmail() { return (window.BIO_ADMIN_EMAIL || '').toLowerCase(); }

// Quản lý có thể mở trang cho MỌI email (settings/site.openAccess = true).
// null = chưa biết, sẽ đọc từ Firestore ở lần kiểm tra đầu tiên.
let openAccess = null;
async function isOpenAccess() {
  if (openAccess !== null) return openAccess;
  try {
    const s = await getDoc(doc(db, 'settings', 'site'));
    openAccess = s.exists() && s.data().openAccess === true;
  } catch (e) {
    openAccess = false;   // chưa đọc được (rules cũ): giữ cách kiểm tra danh sách
  }
  return openAccess;
}

// Chỉ email có trong danh sách allowlist (hoặc email quản lý) mới được vào trang.
// Khi quản lý bật "cho phép tất cả email" thì mọi tài khoản Google đều vào được.
async function isEmailAllowed(user) {
  const email = (user.email || '').toLowerCase();
  if (!email) return false;
  if (email === adminEmail()) return true;
  if (await isOpenAccess()) return true;
  const snap = await getDoc(doc(db, 'allowlist', email));
  return snap.exists();
}

function showNotAllowed(user, reason) {
  restore = () => showNotAllowed(user, reason);
  if (maintenance) return;
  if (window.bioUserMenu) window.bioUserMenu.close();
  $('user-chip').style.display = 'none';
  $('gate-notallowed-email').textContent = user.email || '';
  $('gate-notallowed-text').textContent = reason || 'Email này chưa có trong danh sách được phép vào trang.';
  setCloud(null);
  document.body.dataset.auth = 'gate';
  showPanel('notallowed');
}

function friendlyError(e) {
  switch (e && e.code) {
    case 'auth/unauthorized-domain':
      return 'Tên miền này chưa được cho phép. Quản trị viên cần thêm nó vào Authentication → Settings → Authorized domains trong Firebase.';
    case 'auth/operation-not-supported-in-this-environment':
      return 'Trình duyệt trong ứng dụng không hỗ trợ đăng nhập Google. Hãy mở trang bằng Chrome hoặc Safari rồi đăng nhập lại.';
    case 'auth/network-request-failed':
      return 'Mất kết nối mạng. Kiểm tra mạng rồi thử lại.';
    case 'permission-denied':
      return 'Không ghi được dữ liệu người dùng. Quản trị viên cần kiểm tra lại firestore.rules.';
    default:
      return 'Có lỗi khi đăng nhập' + (e && e.code ? ' (' + e.code + ')' : '') + '. Hãy tải lại trang và thử lại.';
  }
}

// Giữ nút Google ẩn trong webview: redirect/popup ở đây thường bị nhà cung cấp chặn.
// inapp-browser.js hiển thị cách chuyển qua trình duyệt ngoài trước khi Firebase tải.
if (window.bioInApp?.active) $('gate-login-btn').hidden = true;

const loginBtn = $('gate-login-btn');
loginBtn.addEventListener('click', async () => {
  if (window.bioInApp?.active) return;
  loginBtn.disabled = true;
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
      try { await signInWithRedirect(auth, provider); return; } catch (e2) { e = e2; }
    }
    if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
      showError(friendlyError(e));
    }
  }
  loginBtn.disabled = false;
});

function signOutAndReset() { return signOut(auth); }
$('gate-blocked-out').addEventListener('click', signOutAndReset);
$('gate-notallowed-out').addEventListener('click', signOutAndReset);

// Menu tài khoản nằm trong index.html; ở đây chỉ nhận lệnh đăng xuất từ menu đó
window.addEventListener('bio:signout', signOutAndReset);

const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* bỏ qua */ }
  }
};

let unsubProfile = null;
let unsubAllow = null;

// Cầu nối cho features.js: lưu câu sai, lịch sử làm bài và điểm bảng xếp hạng lên Firestore
function setCloud(user) {
  if (!user) {
    if (!window.bioCloud) return;
    window.bioCloud = null;
    window.dispatchEvent(new Event('bio:user'));
    return;
  }
  if (window.bioCloud && window.bioCloud.uid === user.uid) return;
  const progressRef = doc(db, 'progress', user.uid);
  const scoreRef = doc(db, 'secureScores', user.uid);
  window.bioCloud = {
    uid: user.uid,
    async loadProgress() {
      const [p, s] = await Promise.all([getDoc(progressRef), getDoc(scoreRef)]);
      return { progress: p.exists() ? p.data() : null, score: s.exists() ? s.data() : null };
    },
    saveProgress(data) {
      return setDoc(progressRef, { wrong: data.wrong, history: data.history, ts: data.ts, updatedAt: serverTimestamp() });
    },
    // Chỉ gửi trạng thái/tiến độ tổng quát; không gửi đáp án hoặc hình ảnh màn hình.
    savePresence(data) {
      return setDoc(doc(db, 'presence', user.uid), {
        ...data,
        name: (user.displayName || '').slice(0, 80),
        email: user.email || '',
        photoURL: user.photoURL || '',
        ts: serverTimestamp()
      });
    },
    async loadLeaderboard() {
      const snap = await getDocs(query(collection(db, 'secureScores'), orderBy('best', 'desc'), limit(50)));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }
  };
  window.dispatchEvent(new Event('bio:user'));
}

// ---------- Chế độ bảo trì (quản lý bật/tắt ở admin.html) ----------
let maintenance = false;
let restore = null;   // vẽ lại trạng thái bình thường khi hết bảo trì

function showMaintenance() {
  document.body.dataset.auth = 'maintenance';
  if (window.bioUserMenu) window.bioUserMenu.close();
  $('user-chip').style.display = 'none';
  setCloud(null);   // ngừng ghi dữ liệu trong lúc bảo trì
  showPanel('maintenance');
}

onSnapshot(
  doc(db, 'settings', 'site'),
  (s) => {
    const d = s.data() || {};
    const was = maintenance;
    maintenance = d.maintenance === true;
    const wasOpen = openAccess;
    openAccess = d.openAccess === true;
    $('gate-maintenance-text').textContent = (typeof d.message === 'string' && d.message.trim())
      ? d.message.trim().slice(0, 300)
      : 'Người quản lý đang tạm đóng trang để cập nhật. Vui lòng quay lại sau.';
    // Quản lý đóng/mở bảng xếp hạng: báo cho features.js
    window.bioSite = { leaderboardOff: d.leaderboard === false };
    window.dispatchEvent(new Event('bio:site'));
    if (maintenance) showMaintenance();
    else if (was && restore) restore();
    // Vừa bật "cho phép tất cả email": người đang bị chặn ở màn hình chờ vào lại được ngay
    else if (!wasOpen && openAccess && auth.currentUser && document.body.dataset.auth === 'gate') location.reload();
  },
  () => { /* chưa cập nhật firestore.rules hoặc mất mạng: coi như không bảo trì */ }
);

// ---------- Kho câu hỏi được mã hóa ----------
// Khóa giải mã nằm ở secrets/bank. firestore.rules chỉ cho đọc khi tài khoản được phép và không bị chặn,
// nên không có quyền thì không có câu hỏi, dù data-auth bị sửa trong DevTools.
async function openVault() {
  if (window.bioBank && window.bioBank.isOpen()) return;
  const snap = await getDoc(doc(db, 'secrets', 'bank'));
  const key = snap.exists() ? snap.data().key : null;
  if (typeof key !== 'string' || !key) throw new Error('bank-key-missing');
  await window.bioBank.load(key, 'bank.enc.json');
}

function vaultErrorText(e) {
  if (e && e.code === 'permission-denied') return 'Chưa mở được nội dung bài học: tài khoản này chưa được cấp quyền đọc. Quản trị viên cần Publish firestore.rules mới.';
  if (e && e.message === 'bank-key-missing') return 'Quản trị viên chưa cài khóa bài học (secrets/bank). Xem FIREBASE_SETUP.md, mục khóa bài học.';
  if (e && e.code === 'auth/network-request-failed') return friendlyError(e);
  return 'Không tải được nội dung bài học. Tải lại trang rồi thử lại.';
}

// Kiểm tra lại quyền định kỳ (không chỉ lúc đăng nhập): bị chặn hoặc bị thu quyền thì tải lại để bị đưa ra.
let recheckTimer = null;
function startRecheck(user) {
  if (recheckTimer) return;
  const run = async () => {
    const u = auth.currentUser;
    if (!u || u.uid !== user.uid) return;
    try {
      if (!(await isEmailAllowed(u))) { location.reload(); return; }
      const s = await getDoc(doc(db, 'users', u.uid));
      if (s.exists() && s.data().blocked === true) location.reload();
    } catch (e) { /* mất mạng: thử lại ở lần sau */ }
  };
  recheckTimer = setInterval(run, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') run(); });
}

async function unlock(user) {
  restore = () => unlock(user);
  if (maintenance) { showMaintenance(); return; }
  try {
    await openVault();
  } catch (e) {
    showError(vaultErrorText(e));
    return;
  }
  if (maintenance) { showMaintenance(); return; }
  const wasUnlocked = document.body.dataset.auth === 'ok';
  document.body.dataset.auth = 'ok';
  const label = user.displayName || user.email || 'Tài khoản';
  $('user-chip-name').textContent = label;
  $('user-chip-email').textContent = user.email || '';
  $('user-chip-initial').textContent = label.trim().charAt(0).toUpperCase();
  if (window.bioUserMenu) window.bioUserMenu.close();
  $('user-chip').style.display = 'block';
  setCloud(user);
  startRecheck(user);
  // Kho có thể đã mở trước khi hết bảo trì; chỉ báo khi cổng thực sự chuyển sang trạng thái vào trang.
  if (!wasUnlocked) window.dispatchEvent(new Event('bio:app-ready'));
}
function lock(user) {
  restore = () => lock(user);
  if (maintenance) { showMaintenance(); return; }
  document.body.dataset.auth = 'blocked';
  if (window.bioUserMenu) window.bioUserMenu.close();
  $('user-chip').style.display = 'none';
  $('gate-blocked-email').textContent = user.email || '';
  setCloud(null);
  showPanel('blocked');
}

function showLogin() {
  restore = showLogin;
  if (maintenance) { showMaintenance(); return; }
  $('user-chip').style.display = 'none';
  document.body.dataset.auth = 'gate';
  showPanel('login');
}

onAuthStateChanged(auth, async (user) => {
  if (unsubProfile) { unsubProfile(); unsubProfile = null; }
  if (unsubAllow) { unsubAllow(); unsubAllow = null; }

  if (!user) {
    setCloud(null);
    showLogin();
    return;
  }

  restore = null;
  if (!maintenance) {
    document.body.dataset.auth = 'pending';
    showPanel('loading');
  }

  // Kiểm tra danh sách email được phép trước khi tạo/đọc hồ sơ
  try {
    if (!(await isEmailAllowed(user))) { showNotAllowed(user); return; }
  } catch (e) {
    showError(e && e.code === 'permission-denied'
      ? 'Chưa đọc được danh sách email được phép. Quản trị viên cần Publish firestore.rules mới trong Firebase.'
      : friendlyError(e));
    return;
  }

  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const profile = { name: (user.displayName || '').slice(0, 80), photoURL: (user.photoURL || '').slice(0, 500) };
    const countedKey = 'bio_counted_' + user.uid;

    if (!snap.exists()) {
      // Lần đầu vào: tạo hồ sơ (mặc định không bị chặn)
      await setDoc(ref, {
        ...profile,
        email: user.email || '',
        blocked: false,
        visits: 1,
        firstSeen: serverTimestamp(),
        lastSeen: serverTimestamp()
      });
      store.set(countedKey, '1');
    } else if (!snap.data().blocked && !store.get(countedKey)) {
      // Mỗi phiên trình duyệt chỉ tính 1 lượt vào
      await updateDoc(ref, { ...profile, lastSeen: serverTimestamp(), visits: increment(1) });
      store.set(countedKey, '1');
    }

    // Theo dõi trực tiếp: quản lý chặn là bị đá ra ngay, bỏ chặn là vào lại được
    unsubProfile = onSnapshot(
      ref,
      (s) => {
        const d = s.data();
        if (d && d.blocked) lock(user); else unlock(user);
      },
      (err) => showError(friendlyError(err))
    );

    // Thu hồi quyền giữa phiên: admin bỏ email khỏi danh sách là người học bị đưa ra ngay.
    // Không theo dõi khi trang đang mở cho mọi email.
    const emailKey = (user.email || '').toLowerCase();
    if (emailKey && emailKey !== adminEmail() && !openAccess) {
      unsubAllow = onSnapshot(
        doc(db, 'allowlist', emailKey),
        (s) => { if (!s.exists()) showNotAllowed(user, 'Quyền truy cập của email này vừa được thu hồi.'); },
        () => { /* thiếu rules mới: đã kiểm tra lúc đăng nhập */ }
      );
    }
  } catch (e) {
    showError(friendlyError(e));
  }
});
