// Tính năng thêm cho trang làm bài: ôn tập câu sai, lưu kết quả, bảng xếp hạng.
// - Dữ liệu luôn được lưu trên máy (localStorage).
// - Khi đã đăng nhập (auth-gate.js cung cấp window.bioCloud) thì đồng bộ thêm lên Firestore.
(function () {
    'use strict';

    var MAX_HISTORY = 30;
    var TOPIC_NAMES = { all: 'Cả 5 bài', b4: 'Bài 4 · Quang hợp', b6: 'Bài 6 · Hô hấp TV', b8: 'Bài 8 · Tiêu hóa', b9: 'Bài 9 · Hô hấp ĐV', b10: 'Bài 10 · Tuần hoàn', wrong: 'Ôn câu sai' };

    var state = { wrong: {}, history: [], best: null, attempts: 0, ts: 0 };
    var uid = null;
    var reviewSet = {};
    var reviewScope = 'all';   // 'all' hoặc mã bài (b4, b8...): ôn câu sai của riêng bài đó
    var savedTopics = {};      // các bộ lọc đã ghi kết quả trong lượt làm hiện tại
    var syncTimer = null;

    var esc = function (v) {
        return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    var fmtScore = function (n) {
        return (typeof n === 'number' && isFinite(n)) ? n.toLocaleString('vi-VN', { maximumFractionDigits: 2 }) : '—';
    };
    var fmtDate = function (ms) {
        return ms ? new Date(ms).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
    };
    var round2 = function (n) { return Math.round(n * 100) / 100; };

    // ---------- Lưu trữ ----------
    function key() { return 'bm_progress_' + (uid || 'guest'); }

    function normalize(d) {
        var out = { wrong: {}, history: [], best: null, attempts: 0, ts: 0 };
        if (!d || typeof d !== 'object') return out;
        var w = Array.isArray(d.wrong) ? d.wrong : Object.keys(d.wrong || {});
        w.forEach(function (id) { if (typeof id === 'string' && id.length < 40) out.wrong[id] = true; });
        if (Array.isArray(d.history)) {
            out.history = d.history.filter(function (h) {
                return h && typeof h.s === 'number' && typeof h.at === 'number';
            }).slice(0, MAX_HISTORY);
        }
        if (typeof d.best === 'number') out.best = d.best;
        if (typeof d.attempts === 'number') out.attempts = d.attempts;
        if (typeof d.ts === 'number') out.ts = d.ts;
        return out;
    }

    function loadLocal() {
        try { state = normalize(JSON.parse(localStorage.getItem(key()) || 'null')); }
        catch (e) { state = normalize(null); }
    }

    function saveLocal() {
        state.ts = Date.now();
        try {
            localStorage.setItem(key(), JSON.stringify({
                wrong: Object.keys(state.wrong), history: state.history,
                best: state.best, attempts: state.attempts, ts: state.ts
            }));
        } catch (e) { /* hết chỗ lưu hoặc bị chặn: bỏ qua */ }
    }

    function scheduleSync() {
        if (!window.bioCloud || !uid) return;
        clearTimeout(syncTimer);
        syncTimer = setTimeout(pushCloud, 1500);
    }

    function pushCloud() {
        if (!window.bioCloud || !uid) return;
        window.bioCloud.saveProgress({
            wrong: Object.keys(state.wrong).slice(0, 200),
            history: state.history.slice(0, MAX_HISTORY),
            ts: state.ts || Date.now()
        }).catch(function () { /* mất mạng hoặc chưa cập nhật rules: dữ liệu vẫn còn trên máy */ });
    }

    // ---------- Hiển thị số liệu ----------
    // Mã bài của một câu = phần đầu của uid (b4_mcq_1 -> b4).
    function topicOfUid(id) { return String(id).split('_')[0]; }
    function wrongIds(scope) {
        return Object.keys(state.wrong).filter(function (id) { return !scope || scope === 'all' || topicOfUid(id) === scope; });
    }
    function wrongCount(scope) { return wrongIds(scope).length; }
    // Chỉ nhận mã bài thật (b4, b6, b8, b9, b10); 'all' / 'wrong' / rỗng => tất cả các bài.
    function scopeOf(code) { return /^b\d+$/.test(code || '') ? code : 'all'; }

    function refreshUI() {
        var n = wrongCount();
        document.querySelectorAll('[data-wrong-count]').forEach(function (el) { el.textContent = n; });
        if (typeof window.renderTopicChips === 'function') window.renderTopicChips();
        document.querySelectorAll('[data-best-score]').forEach(function (el) {
            el.textContent = state.best == null ? '—' : fmtScore(state.best) + '/10';
        });
        document.querySelectorAll('[data-attempt-count]').forEach(function (el) { el.textContent = state.attempts; });
    }

    // ---------- Hộp thoại dùng chung ----------
    var modal, modalTitle, modalBody, lastFocus;

    function buildModal() {
        modal = document.createElement('div');
        modal.id = 'fx-modal';
        modal.hidden = true;
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'fx-modal-title');
        modal.style.cssText = 'position:fixed;inset:0;z-index:90;display:flex;align-items:flex-end;justify-content:center;background:rgba(13,43,34,.45);padding:0;';
        modal.innerHTML =
            '<div id="fx-modal-card" style="background:#fff;width:100%;max-width:34rem;max-height:88vh;display:flex;flex-direction:column;border-radius:1.25rem 1.25rem 0 0;box-shadow:0 -10px 40px -10px rgba(0,0,0,.4);">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:1rem 1.1rem;border-bottom:1px solid #e6f1ea;">' +
                    '<h2 id="fx-modal-title" style="font-weight:800;font-size:1.05rem;color:#0d2b22;"></h2>' +
                    '<button id="fx-modal-close" type="button" aria-label="Đóng" style="width:2.75rem;height:2.75rem;border-radius:.75rem;background:#f1f5f2;color:#334a40;font-size:1rem;flex-shrink:0;"><i class="fa-solid fa-xmark"></i></button>' +
                '</div>' +
                '<div id="fx-modal-body" style="padding:1rem 1.1rem calc(1.1rem + env(safe-area-inset-bottom, 0px));overflow-y:auto;"></div>' +
            '</div>';
        var style = document.createElement('style');
        style.textContent =
            '#fx-modal[hidden]{display:none !important}' +
            '@media (min-width:640px){#fx-modal{align-items:center !important;padding:1.25rem !important}#fx-modal-card{border-radius:1.25rem !important}}' +
            '.fx-btn{min-height:2.75rem;padding:0 1rem;border-radius:.75rem;font-weight:700;font-size:.875rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;cursor:pointer}' +
            '.fx-btn-primary{background:#047857;color:#fff}.fx-btn-primary:hover{background:#065f46}' +
            '.fx-btn-soft{background:#ecf5ef;color:#0b7a58}.fx-btn-soft:hover{background:#d9ebdf}' +
            '.fx-btn-warn{background:#fff1f2;color:#be123c;border:1px solid #fecdd3}' +
            '.fx-row{display:flex;align-items:center;gap:.75rem;padding:.6rem .5rem;border-radius:.75rem}' +
            '.fx-row + .fx-row{border-top:1px solid #eef5f0}' +
            '.fx-row.me{background:#ecfdf5;border-top-color:transparent}' +
            '.fx-rank{width:2rem;text-align:center;font-weight:800;color:#5b7066;flex-shrink:0;font-variant-numeric:tabular-nums}' +
            '.fx-avatar{width:2.25rem;height:2.25rem;border-radius:999px;object-fit:cover;flex-shrink:0;background:#d1fae5;color:#065f46;font-weight:800;display:flex;align-items:center;justify-content:center}' +
            '.fx-muted{font-size:.8rem;color:#5b7066;line-height:1.5}' +
            '.fx-notice-item{padding:.65rem .75rem;border:1px solid #e6f1ea;border-radius:.75rem;background:#fbfdfc}' +
            '.fx-notice-item + .fx-notice-item{margin-top:.5rem}';
        document.head.appendChild(style);
        document.body.appendChild(modal);
        modalTitle = modal.querySelector('#fx-modal-title');
        modalBody = modal.querySelector('#fx-modal-body');
        modal.querySelector('#fx-modal-close').addEventListener('click', closeModal);
        modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
        modalBody.addEventListener('click', function (e) {
            var b = e.target.closest('[data-fx]');
            if (!b) return;
            var act = b.getAttribute('data-fx');
            if (act === 'review') { closeModal(); startReview(b.getAttribute('data-scope') || 'all'); }
            else if (act === 'retry') { closeModal(); window.resetPractice(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
            else if (act === 'rank') { openLeaderboard(); }
            else if (act === 'close') { closeModal(); }
            else if (act === 'notice-read') { confirmNotice(); }
            else if (act === 'clear-wrong') { b.hidden = true; modalBody.querySelector('#fx-clear-confirm').hidden = false; }
            else if (act === 'clear-wrong-no') { modalBody.querySelector('#fx-clear-confirm').hidden = true; modalBody.querySelector('[data-fx="clear-wrong"]').hidden = false; }
            else if (act === 'clear-wrong-yes') { state.wrong = {}; saveLocal(); scheduleSync(); refreshUI(); openHistory(); }
        });
    }

    function openModal(title, html) {
        if (!modal) buildModal();
        if (modal.hidden) lastFocus = document.activeElement;
        modalTitle.textContent = title;
        modalBody.innerHTML = html;
        modal.hidden = false;
        modalBody.scrollTop = 0;
        modal.querySelector('#fx-modal-close').focus();
    }

    function closeModal() {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    }


    // ---------- Thông báo: các câu hỏi đã được sửa ----------
    // Đổi NOTICE.id khi có thông báo mới để hiện lại cho mọi người một lần.
    var NOTICE = {
        id: '2026-12-13-sua-cau-hoi-b10-c12',
        date: '13/12/2026',
        title: 'Đã sửa một số câu hỏi sai',
        intro: 'Sau khi rà soát lại toàn bộ 136 câu, các câu dưới đây đã được chỉnh. Nếu bạn từng làm các câu này, hãy xem lại đáp án mới.',
        changed: [
            { at: 'Bài 4 · Đúng/Sai câu 1 · ý b', what: 'Carotenoid hấp thụ ánh sáng vùng vàng cam, truyền năng lượng cho diệp lục.', from: 'Đúng', to: 'Sai', why: 'Carotenoid hấp thụ vùng xanh tím, không hấp thụ vùng vàng cam.' },
            { at: 'Bài 4 · Đúng/Sai câu 2 · ý d', what: 'Giai đoạn cố định CO₂ liên quan chặt chẽ đến sự thoát hơi nước.', from: 'Sai', to: 'Đúng', why: 'CO₂ vào lá qua khí khổng, cũng là nơi thoát hơi nước; thực vật CAM đóng khí khổng ban ngày nên cố định CO₂ ban đêm.' },
            { at: 'Bài 4 · Đúng/Sai câu 3 · ý a', what: 'Tế bào [B] là tế bào nhu mô thịt lá, tế bào [A] là tế bào bao bó mạch.', from: 'Đúng', to: 'Sai', why: 'Theo hình, tế bào A (có PEP carboxylase) mới là nhu mô thịt lá, B là bao bó mạch.' },
            { at: 'Bài 8 · Đúng/Sai câu 4 · ý c', what: 'Lipid chiếm khoảng 15 – 20% tổng nhu cầu năng lượng.', from: 'Sai', to: 'Đúng', why: 'Đã điều chỉnh lại đáp án: theo câu hỏi, tỉ lệ lipid khoảng 15 – 20% được chấp nhận là đúng.' },
            { at: 'Bài 10 · Đúng/Sai câu 2 · ý c', what: 'Tim hoạt động suốt đời không mỏi vì có hệ dẫn truyền tự động phát nhịp.', from: 'Đúng', to: 'Sai', why: 'Tim không mỏi nhờ pha dãn chung (0,4 s) giúp cơ tim nghỉ ngơi; hệ dẫn truyền chỉ giúp tim tự phát nhịp.' },
            { at: 'Bài 10 · Trắc nghiệm câu 12', what: 'Máu ở tĩnh mạch phổi có nồng độ O₂ cao hơn máu ở tĩnh mạch chủ. Có bao nhiêu giải thích đúng?', from: 'B', to: 'C', why: 'Đáp án đúng là C (3 giải thích): I, II và III đúng; IV sai vì tĩnh mạch phổi đưa máu từ phổi về tim.' }
        ],
        edited: [
            { at: 'Bài 4 · Đúng/Sai câu 4 · ý b', what: 'Nhãn [1], [2] đổi thành [X], [Y] cho khớp với hình. Đáp án vẫn là Đúng.' },
            { at: 'Bài 8 · Đúng/Sai câu 1 · ý c', what: 'Lời giải tự mâu thuẫn với ý d, đã viết lại. Đáp án vẫn là Sai.' },
            { at: 'Bài 9 · Đúng/Sai câu 4 · ý a', what: 'Lời giải ghi sai về dòng khí và dòng máu ở phổi chim (xuyên ngang, không ngược chiều). Đáp án vẫn là Sai.' }
        ]
    };

    function noticeSeen() {
        try { return localStorage.getItem('bm_notice_seen') === NOTICE.id; } catch (e) { return false; }
    }
    function markNoticeSeen() {
        try { localStorage.setItem('bm_notice_seen', NOTICE.id); } catch (e) {}
        document.querySelectorAll('[data-notice-dot]').forEach(function (el) { el.hidden = true; });
    }
    function refreshNoticeDot() {
        var seen = noticeSeen();
        document.querySelectorAll('[data-notice-dot]').forEach(function (el) { el.hidden = seen; });
    }

    function openNotice() {
        var chip = function (t, bg, fg) {
            return '<span style="display:inline-block;padding:.05rem .5rem;border-radius:999px;font-size:.72rem;font-weight:800;background:' + bg + ';color:' + fg + ';">' + esc(t) + '</span>';
        };
        var verdict = function (t) {
            if (t === 'Đúng') return chip('Đúng', '#d1fae5', '#065f46');
            if (t === 'Sai') return chip('Sai', '#ffe4e6', '#be123c');
            return chip(t, '#e0f2fe', '#075985');
        };
        var changed = NOTICE.changed.map(function (c) {
            return '<div class="fx-notice-item">' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;">' +
                    '<span style="font-weight:800;color:#0d2b22;font-size:.85rem;">' + esc(c.at) + '</span>' +
                    '<span style="display:inline-flex;align-items:center;gap:.3rem;">' + verdict(c.from) + '<i class="fa-solid fa-arrow-right" style="font-size:.7rem;color:#5b7066;"></i>' + verdict(c.to) + '</span>' +
                '</div>' +
                '<div class="fx-muted" style="margin-top:.3rem;font-style:italic;">“' + esc(c.what) + '”</div>' +
                '<div style="margin-top:.25rem;font-size:.82rem;color:#0d2b22;line-height:1.5;">' + esc(c.why) + '</div>' +
            '</div>';
        }).join('');
        var edited = NOTICE.edited.map(function (c) {
            return '<div class="fx-notice-item">' +
                '<div style="font-weight:800;color:#0d2b22;font-size:.85rem;">' + esc(c.at) + '</div>' +
                '<div style="margin-top:.25rem;font-size:.82rem;color:#0d2b22;line-height:1.5;">' + esc(c.what) + '</div>' +
            '</div>';
        }).join('');
        var heading = function (icon, text, n, color) {
            return '<div style="display:flex;align-items:center;gap:.5rem;margin:1rem 0 .4rem;font-weight:800;font-size:.9rem;color:' + color + ';">' +
                '<i class="fa-solid ' + icon + '"></i><span>' + text + ' (' + n + ')</span></div>';
        };
        openModal(NOTICE.title,
            '<p class="fx-muted" style="margin:0;">Cập nhật ngày ' + esc(NOTICE.date) + '</p>' +
            '<p style="margin:.35rem 0 0;font-size:.9rem;color:#0d2b22;line-height:1.55;">' + esc(NOTICE.intro) + '</p>' +
            heading('fa-triangle-exclamation', 'Đã đổi đáp án', NOTICE.changed.length, '#be123c') + changed +
            heading('fa-pen-to-square', 'Chỉ sửa nội dung hoặc lời giải, đáp án giữ nguyên', NOTICE.edited.length, '#0b7a58') + edited +
            '<div style="margin-top:1.1rem;"><button type="button" class="fx-btn fx-btn-primary" style="width:100%;" data-fx="notice-read"><i class="fa-solid fa-check"></i> Đã đọc</button></div>');
    }

    // Chỉ khi bấm "Đã đọc" mới ghi nhớ; đóng bằng dấu X, bấm nền hoặc phím Esc thì lần sau vẫn hiện lại.
    function confirmNotice() {
        markNoticeSeen();
        closeModal();
    }

    // Chỉ hiện khi đã thực sự vào trang, không phải lúc kho vừa mở nhưng cổng vẫn che nội dung.
    function autoNotice() {
        refreshNoticeDot();
        if (!noticeSeen()) openNotice();
    }

    // ---------- Ôn tập câu sai ----------
    function snapshotReview(scope) {
        reviewScope = scopeOf(scope);
        reviewSet = {};
        wrongIds(reviewScope).forEach(function (id) { reviewSet[id] = true; });
    }

    function startReview(scope) {
        scope = scopeOf(scope);
        if (!wrongCount(scope)) {
            var where = scope === 'all' ? '' : ' ở ' + (TOPIC_NAMES[scope] || scope);
            openModal('Ôn tập câu sai',
                '<p style="font-weight:700;color:#0d2b22;">Chưa có câu sai nào' + esc(where) + '.</p>' +
                '<p class="fx-muted" style="margin-top:.35rem;">Những câu bạn làm sai (hoặc bấm xem đáp án) trong chế độ Kiểm tra sẽ được gom lại ở đây. Làm đúng lại thì câu đó tự rời khỏi danh sách.</p>' +
                '<div style="margin-top:1rem;"><button type="button" class="fx-btn fx-btn-primary" data-fx="close">Đã hiểu</button></div>');
            return;
        }
        snapshotReview(scope);
        window.clearAnswers();
        window.startTopic('wrong', 'practice');
    }

    // ---------- Ghi nhận kết quả từng câu ----------
    function record(qid, ok) {
        if (ok) delete state.wrong[qid]; else state.wrong[qid] = true;
        saveLocal();
        scheduleSync();
        refreshUI();
    }

    function onProgress(p) {
        if (!p.total || p.answered < p.total || savedTopics[p.topic]) return;
        savedTopics[p.topic] = true;

        var score = round2(p.score);
        var ranked = p.topic !== 'wrong';   // chỉ là thống kê luyện tập trên máy, KHÔNG tính vào bảng xếp hạng
        var isBest = false;

        state.history.unshift({ s: score, t: p.topic, n: p.total, at: Date.now() });
        state.history = state.history.slice(0, MAX_HISTORY);
        if (ranked) {
            state.attempts += 1;
            if (state.best == null || score > state.best) { state.best = score; isBest = true; }
        }
        saveLocal();
        refreshUI();
        pushCloud();
        var scope = ranked ? scopeOf(p.topic) : reviewScope;   // vừa làm bài nào thì ôn câu sai của bài đó
        var left = wrongCount(scope);
        openModal(ranked ? 'Hoàn thành lượt luyện tập' : 'Đã ôn xong câu sai',
            '<div style="text-align:center;padding:.5rem 0 1rem;">' +
                '<div class="fx-muted">' + esc(TOPIC_NAMES[p.topic] || '') + ' · ' + p.total + ' câu</div>' +
                '<div style="font-size:2.75rem;font-weight:800;color:#047857;line-height:1.1;margin-top:.25rem;">' + fmtScore(score) + '<span style="font-size:1.1rem;color:#5b7066;">/10</span></div>' +
                (isBest ? '<div style="margin-top:.5rem;display:inline-block;font-size:.8rem;font-weight:700;padding:.25rem .7rem;border-radius:999px;background:#fef3c7;color:#92400e;">Điểm cao nhất của bạn</div>' : '') +
                '<p class="fx-muted" style="margin-top:.75rem;">' +
                    (left ? 'Còn <b style="color:#be123c;">' + left + ' câu sai</b>' + (scope === 'all' ? '' : ' ở ' + esc(TOPIC_NAMES[scope] || scope)) + ' cần ôn lại.' : 'Không còn câu sai nào' + (scope === 'all' ? '' : ' ở ' + esc(TOPIC_NAMES[scope] || scope)) + '. Rất tốt!') +
                '</p>' +
            '</div>' +
            '<div style="display:grid;gap:.5rem;">' +
                (left ? '<button type="button" class="fx-btn fx-btn-primary" data-fx="review" data-scope="' + esc(scope) + '"><i class="fa-solid fa-rotate"></i> Ôn ' + left + ' câu sai</button>' : '') +
                (ranked ? '<button type="button" class="fx-btn fx-btn-soft" data-fx="retry"><i class="fa-solid fa-rotate-right"></i> Làm lại từ đầu</button>' : '') +
                '<button type="button" class="fx-btn fx-btn-soft" data-fx="close">Xem lại bài vừa làm</button>' +
            '</div>');
    }

    // ---------- Kết quả của tôi ----------
    function openHistory() {
        var rows = state.history.map(function (h) {
            return '<div class="fx-row">' +
                '<div style="flex:1;min-width:0;">' +
                    '<div style="font-weight:700;color:#0d2b22;">' + esc(TOPIC_NAMES[h.t] || 'Kiểm tra') + ' <span class="fx-muted">· ' + (h.n || '?') + ' câu</span></div>' +
                    '<div class="fx-muted">' + fmtDate(h.at) + '</div>' +
                '</div>' +
                '<div style="font-weight:800;color:#047857;font-variant-numeric:tabular-nums;">' + fmtScore(h.s) + '/10</div>' +
            '</div>';
        }).join('');
        var n = wrongCount();
        openModal('Kết quả của tôi',
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;text-align:center;">' +
                '<div style="background:#ecfdf5;border-radius:.75rem;padding:.7rem .3rem;"><div class="fx-muted">Cao nhất</div><div style="font-weight:800;font-size:1.2rem;color:#047857;">' + (state.best == null ? '—' : fmtScore(state.best)) + '</div></div>' +
                '<div style="background:#f1f5f2;border-radius:.75rem;padding:.7rem .3rem;"><div class="fx-muted">Lượt làm</div><div style="font-weight:800;font-size:1.2rem;color:#0d2b22;">' + state.attempts + '</div></div>' +
                '<div style="background:#fff1f2;border-radius:.75rem;padding:.7rem .3rem;"><div class="fx-muted">Câu sai</div><div style="font-weight:800;font-size:1.2rem;color:#be123c;">' + n + '</div></div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.9rem;">' +
                (n ? '<button type="button" class="fx-btn fx-btn-primary" data-fx="review"><i class="fa-solid fa-rotate"></i> Ôn câu sai</button>' : '') +
                (n ? '<button type="button" class="fx-btn fx-btn-warn" data-fx="clear-wrong">Xoá danh sách câu sai</button>' : '') +
            '</div>' +
            '<div id="fx-clear-confirm" hidden style="margin-top:.6rem;padding:.8rem;border:1px solid #fecdd3;border-radius:.75rem;background:#fff7f7;">' +
                '<p style="font-size:.875rem;font-weight:600;color:#0d2b22;">Xoá toàn bộ ' + n + ' câu sai đã lưu?</p>' +
                '<div style="display:flex;gap:.5rem;margin-top:.6rem;">' +
                    '<button type="button" class="fx-btn fx-btn-soft" style="flex:1;" data-fx="clear-wrong-no">Giữ lại</button>' +
                    '<button type="button" class="fx-btn" style="flex:1;background:#be123c;color:#fff;" data-fx="clear-wrong-yes">Xoá</button>' +
                '</div>' +
            '</div>' +
            '<h3 style="margin-top:1.1rem;font-weight:800;font-size:.9rem;color:#0d2b22;">Các lượt đã hoàn thành</h3>' +
            (rows
                ? '<div style="margin-top:.4rem;">' + rows + '</div>'
                : '<p class="fx-muted" style="margin-top:.4rem;">Chưa có lượt nào. Vào chế độ Kiểm tra và làm hết các câu để ghi kết quả.</p>'));
    }

    // ---------- Bảng xếp hạng ----------
    // Quản lý có thể tạm đóng bảng xếp hạng: ẩn các nút vào bảng, điểm vẫn được ghi để khi mở lại còn đủ
    function rankOff() { return !!(window.bioSite && window.bioSite.leaderboardOff); }

    function applySite() {
        var off = rankOff();
        document.querySelectorAll('[data-rank-entry]').forEach(function (el) { el.hidden = off; });
        if (off && modal && !modal.hidden && modalTitle.textContent === 'Bảng xếp hạng') openLeaderboard();
    }

    function openLeaderboard() {
        if (rankOff()) {
            openModal('Bảng xếp hạng',
                '<p style="font-weight:700;color:#0d2b22;">Bảng xếp hạng đang tạm đóng.</p>' +
                '<p class="fx-muted" style="margin-top:.35rem;">Người quản lý đã tạm ẩn bảng xếp hạng. Điểm của bạn vẫn được ghi lại và sẽ hiện khi bảng mở lại.</p>' +
                '<div style="margin-top:1rem;"><button type="button" class="fx-btn fx-btn-primary" data-fx="close">Đã hiểu</button></div>');
            return;
        }
        var note = '<p class="fx-muted">Bảng điểm cũ chỉ để tham khảo. Đề 20 câu đã dừng; không ghi thêm điểm mới từ đề này.</p>';
        if (!window.bioCloud || !uid) {
            openModal('Bảng xếp hạng', note +
                '<p style="margin-top:.9rem;font-size:.9rem;color:#0d2b22;">Bảng xếp hạng cần đăng nhập Google. ' +
                (state.best == null ? '' : 'Điểm cao nhất của bạn trên máy này: <b>' + fmtScore(state.best) + '/10</b>.') + '</p>');
            return;
        }
        openModal('Bảng xếp hạng', note + '<p style="margin-top:.9rem;font-size:.9rem;color:#5b7066;"><i class="fa-solid fa-circle-notch fa-spin"></i> Đang tải...</p>');
        window.bioCloud.loadLeaderboard().then(function (list) {
            if (modal.hidden || modalTitle.textContent !== 'Bảng xếp hạng') return;
            if (!list.length) {
                modalBody.innerHTML = note + '<p style="margin-top:.9rem;font-size:.9rem;color:#0d2b22;">Chưa có điểm nào trong bảng lưu từ hệ thống cũ.</p>';
                return;
            }
            var medals = ['🥇', '🥈', '🥉'];
            var meIn = false;
            var rows = list.map(function (r, i) {
                var me = r.id === uid;
                if (me) meIn = true;
                var name = r.name || 'Bạn học';
                var avatar = r.photoURL
                    ? '<img class="fx-avatar" src="' + esc(r.photoURL) + '" alt="" referrerpolicy="no-referrer">'
                    : '<div class="fx-avatar">' + esc(name.trim().charAt(0).toUpperCase()) + '</div>';
                return '<div class="fx-row' + (me ? ' me' : '') + '">' +
                    '<div class="fx-rank">' + (medals[i] || (i + 1)) + '</div>' + avatar +
                    '<div style="flex:1;min-width:0;">' +
                        '<div style="font-weight:700;color:#0d2b22;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(name) + (me ? ' <span class="fx-muted">(bạn)</span>' : '') + '</div>' +
                        '<div class="fx-muted">' + (r.attempts || 0) + ' lượt làm</div>' +
                    '</div>' +
                    '<div style="font-weight:800;color:#047857;font-variant-numeric:tabular-nums;">' + fmtScore(r.best) + '</div>' +
                '</div>';
            }).join('');
            modalBody.innerHTML = note + '<div style="margin-top:.7rem;">' + rows + '</div>' +
                (meIn ? '' : '<p class="fx-muted" style="margin-top:.8rem;">' +
                    (state.best == null ? 'Bạn chưa có điểm. Làm hết một lượt Kiểm tra để lên bảng.' : 'Bạn chưa vào top ' + list.length + '. Điểm cao nhất của bạn: <b>' + fmtScore(state.best) + '/10</b>.') + '</p>');
        }).catch(function (e) {
            if (modal.hidden) return;
            modalBody.innerHTML = note + '<p style="margin-top:.9rem;font-size:.9rem;color:#be123c;">' +
                (e && e.code === 'permission-denied'
                    ? 'Chưa mở được bảng xếp hạng: người quản lý cần cập nhật firestore.rules mới trong Firebase.'
                    : 'Không tải được bảng xếp hạng. Kiểm tra mạng rồi thử lại.') + '</p>';
        });
    }

    // ---------- Báo hoạt động hiện tại cho trang quản lý ----------
    // Gửi tối đa 4 giây/lần khi có thay đổi (để quản lý xem gần như trực tiếp), và nhắc lại mỗi phút khi tab đang mở.
    var PRESENCE_GAP = 4000, PRESENCE_BEAT = 60000;
    var activityNow = { mode: 'home' };
    var presenceSentAt = 0, presenceTimer = null, presenceLast = '';

    function sendPresence() {
        clearTimeout(presenceTimer); presenceTimer = null;
        if (!window.bioCloud || !uid || !window.bioCloud.savePresence) return;
        if (document.visibilityState === 'hidden') return;
        var a = activityNow;
        var data = { mode: a.mode === 'study' || a.mode === 'practice' ? a.mode : 'home' };
        if (data.mode !== 'home') {
            data.topic = String(a.topic || 'all').slice(0, 10);
            data.answered = a.answered | 0;
            data.total = a.total | 0;
            data.score = round2(Math.max(0, Math.min(10, +a.score || 0)));
        }
        presenceSentAt = Date.now();
        presenceLast = JSON.stringify(data);
        window.bioCloud.savePresence(data).catch(function () { /* chưa cập nhật rules hoặc mất mạng */ });
    }

    function activity(a) {
        activityNow = a || { mode: 'home' };
        if (!uid) return;
        var wait = PRESENCE_GAP - (Date.now() - presenceSentAt);
        if (wait <= 0) sendPresence();
        else if (!presenceTimer) presenceTimer = setTimeout(sendPresence, wait);
    }

    setInterval(function () {
        if (uid && Date.now() - presenceSentAt >= PRESENCE_BEAT) sendPresence();
    }, 15000);
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && uid && Date.now() - presenceSentAt >= PRESENCE_GAP) sendPresence();
    });

    // ---------- Đồng bộ khi đăng nhập / đăng xuất ----------
    function onUser() {
        var c = window.bioCloud;
        uid = c && c.uid ? c.uid : null;
        loadLocal();
        refreshUI();
        if (!uid) return;
        presenceSentAt = 0;
        sendPresence();
        var forUid = uid;
        c.loadProgress().then(function (cloud) {
            if (uid !== forUid) return;
            if (cloud && cloud.progress && (cloud.progress.ts || 0) > state.ts) {
                var n = normalize(cloud.progress);
                state.wrong = n.wrong; state.history = n.history; state.ts = n.ts;
            }
            var ts = state.ts;
            saveLocal();
            if (!cloud || !cloud.progress || (cloud.progress.ts || 0) < ts) pushCloud();
            refreshUI();
        }).catch(function () { /* chưa cập nhật rules hoặc mất mạng: dùng dữ liệu trên máy */ });
    }

    window.bioFx = {
        inReview: function (qid) { return !!reviewSet[qid]; },
        snapshotReview: snapshotReview,
        wrongCount: wrongCount,
        reviewScope: function () { return reviewScope; },
        newAttempt: function () { savedTopics = {}; },
        record: record,
        onProgress: onProgress,
        activity: activity,
        startReview: startReview,
        openLeaderboard: openLeaderboard,
        openHistory: openHistory,
        openNotice: openNotice,
        confirmNotice: confirmNotice,
        notice: NOTICE
    };

    window.addEventListener('bio:app-ready', autoNotice);
    refreshNoticeDot();
    // Dự phòng nếu mã tính năng được nạp sau khi người dùng đã vào trang.
    if (window.bioBank && window.bioBank.isOpen() && document.body.dataset.auth === 'ok') autoNotice();
    window.addEventListener('bio:user', onUser);
    window.addEventListener('bio:site', applySite);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applySite); else applySite();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onUser); else onUser();
})();
