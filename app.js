/* =====================================================================
   KHUNG MẪU DI SẢN SỐ – đọc dữ liệu chuẩn JSON schema v2.0
   Dùng chung cho mọi thẻ NFC:  index.html?id=<tên-file-json-không-có-đuôi>
   Ví dụ:  index.html?id=tran-bien-heritage-v2   →  data/di-tich/tran-bien-heritage-v2.json
   Chỉ dùng JavaScript thuần, không phụ thuộc thư viện.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     0. CẤU HÌNH
     --------------------------------------------------------------- */
  var CONFIG = {
    DEFAULT_ID: 'tran-bien-heritage-v2',        // id mặc định khi URL không có ?id=
    DATA_DIR: 'data/di-tich/',
    // Bí danh id → tên file (để các thẻ NFC cũ/ngắn vẫn chạy)
    ALIASES: { 'van-mieu-tran-bien': 'tran-bien-heritage-v2' },
    BADGE_NAME: 'Công dân số Thành phố Đồng Nai',
    MIN_NOTE_LENGTH: 10                         // ghi chú thực địa tối thiểu để được tính điểm
  };

  var VSTATUS = {
    verified:                    { label: 'Đã xác minh',            icon: '✓' },
    corroborated:                { label: 'Nhiều nguồn đồng thuận', icon: '≈' },
    field_verification_required: { label: 'Cần xác minh thực địa',  icon: '⚑' },
    conflicting_sources:         { label: 'Nguồn mâu thuẫn',        icon: '⇄' },
    unverified:                  { label: 'Chưa xác minh',          icon: '?' }
  };
  var VSTATUS_ORDER = ['verified', 'corroborated', 'field_verification_required', 'conflicting_sources', 'unverified'];

  var ICONS = {
    overview: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M8 7h7M8 11h7"/>',
    journey:  '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
    audio:    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a1 1 0 0 1-1-1v-5zM20 14h-3v6h2a1 1 0 0 0 1-1v-5z"/>',
    gallery:  '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',
    quiz:     '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3z"/>',
    info:     '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    observe:  '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    compare:  '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
    find:     '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>',
    think:    '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    play:     '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" stroke="none"/>',
    pause:    '<rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
    stop:     '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    camera:   '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/>',
    scale:    '<path d="M12 4v16M6 20h12M5 8h14"/><path d="M5 8l-2.5 6a3 3 0 0 0 5 0L5 8zM19 8l-2.5 6a3 3 0 0 0 5 0L19 8z"/>'
  };

  /* ---------------------------------------------------------------
     1. TIỆN ÍCH
     --------------------------------------------------------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC_MAP[c]; }); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function has(v) { return v !== null && v !== undefined && String(v).trim() !== ''; }
  function isHttp(u) { return typeof u === 'string' && /^https?:\/\//i.test(u); }
  function icon(name, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
  }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '/' + m[2] + '/' + m[1] : (iso || '');
  }
  function paras(text) {
    text = String(text || '').trim();
    if (!text) return '';
    var parts = text.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (parts.length === 1 && text.length > 520) {
      var sents = splitSentences(text), cur = '';
      parts = [];
      sents.forEach(function (s) {
        if ((cur + ' ' + s).length > 430 && cur) { parts.push(cur.trim()); cur = s; } else { cur += ' ' + s; }
      });
      if (cur.trim()) parts.push(cur.trim());
    }
    return parts.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  }
  function list(items, cls) {
    items = arr(items).filter(has);
    if (!items.length) return '';
    return '<ul class="' + (cls || 'bullets') + '">' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }
  function store(key, val) {
    try {
      if (val === undefined) { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; }
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* localStorage có thể bị chặn – bỏ qua */ }
    return null;
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('is-show'); }, 2600);
  }

  /** Tách văn bản thành câu (không cắt ở số thập phân như 1.000 hay 18.5). */
  function splitSentences(text) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    var out = [], start = 0, i, ch;
    for (i = 0; i < clean.length; i++) {
      ch = clean.charAt(i);
      if ('.!?…;'.indexOf(ch) > -1 && (i === clean.length - 1 || clean.charAt(i + 1) === ' ')) {
        out.push(clean.slice(start, i + 1).trim());
        start = i + 1;
      }
    }
    if (start < clean.length) out.push(clean.slice(start).trim());
    return out.filter(Boolean);
  }
  /** Chia nhỏ thành các đoạn ≤ ~200 ký tự để Web Speech API đọc ổn định. */
  function speechChunks(text) {
    var base = splitSentences(text), merged = [];
    base.forEach(function (s) {
      if (merged.length && merged[merged.length - 1].length < 28) merged[merged.length - 1] += ' ' + s;
      else merged.push(s);
    });
    var out = [];
    merged.forEach(function (s) {
      while (s.length > 220) {
        var cut = s.lastIndexOf(', ', 170);
        if (cut < 60) cut = s.indexOf(', ', 170);
        if (cut < 0) cut = s.lastIndexOf(' ', 200);
        if (cut < 0) break;
        out.push(s.slice(0, cut + 1).trim());
        s = s.slice(cut + 1).trim();
      }
      if (s) out.push(s);
    });
    return out;
  }

  /** Ảnh Wikimedia: ưu tiên bản thu nhỏ cho nhẹ 4G; lỗi thì quay về ảnh gốc. */
  function wmThumb(url, w) {
    var m = /^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/([0-9a-f]\/[0-9a-f]{2})\/([^\/?#]+)$/i.exec(url || '');
    if (!m) return url;
    return m[1] + '/thumb/' + m[2] + '/' + m[3] + '/' + w + 'px-' + m[3] + (/\.svg$/i.test(m[3]) ? '.png' : '');
  }
  function ccLink(license) {
    var m = /^CC[\s-]+(BY(?:-SA|-ND|-NC)*)\s+(\d\.\d)$/i.exec(license || '');
    return m ? 'https://creativecommons.org/licenses/' + m[1].toLowerCase() + '/' + m[2] + '/' : '';
  }

  /* ---------------------------------------------------------------
     2. HUY HIỆU TRẠNG THÁI XÁC MINH & THAM CHIẾU NGUỒN
     --------------------------------------------------------------- */
  function vBadge(status, extraCls) {
    var v = VSTATUS[status];
    if (!v) return '';
    var legend = (state.data && state.data.metadata && state.data.metadata.verification_status_legend) || {};
    return '<span class="vb vb--' + status + ' ' + (extraCls || '') + '" title="' + esc(legend[status] || v.label) + '">' +
      '<span aria-hidden="true">' + v.icon + '</span> ' + esc(v.label) + '</span>';
  }
  function srcRefs(ids) {
    ids = arr(ids);
    if (!ids.length) return '';
    return '<p class="srcs"><span>Nguồn:</span> ' + ids.map(function (id) {
      return '<button type="button" class="src-chip" data-action="src" data-src="' + esc(id) + '">' + esc(id) + '</button>';
    }).join(' ') + '</p>';
  }
  function metaRow(status, ids) {
    var b = vBadge(status), s = srcRefs(ids);
    return (b || s) ? '<div class="meta-row">' + b + s + '</div>' : '';
  }

  /* ---------------------------------------------------------------
     3. TRẠNG THÁI TOÀN CỤC
     --------------------------------------------------------------- */
  var state = {
    data: null, id: '', origin: '',
    tabs: [], tab: 'overview',
    introKey: 'ultra_short',
    adminIdx: 0,
    journeyView: 'journey',
    audio: { items: [], cur: 0, variant: 'full', chunks: [] },
    gallery: [], lbIndex: 0,
    quiz: { level: 'all', progress: {}, notes: {}, badge: false },
    fvc: {}
  };

  /* ---------------------------------------------------------------
     4. NẠP DỮ LIỆU (fetch ưu tiên → fallback nhúng sẵn cho file://)
     --------------------------------------------------------------- */
  function loadData() {
    var params = new URLSearchParams(location.search);
    var rawId = params.get('id');
    var requested = (rawId || document.body.getAttribute('data-default-id') || CONFIG.DEFAULT_ID).trim();
    var fileId = CONFIG.ALIASES[requested] || requested;
    state.id = fileId;

    function useFallback(reason) {
      var fb = fileId === CONFIG.DEFAULT_ID ? window.FALLBACK_HERITAGE_DATA : (window.FALLBACK_HERITAGE_DATA_BY_ID || {})[fileId];
      if (fb && (fb.id === fileId || CONFIG.ALIASES[fb.id] === fileId)) { state.origin = 'fallback'; return fb; }
      throw new Error(reason);
    }

    if (!/^[A-Za-z0-9._-]{1,80}$/.test(requested) || requested.indexOf('..') > -1) {
      return Promise.reject(new Error('invalid-id'));
    }
    // Mở trực tiếp từ ổ đĩa (file://): trình duyệt chặn fetch() JSON → dùng ngay dữ liệu nhúng sẵn, không gọi fetch để console sạch lỗi CORS.
    if (location.protocol === 'file:' || typeof fetch !== 'function') {
      try { return Promise.resolve(useFallback('file-protocol')); } catch (e) { return Promise.reject(e); }
    }

    return fetch(CONFIG.DATA_DIR + encodeURIComponent(fileId) + '.json', { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('http-' + res.status);
        return res.json();
      })
      .then(function (data) { state.origin = 'network'; return data; })
      .catch(function (err) {
        // file:// → fetch bị chặn (CORS); mất mạng/404 → thử dữ liệu nhúng sẵn
        return useFallback(err && err.message || 'fetch-failed');
      });
  }

  function showError(err) {
    $('#stateLoading').hidden = true;
    var box = $('#stateError');
    var isFile = location.protocol === 'file:';
    var id = state.id || '';
    var msg;
    if (err && err.message === 'invalid-id') {
      msg = 'Mã di tích trong đường dẫn (<code>?id=</code>) không hợp lệ.';
    } else if (isFile) {
      msg = 'Bạn đang mở trực tiếp từ ổ đĩa (<code>file://</code>) nên trình duyệt chặn đọc file JSON của di tích <code>' + esc(id) + '</code>. ' +
        'Hãy chạy qua máy chủ web (ví dụ <code>python -m http.server</code>) hoặc GitHub Pages.';
    } else {
      msg = 'Không tìm thấy hoặc không tải được dữ liệu của di tích <code>' + esc(id) + '</code>. Hãy kiểm tra lại tham số <code>?id=</code> và kết nối mạng.';
    }
    box.innerHTML = '<h2>Chưa mở được hồ sơ di sản</h2><p>' + msg + '</p>' +
      '<p><a class="btn btn--primary" href="?id=' + encodeURIComponent(CONFIG.DEFAULT_ID) + '">Mở hồ sơ mặc định</a> ' +
      '<button type="button" class="btn btn--ghost" onclick="location.reload()">Thử lại</button></p>';
    box.hidden = false;
    document.title = 'Không tải được hồ sơ | Di sản số';
  }

  /* ---------------------------------------------------------------
     5. HERO
     --------------------------------------------------------------- */
  function isMemorial() { return state.id === 'mo-tap-the-3000-nguoi'; }
  function isMountain() { return state.id === 'nui-ba-ra'; }
  function isTaThiet() { return state.id === 'can-cu-ta-thiet'; }
  function isBuGiaMap() { return state.id === 'vuon-quoc-gia-bu-gia-map'; }
  function isChuaChan() { return state.id === 'nui-chua-chan'; }
  function isHoTriAn() { return state.id === 'ho-tri-an'; }
  function isTanHiep() { return state.id === 'nha-lao-tan-hiep'; }

  /* ---------------------------------------------------------------
     5A. HỆ THỐNG HUY HIỆU RIÊNG CHO TỪNG TRANG DI SẢN
     --------------------------------------------------------------- */
  var BADGES = {
    'tran-bien-heritage-v2': {
      name: 'Sứ giả Văn hiến Trấn Biên',
      motto: 'Tôn sư trọng đạo · Văn hiến phương Nam (1715)',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      palette: { rim1: '#f5e1a4', rim2: '#c9973f', rim3: '#8a5e18', bg1: '#1a9490', bg2: '#073c41', rib1: '#117a7c', rib2: '#06383d', accent: '#f5e1a4', sub: '#9c2f1f' },
      confetti: ['#c49a3a', '#117a7c', '#e4c777', '#9c2f1f', '#1a9490'],
      art:
        '<circle cx="100" cy="52" r="5" fill="#f5e1a4"/>' +
        '<path d="M56 76q18-4 28-14l16-10 16 10q10 10 28 14l-5 5q-14-3-24-11l-15-9-15 9q-10 8-24 11z" fill="#f5e1a4"/>' +
        '<path d="M50 93q20-4 32-13l18-10 18 10q12 9 32 13l-6 5q-16-3-28-10l-16-9-16 9q-12 7-28 10z" fill="#f5e1a4"/>' +
        '<rect x="74" y="96" width="52" height="28" rx="2" fill="#f5e1a4"/>' +
        '<rect x="81" y="102" width="6" height="22" fill="#0a4a50"/>' +
        '<rect x="113" y="102" width="6" height="22" fill="#0a4a50"/>' +
        '<path d="M93 124v-15a7 7 0 0 1 14 0v15z" fill="#0a4a50"/>' +
        '<rect x="66" y="124" width="68" height="5" rx="2.5" fill="#e4c777"/>' +
        '<path d="M82 133h36" stroke="#f5e1a4" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>',
      mini:
        '<path d="M10 31q11-3 17-10l5-5 5 5q6 7 17 10l-3 4q-9-2-14-8l-5-5-5 5q-5 6-14 8z" fill="#f5e1a4"/>' +
        '<rect x="20" y="36" width="24" height="14" rx="1.5" fill="#f5e1a4"/>' +
        '<path d="M29 50v-8a3 3 0 0 1 6 0v8z" fill="#073c41"/>'
    },
    'can-cu-ta-thiet': {
      name: 'Chiến sĩ Ký ức Căn cứ Tà Thiết',
      motto: 'Bộ Chỉ huy Miền · Rừng xanh quyết thắng',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      frame: 'octagon',
      palette: { rim1: '#ebd392', rim2: '#b58938', rim3: '#6e4d12', bg1: '#38523c', bg2: '#17291c', rib1: '#9b2226', rib2: '#5f1518', accent: '#f0d78c', sub: '#9b2226' },
      confetti: ['#b58938', '#38523c', '#e0c681', '#9b2226', '#496a4d'],
      art:
        '<path d="M52 90h96M100 42v96" stroke="#e0c681" stroke-opacity=".18" stroke-width="1"/>' +
        '<circle cx="100" cy="70" r="22" fill="#9b2226" stroke="#f0d78c" stroke-width="2.5"/>' +
        '<path d="M100 54l4.4 10.6 11.4.9-8.7 7.4 2.7 11.1L100 78l-9.8 6 2.7-11.1-8.7-7.4 11.4-.9z" fill="#f5e1a4"/>' +
        '<path d="M62 114l38-18 38 18-6 4-32-15-32 15z" fill="#f0d78c"/>' +
        '<path d="M74 114v12h52v-12" fill="none" stroke="#f0d78c" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M54 98c4 14 14 26 28 31M146 98c-4 14-14 26-28 31" fill="none" stroke="#e0c681" stroke-width="2.6" stroke-linecap="round"/>',
      mini:
        '<circle cx="32" cy="25" r="11" fill="#9b2226" stroke="#f0d78c" stroke-width="1.8"/>' +
        '<path d="M32 17l2.2 5.2 5.6.5-4.3 3.6 1.3 5.5L32 29l-4.8 2.8 1.3-5.5-4.3-3.6 5.6-.5z" fill="#f5e1a4"/>' +
        '<path d="M14 45l18-9 18 9-3 3-15-7-15 7z" fill="#f0d78c"/>'
    },
    'mo-tap-the-3000-nguoi': {
      name: 'Ghi nhớ lịch sử – Trân trọng hòa bình',
      motto: 'Tưởng niệm đồng bào · An Lộc – Bình Long (1972)',
      kicker: 'Tri ân & Tưởng niệm',
      cta: 'Đóng',
      solemn: true,
      palette: { rim1: '#e3cfa6', rim2: '#b08946', rim3: '#6b5227', bg1: '#454c54', bg2: '#24292d', rib1: '#454c54', rib2: '#24292d', accent: '#f6f5f0', sub: '#d4bd8e' },
      confetti: [],
      art:
        '<path d="M100 54c5 8 7 14 0 21-7-7-5-13 0-21z" fill="#f5e1a4"/>' +
        '<path d="M100 60c2.6 4.4 3.4 7.6 0 11.4-3.4-3.8-2.6-7 0-11.4z" fill="#fffdf6"/>' +
        '<path d="M100 84c-8 10-12 20-8 29h16c4-9 0-19-8-29z" fill="#f6f5f0"/>' +
        '<path d="M92 113c-14-3-24-11-27-23 11 2 20 8 25 18z" fill="#e9ddc4"/>' +
        '<path d="M108 113c14-3 24-11 27-23-11 2-20 8-25 18z" fill="#e9ddc4"/>' +
        '<path d="M84 114c-11 2-21-1-28-8 9-3 18-1 26 4z" fill="#d4bd8e"/>' +
        '<path d="M116 114c11 2 21-1 28-8-9-3-18-1-26 4z" fill="#d4bd8e"/>' +
        '<path d="M70 124q30 8 60 0" fill="none" stroke="#d4bd8e" stroke-width="2.4" stroke-linecap="round"/>',
      mini:
        '<path d="M32 14c3 4.5 4 8 0 12-4-4-3-7.5 0-12z" fill="#f5e1a4"/>' +
        '<path d="M32 29c-4.5 6-6.5 11.5-4.5 17h9c2-5.5 0-11-4.5-17z" fill="#f6f5f0"/>' +
        '<path d="M27 46c-8-1.5-13.5-6-15-13 6 1 11.5 4.5 14.5 10.5zM37 46c8-1.5 13.5-6 15-13-6 1-11.5 4.5-14.5 10.5z" fill="#d4bd8e"/>'
    },
    'nui-ba-ra': {
      name: 'Người chinh phục Di sản Núi Bà Rá',
      motto: 'Bơnom Brah · 1.767 bậc đá lên đỉnh 736 m',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      palette: { rim1: '#ebd29f', rim2: '#c58f36', rim3: '#7e571c', bg1: '#2d6a4f', bg2: '#15382a', rib1: '#2d6a4f', rib2: '#15382a', accent: '#f4dfad', sub: '#9e2a2b' },
      confetti: ['#c58f36', '#2d6a4f', '#dfc492', '#9e2a2b', '#1e4d3b'],
      art:
        '<circle cx="122" cy="64" r="13" fill="#f4dfad" opacity=".92"/>' +
        '<path d="M98 46v22M94 52h8M95 58h6" stroke="#f4dfad" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="98" cy="45" r="2.6" fill="#f4dfad"/>' +
        '<path d="M48 122l34-44 16 14 22-26 32 56z" fill="#173c2e" opacity=".55"/>' +
        '<path d="M46 124l28-38 24-22 24 26 32 34z" fill="#e9d29f"/>' +
        '<path d="M74 124l12-10-6-8 14-10-4-8 10-9" fill="none" stroke="#1e4d3b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M56 130q44 8 88 0" fill="none" stroke="#f4dfad" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>',
      mini:
        '<circle cx="43" cy="20" r="5" fill="#f4dfad"/>' +
        '<path d="M31 12v10M29 16h4" stroke="#f4dfad" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M10 47l14-18 8-8 10 12 12 14z" fill="#e9d29f"/>' +
        '<path d="M24 47l6-5-3-4 6-5" fill="none" stroke="#15382a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    'nui-chua-chan': {
      name: 'Hành hương Đệ nhị Thiên sơn',
      motto: 'Núi Chứa Chan · Chùa Bửu Quang & Cây Đa ba gốc',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      palette: { rim1: '#f5dfa8', rim2: '#c98e2b', rim3: '#7d5515', bg1: '#2d5a7b', bg2: '#132a3a', rib1: '#254d69', rib2: '#112634', accent: '#f5dfa8', sub: '#e6b85c' },
      confetti: ['#c98e2b', '#2d5a7b', '#f2d8a0', '#46789a', '#8a4a36'],
      art:
        '<circle cx="100" cy="56" r="12" fill="#f5dfa8" opacity=".9"/>' +
        '<path d="M48 118l24-30 14 10 14-24 14 24 14-10 24 30z" fill="#e6c88a"/>' +
        '<path d="M84 96q8-2 16-8 8 6 16 8l-3 3q-6-1-13-6-7 5-13 6z" fill="#173244"/>' +
        '<rect x="92" y="99" width="16" height="10" rx="1" fill="#173244"/>' +
        '<path d="M54 114h22c4 0 6-4 10-4s6 4 10 4h14M104 125h20c4 0 5-3.5 9-3.5s5 3.5 9 3.5h8" fill="none" stroke="#f5dfa8" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M60 72h14c3 0 4-3 7-3s4 3 7 3h6M114 72h14c3 0 4-3 7-3s4 3 7 3h4" fill="none" stroke="#f5dfa8" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>',
      mini:
        '<circle cx="32" cy="18" r="5" fill="#f5dfa8"/>' +
        '<path d="M10 45l11-14 6 4 5-11 5 11 6-4 11 14z" fill="#e6c88a"/>' +
        '<path d="M14 48h16c3 0 4-3 7-3s4 3 7 3h8" fill="none" stroke="#f5dfa8" stroke-width="2.2" stroke-linecap="round"/>'
    },
    'vuon-quoc-gia-bu-gia-map': {
      name: 'Người giữ rừng xanh Bù Gia Mập',
      motto: 'Bảo tồn đa dạng sinh học · Rừng nguyên sinh',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      palette: { rim1: '#ecd29e', rim2: '#c88a2e', rim3: '#744c18', bg1: '#1f6b48', bg2: '#0d3022', rib1: '#1f6b48', rib2: '#0d3022', accent: '#f0dfbc', sub: '#2a7b76' },
      confetti: ['#1f6b48', '#c88a2e', '#2a7b76', '#e2c18b', '#14452f'],
      art:
        '<path d="M74 56q10-6 18 0q8-6 18 0" fill="none" stroke="#f0dfbc" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="100" cy="79" r="21" fill="#e8cfa0"/>' +
        '<circle cx="80" cy="88" r="14" fill="#d9bc82"/>' +
        '<circle cx="120" cy="88" r="14" fill="#d9bc82"/>' +
        '<path d="M100 84v34M100 98l-12-9M100 94l12-8" stroke="#14452f" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M56 122q22-8 44 0t44 0" fill="none" stroke="#7fd1c6" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M64 130q18-6 36 0t36 0" fill="none" stroke="#f0dfbc" stroke-width="2" stroke-linecap="round" opacity=".75"/>',
      mini:
        '<circle cx="32" cy="24" r="10" fill="#e8cfa0"/>' +
        '<circle cx="22" cy="29" r="7" fill="#d9bc82"/>' +
        '<circle cx="42" cy="29" r="7" fill="#d9bc82"/>' +
        '<path d="M32 26v18" stroke="#0d3022" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M14 48q9-4 18 0t18 0" fill="none" stroke="#7fd1c6" stroke-width="2.4" stroke-linecap="round"/>'
    },
    'ho-tri-an': {
      name: 'Kỹ sư nhí Dòng điện Trị An',
      motto: 'Thủy điện lớn nhất miền Nam · 400 MW trên sông Đồng Nai',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      frame: 'turbine',
      palette: { rim1: '#f8e3b2', rim2: '#d49a2a', rim3: '#82570e', bg1: '#1c7291', bg2: '#072b38', rib1: '#135d78', rib2: '#072b38', accent: '#f8e3b2', sub: '#c85a17' },
      confetti: ['#176b87', '#d49a2a', '#2986a3', '#c85a17', '#ecc468'],
      art:
        '<path d="M104 45L86 76h14l-5 20 19-30h-14z" fill="#f8e3b2"/>' +
        '<path d="M58 96h84l-6 18H64z" fill="#e6c478"/>' +
        '<path d="M74 96v18M87 96v18M100 96v18M113 96v18M126 96v18" stroke="#0a3b4d" stroke-width="2.6"/>' +
        '<path d="M54 122q11-6 23 0t23 0 23 0 23 0" fill="none" stroke="#9be0f5" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M62 131q10-5 19 0t19 0 19 0 19 0" fill="none" stroke="#f8e3b2" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>',
      mini:
        '<path d="M34 12L24 29h8l-3 12 11-18h-8z" fill="#f8e3b2"/>' +
        '<path d="M14 44q9-4 18 0t18 0" fill="none" stroke="#9be0f5" stroke-width="2.8" stroke-linecap="round"/>' +
        '<path d="M18 51q7-3 14 0t14 0" fill="none" stroke="#f8e3b2" stroke-width="2" stroke-linecap="round"/>'
    },
    'nha-lao-tan-hiep': {
      name: 'Ngọn lửa Kiên trung Tân Hiệp',
      motto: 'Ý chí bất khuất · Phá khám Tân Hiệp (02/12/1956)',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      palette: { rim1: '#ead08f', rim2: '#c09138', rim3: '#755315', bg1: '#633934', bg2: '#261918', rib1: '#9b2226', rib2: '#5c1417', accent: '#f3dc9c', sub: '#9b2226' },
      confetti: ['#c09138', '#9b2226', '#633934', '#e2c27b', '#7a463f'],
      art:
        '<path d="M66 64v54M78 68v46M122 68v46M134 64v54" stroke="#e2c27b" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>' +
        '<path d="M78 88l-14-6M122 88l14-6" stroke="#f3dc9c" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M100 50c12 14 18 24 14 38-3 10-10 15-14 17-4-2-11-7-14-17-4-14 2-24 14-38z" fill="#c9362b"/>' +
        '<path d="M100 62c7 9 10 16 7 25-2 6-5 9-7 11-2-2-5-5-7-11-3-9 0-16 7-25z" fill="#f5e1a4"/>' +
        '<path d="M91 106h18l-3 22H94z" fill="#e2c27b"/>' +
        '<path d="M84 106h32" stroke="#f5e1a4" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M100 40l2.2 5 5.4.5-4.1 3.5 1.3 5.2L100 51.4l-4.8 2.8 1.3-5.2-4.1-3.5 5.4-.5z" fill="#f5e1a4"/>',
      mini:
        '<path d="M17 20v24M47 20v24" stroke="#e2c27b" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M32 13c7 8 10 14 8 22-2 6-6 9-8 10-2-1-6-4-8-10-2-8 1-14 8-22z" fill="#c9362b"/>' +
        '<path d="M32 21c4 5 5.5 9 4 14-1 3.5-3 5-4 6-1-1-3-2.5-4-6-1.5-5 0-9 4-14z" fill="#f5e1a4"/>' +
        '<rect x="28" y="45" width="8" height="8" rx="1" fill="#e2c27b"/>'
    },
    'chua-ong': {
      name: 'Người gìn giữ Di sản Thất Phủ Cổ Miếu',
      motto: 'Chùa Ông Cù Lao Phố · Giao lưu văn hóa (1684)',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      palette: { rim1: '#f7e2a6', rim2: '#d49e35', rim3: '#875d12', bg1: '#9c2822', bg2: '#4d1311', rib1: '#1d5c5c', rib2: '#0f3636', accent: '#f7e2a6', sub: '#1d5c5c' },
      confetti: ['#d49e35', '#9c2822', '#f7e2a6', '#1d5c5c', '#c85a17'],
      art:
        '<circle cx="100" cy="57" r="6" fill="#f7e2a6"/>' +
        '<path d="M54 78q16-2 26-14l20-8 20 8q10 12 26 14l-5 6q-15-2-25-11l-16-6-16 6q-10 9-25 11z" fill="#f7e2a6"/>' +
        '<rect x="74" y="84" width="52" height="32" rx="2" fill="#f7e2a6"/>' +
        '<path d="M88 116V98a12 12 0 0 1 24 0v18z" fill="#5c1614"/>' +
        '<ellipse cx="64" cy="96" rx="5.5" ry="7.5" fill="#d49e35" stroke="#f7e2a6" stroke-width="1.5"/>' +
        '<ellipse cx="136" cy="96" rx="5.5" ry="7.5" fill="#d49e35" stroke="#f7e2a6" stroke-width="1.5"/>' +
        '<path d="M56 125q22-6 44 0t44 0" fill="none" stroke="#f7e2a6" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>',
      mini:
        '<circle cx="32" cy="17" r="2.8" fill="#f7e2a6"/>' +
        '<path d="M10 30q10-2 16-8l6-3 6 3q6 6 16 8l-3 4q-9-2-15-7l-4-2-4 2q-6 5-15 7z" fill="#f7e2a6"/>' +
        '<rect x="20" y="34" width="24" height="15" rx="1.5" fill="#f7e2a6"/>' +
        '<path d="M27 49v-8a5 5 0 0 1 10 0v8z" fill="#5c1614"/>'
    },
    'soc-bom-bo': {
      name: 'Nhịp chày Di sản Sóc Bom Bo',
      motto: 'Tiếng chày trên Sóc Bom Bo · Văn hóa dân tộc S\'tiêng',
      kicker: 'Chúc mừng em!',
      cta: 'Tuyệt vời!',
      frame: 'brocade',
      palette: { rim1: '#f3d287', rim2: '#c98f2b', rim3: '#7d5314', bg1: '#6e4028', bg2: '#2e1a10', rib1: '#b83a24', rib2: '#6b1f12', accent: '#f3d287', sub: '#c84323' },
      confetti: ['#c98f2b', '#b83a24', '#6e4028', '#f0c975', '#d96b27'],
      art:
        '<path d="M100 46c7 9 9 15 0 24-9-9-7-15 0-24z" fill="#e86a2c"/>' +
        '<path d="M100 53c3.5 5 4.5 9 0 13-4.5-4-3.5-8 0-13z" fill="#f8e3a8"/>' +
        '<path d="M70 66l60 36M130 66l-60 36" stroke="#f3d287" stroke-width="5.2" stroke-linecap="round"/>' +
        '<path d="M74 98h52l-6 24H80z" fill="#e2b969"/>' +
        '<path d="M80 122h40l4 6H76z" fill="#c98f2b"/>' +
        '<path d="M62 114l6-6 6 6 6-6M120 114l6-6 6 6 6-6" fill="none" stroke="#f3d287" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>',
      mini:
        '<path d="M32 11c4 5 5 8.5 0 13-5-4.5-4-8 0-13z" fill="#e86a2c"/>' +
        '<path d="M17 22l30 18M47 22L17 40" stroke="#f3d287" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M20 39h24l-3 12H23z" fill="#e2b969"/>'
    }
  };
  BADGES['van-mieu-tran-bien'] = BADGES['tran-bien-heritage-v2'];

  function getBadgeSpec() {
    return BADGES[state.id] || BADGES['tran-bien-heritage-v2'];
  }
  function badgeName() {
    var spec = getBadgeSpec();
    return (spec && spec.name) || CONFIG.BADGE_NAME;
  }
  function badgeSvg(spec, mode) {
    var p = spec.palette, id = (mode || 'full') + '-' + (state.id || 'default').replace(/[^a-z0-9]/gi, '');
    if (mode === 'mini') {
      return '<svg class="award__svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="mr-' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p.rim1 + '"/><stop offset="1" stop-color="' + p.rim3 + '"/></linearGradient>' +
        '<linearGradient id="mb-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p.bg1 + '"/><stop offset="1" stop-color="' + p.bg2 + '"/></linearGradient></defs>' +
        '<circle cx="32" cy="32" r="30" fill="url(#mr-' + id + ')"/><circle cx="32" cy="32" r="25.5" fill="url(#mb-' + id + ')" stroke="' + p.rim1 + '" stroke-width="1.4" stroke-opacity=".85"/>' +
        spec.mini + '</svg>';
    }
    var cy = spec.solemn ? 100 : 90;
    var dy = spec.solemn ? 10 : 0;
    var ribbons = spec.solemn ? '' :
      '<path d="M62 138L44 196l26-12 14 16 12-50z" fill="url(#rb-' + id + ')"/>' +
      '<path d="M138 138l18 58-26-12-14 16-12-50z" fill="url(#rb-' + id + ')"/>' +
      '<path d="M56 184l14-46M144 184l-14-46" stroke="' + p.rim1 + '" stroke-width="1.6" stroke-opacity=".55"/>';
    var outerRim = '';
    if (spec.frame === 'octagon') {
      outerRim = '<polygon points="100,12 155,35 178,90 155,145 100,168 45,145 22,90 45,35" fill="url(#rm-' + id + ')" stroke="' + p.rim3 + '" stroke-width="2"/>';
    } else if (spec.frame === 'turbine') {
      outerRim = '<circle cx="100" cy="' + cy + '" r="79" fill="none" stroke="' + p.rim2 + '" stroke-width="6" stroke-dasharray="10 6.5"/>' +
        '<circle cx="100" cy="' + cy + '" r="75" fill="url(#rm-' + id + ')"/>';
    } else if (spec.frame === 'brocade') {
      outerRim = '<circle cx="100" cy="' + cy + '" r="78" fill="url(#rm-' + id + ')"/>' +
        '<circle cx="100" cy="' + cy + '" r="71" fill="none" stroke="' + p.bg2 + '" stroke-width="2.2" stroke-dasharray="6 4"/>';
    } else {
      outerRim = '<circle cx="100" cy="' + cy + '" r="78" fill="url(#rm-' + id + ')"/>';
    }
    var innerRing = spec.solemn
      ? '<circle cx="100" cy="' + cy + '" r="65" fill="url(#bg-' + id + ')" stroke="' + p.rim1 + '" stroke-width="2" stroke-opacity=".85"/>' +
        '<circle cx="100" cy="' + cy + '" r="59" fill="none" stroke="' + p.rim1 + '" stroke-width="1" stroke-opacity=".4"/>'
      : '<circle cx="100" cy="' + cy + '" r="64" fill="url(#bg-' + id + ')" stroke="' + p.rim1 + '" stroke-width="3" stroke-dasharray="4 5"/>' +
        '<circle cx="100" cy="' + cy + '" r="58" fill="none" stroke="' + p.rim1 + '" stroke-width="1" stroke-opacity=".35"/>';
    return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="rm-' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p.rim1 + '"/><stop offset=".5" stop-color="' + p.rim2 + '"/><stop offset="1" stop-color="' + p.rim3 + '"/></linearGradient>' +
      '<linearGradient id="bg-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p.bg1 + '"/><stop offset="1" stop-color="' + p.bg2 + '"/></linearGradient>' +
      '<linearGradient id="rb-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p.rib1 + '"/><stop offset="1" stop-color="' + p.rib2 + '"/></linearGradient>' +
      '</defs>' + ribbons + outerRim + innerRing +
      (dy ? '<g transform="translate(0,' + dy + ')">' + spec.art + '</g>' : spec.art) + '</svg>';
  }
  function updateFavicon(spec) {
    var link = $('link[rel="icon"]');
    if (!link || !spec) return;
    var p = spec.palette;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="' + p.bg2 + '"/><circle cx="32" cy="32" r="27" fill="none" stroke="' + p.rim2 + '" stroke-width="2.5"/>' + spec.mini + '</svg>';
    link.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(svg));
  }

  function renderHero(d) {
    var ov = d.overview || {}, md = d.metadata || {}, hc = ov.heritage_classification || {}, cl = ov.current_location || {};
    var name = ov.official_name || md.title || 'Di tích';
    var imgs = arr(d.gallery).filter(function (g) { return isHttp(g.url); });
    var hero = imgs.filter(function (g) { return g.id === 'IMG-01'; })[0] || imgs[0];

    var badgeText = '';
    if (isHoTriAn()) {
      badgeText = 'Công trình trọng điểm quốc gia · Thủy điện lớn nhất miền Nam (400 MW)';
    } else if (hc.type || hc.level) {
      badgeText = (hc.type || '') + ' ' + String(hc.level || '').replace(/^Di tích\s*/i, '');
      if (hc.ranking_year) badgeText += ' (' + hc.ranking_year + ')';
    }

    var ov45 = (d.audio_guides && d.audio_guides.overview_scripts && d.audio_guides.overview_scripts.short_30_45s) || null;
    var secs = ov45 && /(\d+)\D*$/.exec(String(ov45.duration_estimate_seconds || ''));
    var audioLabel = ov45 ? 'Nghe ' + (secs ? secs[1] + ' giây' : 'thuyết minh') : '';
    var hasQuiz = arr(d.quiz && d.quiz.questions).length > 0;

    var html = '';
    if (hero) {
      html += '<img class="hero__img js-img js-img--hero" src="' + esc(wmThumb(hero.url, 1280)) + '" data-full="' + esc(hero.url) + '" alt="' + esc(hero.title || name) + '" fetchpriority="high">';
    }
    html += '<div class="hero__shade" aria-hidden="true"></div><div class="hero__inner">' +
      '<p class="hero__eyebrow"><span class="nfc-dot" aria-hidden="true"></span>' + esc(md.project_name || 'Di sản số và văn hóa số') + '</p>' +
      '<h1 class="hero__title" id="heroTitle">' + esc(name) + '</h1>' +
      (isMountain() ? '<p class="hero__addr">Bơnom Brah – Ngọn núi Thần</p>' : '') +
      (isChuaChan() ? '<p class="hero__addr hero__sub">Núi Gia Lào · Đệ nhị thiên sơn (~837 m)</p>' : '') +
      (isHoTriAn() ? '<p class="hero__addr hero__sub">Sông Đồng Nai · 400 MW (+200 MW mở rộng) · Hồ ~323 km²</p>' : '') +
      (isHoTriAn() ? '<p class="hero__addr">Phường Trị An &amp; 8 xã ven hồ, thành phố Đồng Nai</p>' : (has(cl.full_address) ? '<p class="hero__addr">' + esc(cl.full_address) + '</p>' : '')) +
      (isMountain() ? '<p class="hero__seal"><span class="seal">Di tích cấp Quốc gia (1995) • Cao thứ 3 Nam Bộ (723–736 m)</span></p>' : '') +
      (badgeText && !isMountain() ? '<p class="hero__seal"><span class="seal"><span aria-hidden="true">★</span> ' + esc(badgeText) + '</span></p>' : '') +
      '<div class="hero__actions">' +
      (ov45 ? '<button type="button" class="btn btn--gold" data-action="hero-audio">' + icon('audio') + ' ' + esc(audioLabel) + '</button>' : '') +
      (isMemorial() ? '<button type="button" class="btn btn--glass" data-action="memorial">Dâng hoa / Thắp nến tưởng niệm</button>' : (hasQuiz ? '<button type="button" class="btn btn--glass" data-action="hero-quiz">' + icon('quiz') + ' Thử thách Quiz</button>' : '')) +
      '</div>' + (isMemorial() ? '<p class="memorial-count" aria-live="polite">' + (Number(store('heritage-memorial:' + state.id)) || 0) + ' lượt tưởng niệm trên thiết bị này</p>' : '') + '</div>';
    if (hero && has(hero.author)) {
      html += '<p class="hero__credit">Ảnh: ' + esc(hero.author) + (has(hero.license) ? ' · ' + esc(hero.license) : '') + '</p>';
    }
    $('#hero').innerHTML = html;
    document.title = name + ' | ' + (md.project_name || 'Di sản số và văn hóa số');
  }

  /* ---------------------------------------------------------------
     6. KHỐI ĐỊNH DANH HÀNH CHÍNH 3 MỐC
     --------------------------------------------------------------- */
  function shortPeriod(p, i) {
    var m = /(\d{2}\/\d{2}\/\d{4})/.exec(p || '');
    if (!m) return p || ('Mốc ' + (i + 1));
    return (/^\s*Trước/i.test(p) ? 'Trước ' : 'Từ ') + m[1];
  }
  function legalRefs(text) {
    var out = [], re = /Nghị quyết số\s+(\d+)\//gi, m;
    while ((m = re.exec(text || ''))) out.push('NQ ' + m[1]);
    return out.length ? out.join(' & ') : '';
  }

  function renderAdmin(d) {
    var host = $('#admin');
    var cl = (d.overview && d.overview.current_location) || {};
    var chain = arr(cl.administrative_chain);
    if (!chain.length) { host.hidden = true; return; }
    var wards = arr(cl.merged_from_wards_2025);
    state.adminIdx = chain.length - 1;

    var steps = chain.map(function (c, i) {
      var ref = legalRefs(c.legal_basis) || (i === 0 ? 'Địa danh cũ' : '');
      return '<button type="button" class="step" role="tab" data-action="admin-step" data-i="' + i + '" aria-selected="false" id="step-' + i + '" aria-controls="adminDetail">' +
        '<span class="step__no">' + (i + 1) + '</span>' +
        '<span class="step__date">' + esc(shortPeriod(c.period, i)) + '</span>' +
        '<span class="step__ref">' + esc(ref) + '</span></button>' +
        (i < chain.length - 1 ? '<span class="step__arrow" aria-hidden="true">›</span>' : '');
    }).join('');

    host.innerHTML =
      '<div class="admin">' +
      '<div class="admin__head"><h2 class="admin__title">Định danh hành chính</h2>' +
      '<p class="admin__hint">' + (isHoTriAn() ? 'Địa bàn công trình &amp; lòng hồ đổi tên theo ' : 'Địa chỉ di tích đổi tên theo ') + chain.length + ' mốc – chạm từng mốc để so sánh</p></div>' +
      '<div class="steps" role="tablist" aria-label="Các mốc hành chính">' + steps + '</div>' +
      '<div class="admin__detail" id="adminDetail" role="tabpanel" aria-live="polite"></div>' +
      (wards.length ? '<div class="admin__wards"><p><strong>' + esc(isHoTriAn() ? 'Phường Trị An' : (cl.ward || 'Phường mới')) + '</strong>' + (isHoTriAn() ? ' (cụm công trình đầu mối)' : '') + ' hợp nhất từ ' + wards.length + ' đơn vị cũ:</p>' +
        '<ul class="chips">' + wards.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<button type="button" class="btn btn--outline btn--block" data-action="legal">' + icon('scale') + ' Xem căn cứ pháp lý</button>' +
      '</div>';
    host.hidden = false;
    setAdminStep(state.adminIdx);
  }

  function setAdminStep(i) {
    var cl = state.data.overview.current_location, chain = arr(cl.administrative_chain), c = chain[i];
    if (!c) return;
    state.adminIdx = i;
    $$('.step', $('#admin')).forEach(function (b, idx) {
      var on = idx === i;
      b.classList.toggle('is-active', on);
      b.classList.toggle('is-past', idx < i);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    var last = i === chain.length - 1;
    var note = c.note || c.legal_basis || '';
    var detail = $('#adminDetail');
    detail.setAttribute('aria-labelledby', 'step-' + i);
    detail.innerHTML =
      '<p class="admin__period">' + esc(c.period) + (last ? ' <span class="pill pill--now">Hiện nay</span>' : '') + '</p>' +
      '<p class="admin__unit">' + esc(c.unit) + '</p>' +
      (last && has(cl.governance_model) ? '<p class="admin__model">' + esc(cl.governance_model) + '</p>' : '') +
      (has(note) ? '<p class="admin__note ' + (c.note ? '' : 'is-clamp') + '">' + esc(note) + '</p>' : '') +
      metaRow(c.verification_status, c.source_ids);
  }

  function openLegal() {
    var cl = state.data.overview.current_location, chain = arr(cl.administrative_chain), wards = arr(cl.merged_from_wards_2025);
    var html = '<ol class="legal">' + chain.map(function (c, i) {
      return '<li><span class="legal__no">' + (i + 1) + '</span><div>' +
        '<p class="legal__period">' + esc(c.period) + '</p>' +
        '<p class="legal__unit">' + esc(c.unit) + '</p>' +
        (has(c.legal_basis) ? '<p class="legal__basis">' + esc(c.legal_basis) + '</p>' : '') +
        (has(c.note) ? '<p class="legal__basis">' + esc(c.note) + '</p>' : '') +
        metaRow(c.verification_status, c.source_ids) + '</div></li>';
    }).join('') + '</ol>';
    if (wards.length) {
      html += '<h3 class="dlg__sub">Các đơn vị hợp nhất thành ' + esc(cl.ward || 'phường mới') + '</h3><ul class="chips">' +
        wards.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>';
    }
    if (has(cl.verified_at)) html += '<p class="muted small">Rà soát địa giới hành chính ngày ' + esc(fmtDate(cl.verified_at)) + '.</p>';
    openModal({ kicker: 'Căn cứ pháp lý', title: 'Biến đổi địa giới hành chính', html: html });
  }

  /* ---------------------------------------------------------------
     7. TAB 1 – TỔNG QUAN & LỊCH SỬ
     --------------------------------------------------------------- */
  var INTRO_LEVELS = [
    ['ultra_short', 'Siêu ngắn 1 phút'],
    ['website_intro', 'Giới thiệu'],
    ['in_depth', 'Chuyên sâu']
  ];

  function introHtml(key) {
    var it = (state.data.overview.introductions || {})[key];
    if (!it) return '';
    return '<div class="reader">' + paras(it.text) + '</div>' +
      '<div class="meta-row">' + (it.word_count ? '<span class="tag">~' + esc(it.word_count) + ' từ</span>' : '') + vBadge(it.verification_status) + srcRefs(it.source_ids) + '</div>';
  }

  function quickFacts(ov) {
    var rows = [], hc = ov.heritage_classification || {}, ma = ov.managing_agency || {}, as = ov.area_and_scale || {}, hl = ov.historical_location || {};
    var others = arr(ov.common_names).concat(arr(ov.historical_names)).filter(function (n) { return n !== ov.official_name; });
    if (others.length) rows.push(['Tên gọi khác', esc(others.join(' · '))]);
    if (hc.legal_decision) rows.push([isHoTriAn() ? 'Phân loại pháp lý' : 'Xếp hạng', esc((hc.type || '') + (hc.level ? ' · ' + hc.level : '') + (hc.ranking_year ? ' – ' + hc.ranking_year : '')) + '<br><span class="muted">' + esc(hc.legal_decision) + '</span>' + metaRow(hc.verification_status, hc.source_ids)]);
    if (hl.at_founding_1715 && hl.at_founding_1715.text) rows.push(['Vị trí khi khởi dựng', esc(hl.at_founding_1715.text) + (hl.at_founding_1715.note ? '<br><span class="muted">' + esc(hl.at_founding_1715.note) + '</span>' : '') + metaRow(hl.at_founding_1715.verification_status, hl.at_founding_1715.source_ids)]);
    if (ma.name) rows.push(['Đơn vị quản lý', esc(ma.name) + (ma.post_2026_restructuring_note ? '<br><span class="muted">' + esc(ma.post_2026_restructuring_note) + '</span>' : '') + metaRow(ma.verification_status, ma.source_ids)]);
    if (as.summary) rows.push(['Diện tích & quy mô', esc(as.summary) + metaRow(as.verification_status, as.source_ids)]);
    if (!rows.length) return '';
    return '<details class="acc"><summary><span>' + (isHoTriAn() ? 'Hồ sơ nhanh: tên gọi, phân loại, quản lý, quy mô' : 'Hồ sơ nhanh: tên gọi, xếp hạng, quản lý, quy mô') + '</span></summary><div class="acc__body"><dl class="facts">' +
      rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl></div></details>';
  }

  function timelineHtml(items) {
    if (!items.length) return '';
    return '<section class="block" aria-labelledby="h-timeline"><h2 class="block__title" id="h-timeline">Dòng thời gian lịch sử <span class="count">' + items.length + ' mốc</span></h2>' +
      '<ol class="timeline">' + items.map(function (t) {
        var deep = [['Bối cảnh', t.historical_context], ['Ý nghĩa', t.significance], ['Tác động đến di tích', t.impact_on_site]].filter(function (x) { return has(x[1]); });
        return '<li class="tl"><div class="tl__year"><strong>' + esc(t.year_or_period) + '</strong>' + (has(t.exact_date) ? '<span>' + esc(fmtDate(t.exact_date)) + '</span>' : '') + '</div>' +
          '<div class="tl__body"><h3 class="tl__title">' + esc(t.title) + '</h3><p>' + esc(t.content) + '</p>' +
          (deep.length ? '<details class="more"><summary>Bối cảnh · Ý nghĩa · Tác động</summary><div class="more__body">' +
            deep.map(function (x) { return '<div class="kv"><h4>' + esc(x[0]) + '</h4><p>' + esc(x[1]) + '</p></div>'; }).join('') +
            metaRow(t.verification_status, t.source_ids) + '</div></details>' : '') +
          '</div></li>';
      }).join('') + '</ol></section>';
  }

  function valuesHtml(items) {
    if (!items.length) return '';
    return '<section class="block" aria-labelledby="h-values"><h2 class="block__title" id="h-values">Giá trị di sản <span class="count">' + items.length + '</span></h2>' +
      '<div class="values">' + items.map(function (v, i) {
        return '<button type="button" class="value" data-action="value" data-i="' + i + '"><span class="value__no" aria-hidden="true">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
          '<span class="value__cat">' + esc(v.category) + '</span><span class="value__title">' + esc(v.title) + '</span><span class="value__more" aria-hidden="true">Chạm để xem ›</span></button>';
      }).join('') + '</div></section>';
  }

  function openValue(i) {
    var v = arr(state.data.heritage_values)[i];
    if (!v) return;
    var html = '<p class="reader-p">' + esc(v.argument) + '</p>' +
      (arr(v.observable_evidence).length ? '<h3 class="dlg__sub">Bằng chứng có thể quan sát</h3>' + list(v.observable_evidence) : '') +
      metaRow(v.verification_status, v.source_ids);
    openModal({ kicker: v.category, title: v.title, html: html });
  }

  function renderOverview(d) {
    var ov = d.overview || {}, intro = ov.introductions || {};
    var levels = INTRO_LEVELS.filter(function (l) { return intro[l[0]]; });
    if (levels.length && !intro[state.introKey]) state.introKey = levels[0][0];

    var html = isMemorial() ? '<aside class="callout callout--note"><h2 class="callout__title">Ứng xử nơi tưởng niệm</h2><p>Giữ yên lặng, ăn mặc chỉnh tề và tránh tạo dáng chụp ảnh thiếu tôn trọng. Đây là khuyến nghị ứng xử; nội quy tại di tích cần được đối chiếu thực địa.</p></aside>' : '';
    if (isChuaChan()) {
      html += '<section class="peak-summary" aria-label="Thông số nổi bật Núi Chứa Chan">' +
        '<div class="peak-stat"><span class="peak-stat__k">Độ cao đỉnh</span><strong>~837 m</strong><small>Cao thứ hai Nam Bộ · Đệ nhị thiên sơn</small></div>' +
        '<div class="peak-stat"><span class="peak-stat__k">Chùa Bửu Quang</span><strong>~600–660 m</strong><small>Chùa Gia Lào ẩn trong hang Hàm Rồng</small></div>' +
        '<div class="peak-stat"><span class="peak-stat__k">Cây đa ba gốc</span><strong>Cao ~30 m</strong><small>Kỳ quan sinh thái đa ký sinh một ngọn</small></div>' +
        '<div class="peak-stat"><span class="peak-stat__k">Lộ trình tiếp cận</span><strong>Cáp treo & Leo bộ</strong><small>Cáp >1,3 km · Đường Chùa · Cột điện 20–145</small></div>' +
        '</section>';
    }
    if (isHoTriAn()) {
      html += '<section class="hydro-summary" aria-label="Thông số chính Thủy điện và Hồ Trị An">' +
        '<div class="hydro-stat"><span class="hydro-stat__k">Công suất phát điện</span><strong>400 MW (+200 MW)</strong><small>4 tổ máy hiện hữu · Mở rộng 2025–2027</small></div>' +
        '<div class="hydro-stat"><span class="hydro-stat__k">Lòng hồ Trị An</span><strong>~323 km² · 2,76 tỷ m³</strong><small>Mực nước 50–62 m · &gt;70 đảo lớn nhỏ</small></div>' +
        '<div class="hydro-stat"><span class="hydro-stat__k">Đập chính &amp; Đập tràn</span><strong>420 m · 8 khoang</strong><small>Đập tràn 150 m · Xả lũ tới 18.450 m³/s</small></div>' +
        '<div class="hydro-stat"><span class="hydro-stat__k">Sinh thái &amp; Hạ du</span><strong>Đảo Ó – Đồng Trường</strong><small>Cắt lũ, đẩy mặn, cấp nước cho Nam Bộ</small></div>' +
        '</section>';
    }
    if (levels.length) {
      html += '<section class="block"><h2 class="block__title">Đọc theo mức bạn muốn</h2>' +
        '<div class="seg" role="group" aria-label="Mức đọc">' + levels.map(function (l) {
          return '<button type="button" class="seg__btn' + (l[0] === state.introKey ? ' is-active' : '') + '" data-action="intro" data-key="' + l[0] + '" aria-pressed="' + (l[0] === state.introKey) + '">' + esc(l[1]) + '</button>';
        }).join('') + '</div><div class="intro" id="introBody" aria-live="polite">' + introHtml(state.introKey) + '</div></section>';
    }
    if (arr(ov.key_highlights).length) {
      html += '<section class="block"><h2 class="block__title">Điểm nổi bật</h2><ol class="highlights">' +
        ov.key_highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ol></section>';
    }
    if (arr(ov.why_worth_exploring).length) {
      html += '<section class="block"><h2 class="block__title">Vì sao đáng khám phá</h2>' + list(ov.why_worth_exploring, 'bullets bullets--gold') + '</section>';
    }
    if (arr(ov.before_you_visit).length) {
      html += '<section class="callout callout--warm"><h2 class="callout__title">Trước khi bạn đến</h2>' + list(ov.before_you_visit, 'bullets') + '</section>';
    }
    html += quickFacts(ov);
    html += timelineHtml(arr(d.historical_timeline));
    html += valuesHtml(arr(d.heritage_values));
    $('#panel-overview').innerHTML = html;
  }

  /* ---------------------------------------------------------------
     8. TAB 2 – HÀNH TRÌNH & KIẾN TRÚC
     --------------------------------------------------------------- */
  var LC_DEFS = [
    ['observe', 'Quan sát', 'observe'],
    ['compare', 'So sánh', 'compare'],
    ['find', 'Tìm kiếm', 'find'],
    ['think', 'Suy ngẫm', 'think']
  ];

  function lookCloser(lc) {
    if (!lc) return '';
    var cards = LC_DEFS.filter(function (d) { return has(lc[d[0]]); });
    if (!cards.length) return '';
    return '<div class="lc"><p class="lc__title">' + icon('observe') + ' Nhìn kỹ hơn <span>Look Closer</span></p><div class="lc__grid">' +
      cards.map(function (d) {
        return '<button type="button" class="lc__card lc__card--' + d[0] + '" data-action="lc" aria-expanded="false">' +
          '<span class="lc__label">' + icon(d[2]) + ' ' + d[1] + '</span><span class="lc__text">' + esc(lc[d[0]]) + '</span><span class="lc__toggle" aria-hidden="true">Mở rộng</span></button>';
      }).join('') + '</div></div>';
  }

  function archCard(a, opts) {
    opts = opts || {};
    var vals = a.values || {};
    var VALS = [['architectural', 'Giá trị kiến trúc'], ['historical', 'Giá trị lịch sử'], ['cultural_symbolic', 'Ý nghĩa văn hóa – biểu tượng'], ['ecological', 'Giá trị sinh thái'], ['educational', 'Giá trị giáo dục'], ['cultural', 'Giá trị văn hóa']];
    var imgs = arr(state.data.gallery).filter(function (g) { return isHttp(g.url) && arr(g.related_architecture_ids).indexOf(a.id) > -1; });
    var deep = '';
    [['Mô tả mở rộng', a.extended_description], ['Hình thức kiến trúc', a.architectural_form], ['Kết cấu & vật liệu', a.structure_and_materials],
      ['Mái, cột, cửa, trang trí', a.roof_columns_doors_decor], ['Bối cảnh xây dựng & trùng tu', a.construction_and_restoration_context]].forEach(function (x) {
      if (has(x[1])) deep += '<div class="kv"><h4>' + esc(x[0]) + '</h4><p>' + esc(x[1]) + '</p></div>';
    });
    if (arr(a.identifying_features).length) deep += '<div class="kv"><h4>Dấu hiệu nhận biết</h4>' + list(a.identifying_features) + '</div>';
    VALS.forEach(function (v) { if (has(vals[v[0]])) deep += '<div class="kv kv--val"><h4>' + v[1] + '</h4><p>' + esc(vals[v[0]]) + '</p></div>'; });
    if (has(a.field_verification_notes)) deep += '<p class="note note--warn"><strong>Cần đối chiếu thực địa:</strong> ' + esc(a.field_verification_notes) + '</p>';

    var others = arr(a.other_names).filter(function (n) { return n !== a.name; });
    return '<details class="arch" ' + (opts.nested ? '' : 'id="arch-' + esc(a.id) + '"') + (opts.open ? ' open' : '') + '>' +
      '<summary><span class="arch__id">' + esc(a.id) + '</span><span class="arch__name">' + esc(a.name) + '</span>' + vBadge(a.verification_status, 'vb--sm') + '</summary>' +
      '<div class="arch__body">' +
      (others.length ? '<p class="muted small">Còn gọi: ' + esc(others.join(' · ')) + '</p>' : '') +
      (has(a.relative_position_on_axis) ? '<p class="axis">' + icon('journey') + '<span><strong>Vị trí trên trục:</strong> ' + esc(a.relative_position_on_axis) + '</span></p>' : '') +
      (has(a.role_in_complex) ? '<p class="arch__role"><strong>Vai trò:</strong> ' + esc(a.role_in_complex) + '</p>' : '') +
      (has(a.core_description) ? '<p>' + esc(a.core_description) + '</p>' : '') +
      (imgs.length ? '<div class="thumbs">' + imgs.map(function (g) {
        var gi = state.gallery.indexOf(g);
        return '<button type="button" class="thumb" data-action="gallery-open" data-i="' + gi + '" aria-label="Phóng to: ' + esc(g.title) + '"><img class="js-img" loading="lazy" src="' + esc(wmThumb(g.url, 250)) + '" data-full="' + esc(g.url) + '" alt="' + esc(g.title) + '"></button>';
      }).join('') + '</div>' : '') +
      (opts.skipLook ? '' : lookCloser(a.look_closer)) +
      (arr(a.what_to_observe).length ? '<div class="obs"><h4>' + icon('observe') + ' Cần quan sát</h4>' + list(a.what_to_observe, 'ticks') + '</div>' : '') +
      (arr(a.easily_overlooked_details).length ? '<div class="overlook"><h4>Dễ bị bỏ qua</h4>' + list(a.easily_overlooked_details, 'bullets') + '</div>' : '') +
      (arr(a.discovery_questions).length ? '<div class="obs obs--q"><h4>Câu hỏi khám phá</h4>' + list(a.discovery_questions, 'bullets') + '</div>' : '') +
      (deep ? '<details class="more"><summary>Đọc sâu: kiến trúc, vật liệu, giá trị</summary><div class="more__body">' + deep + '</div></details>' : '') +
      srcRefs(a.source_ids) +
      '</div></details>';
  }

  /** Gom các hạng mục kiến trúc vào điểm dừng: từ công trình chính của điểm dừng đến trước công trình chính của điểm dừng kế. */
  function archForStop(stops, archs, i) {
    var s = stops[i];
    if (isChuaChan()) {
      var targetIds = s && s.related_architecture_id ? [s.related_architecture_id] : [];
      if (s && s.stop_id === 'STOP-06') targetIds.push('ARCH-08');
      return archs.filter(function (a) { return targetIds.indexOf(a.id) > -1; });
    }
    if (isHoTriAn()) {
      return s && s.related_architecture_id ? archs.filter(function (a) { return a.id === s.related_architecture_id; }) : [];
    }
    var start = -1;
    archs.forEach(function (a, idx) { if (a.id === s.related_architecture_id) start = idx; });
    if (start < 0) return [];
    var end = archs.length;
    if (stops[i + 1]) {
      archs.forEach(function (a, idx) { if (a.id === stops[i + 1].related_architecture_id) end = idx; });
    }
    if (end <= start) end = start + 1;
    return archs.slice(start, end);
  }

  function stopCard(stop, i, stops, archs) {
    var linked = archForStop(stops, archs, i);
    var next = stops[i + 1];
    return '<li class="stop"><span class="stop__dot" aria-hidden="true">' + esc(stop.order || i + 1) + '</span>' +
      '<details class="stop__card" id="stop-' + esc(stop.stop_id) + '"' + (i === 0 ? ' open' : '') + '>' +
      '<summary><span class="stop__meta"><span class="tag tag--stage">' + esc(stop.stage) + '</span><span class="stop__id">' + esc(stop.stop_id) + '</span></span>' +
      '<span class="stop__name">' + esc(stop.name) + '</span>' +
      (has(stop.estimated_duration_note) ? '<span class="stop__time">' + esc(stop.estimated_duration_note) + '</span>' : '') + '</summary>' +
      '<div class="stop__body">' +
      (has(stop.exploration_goal) ? '<p class="goal"><strong>Mục tiêu:</strong> ' + esc(stop.exploration_goal) + '</p>' : '') +
      (has(stop.intro_content) ? '<p>' + esc(stop.intro_content) + '</p>' : '') +
      (has(stop.observation_guide) ? '<div class="obs"><h4>' + icon('observe') + ' Hướng dẫn quan sát</h4><p>' + esc(stop.observation_guide) + '</p></div>' : '') +
      (arr(stop.details_to_notice).length ? '<div class="overlook"><h4>Chi tiết cần để ý</h4>' + list(stop.details_to_notice, 'bullets') + '</div>' : '') +
      lookCloser(stop.look_closer) +
      (arr(stop.discovery_questions).length ? '<div class="obs obs--q"><h4>Câu hỏi khám phá</h4>' + list(stop.discovery_questions, 'bullets') + '</div>' : '') +
      (has(stop.practical_notes) ? '<p class="note"><strong>Lưu ý thực tế:</strong> ' + esc(stop.practical_notes) + '</p>' : '') +
      (linked.length ? '<div class="stop__arch"><h4>' + (isBuGiaMap() ? 'Địa điểm tại điểm dừng này' : 'Công trình tại điểm dừng này') + ' <span class="count">' + linked.length + '</span></h4>' +
        linked.map(function (a) { return archCard(a, { nested: true, skipLook: a.id === stop.related_architecture_id && !!stop.look_closer }); }).join('') + '</div>' : '') +
      '<div class="stop__actions">' +
      '<button type="button" class="btn btn--outline" data-action="stop-audio" data-stop="' + esc(stop.stop_id) + '">' + icon('audio') + ' Nghe thuyết minh</button>' +
      (next ? '<button type="button" class="btn btn--primary" data-action="stop-next" data-stop="' + esc(next.stop_id) + '">Điểm kế: ' + esc(next.name.length > 26 ? next.name.slice(0, 24) + '…' : next.name) + ' ›</button>' : '') +
      '</div>' + metaRow(stop.verification_status, stop.source_ids) +
      '</div></details></li>';
  }

  function journeyViewHtml(d) {
    var vj = d.visitor_journey || {}, stops = arr(vj.stops).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }), archs = arr(d.architecture);
    var html = '';
    if (state.journeyView === 'journey' && stops.length) {
      html += (has(vj.disclaimer) ? '<aside class="callout callout--note" role="note"><h3 class="callout__title">Lưu ý về tuyến tham quan</h3><p>' + esc(vj.disclaimer) + '</p>' +
        (has(vj.target_duration_note) ? '<p class="small">' + esc(vj.target_duration_note) + '</p>' : '') + metaRow(vj.verification_status, vj.source_ids) + '</aside>' : '');
      if (isMountain()) {
        html += '<nav class="altitude-stepper" aria-label="Các điểm dừng trên núi"><strong>Hành trình từ chân núi lên đỉnh</strong><ol>' + stops.map(function (s, i) {
          return '<li><a href="#stop-' + esc(s.stop_id) + '" data-action="stop-next" data-stop="' + esc(s.stop_id) + '"><span>' + (i + 1) + '</span>' + esc(s.name) + '</a></li>';
        }).join('') + '</ol><p>Cáp treo cũ là điểm tư liệu, không phải phương tiện đang hoạt động; thứ tự điểm dừng không biểu thị độ cao chính xác.</p></nav>';
      }
      html += '<ol class="route">' + stops.map(function (s, i) { return stopCard(s, i, stops, archs); }).join('') + '</ol>';
    } else {
      html += '<p class="muted small">' + archs.length + (isBuGiaMap() ? ' địa điểm và hạng mục. Chạm tên để mở.</p>' : isChuaChan() ? ' hạng mục cảnh quan, kiến trúc & di tích. Chạm tên để mở.</p>' : isHoTriAn() ? ' hạng mục công trình thủy điện & lòng hồ. Chạm tên để mở.</p>' : isTaThiet() ? ' hạng mục kiến trúc. Chạm tên để mở.</p>' : ' hạng mục kiến trúc theo thứ tự trên trục thần đạo. Chạm tên để mở.</p>') +
        '<div class="arch-list">' + archs.map(function (a) { return archCard(a, {}); }).join('') + '</div>';
    }
    return html;
  }

  function renderJourney(d) {
    var vj = d.visitor_journey || {}, nStops = arr(vj.stops).length, nArch = arr(d.architecture).length;
    if (!nStops) state.journeyView = 'arch';
    var views = [];
    if (nStops) views.push(['journey', 'Hành trình ' + nStops + ' điểm dừng']);
    if (nArch) views.push(['arch', nArch + (isBuGiaMap() ? ' địa điểm và hạng mục' : isHoTriAn() ? ' hạng mục công trình & lòng hồ' : ' hạng mục kiến trúc')]);
    var html = '<section class="block"><h2 class="block__title">' + esc(vj.title || 'Hành trình & Kiến trúc') + '</h2>' +
      '<div class="seg" role="group" aria-label="Chế độ xem">' + views.map(function (v) {
        return '<button type="button" class="seg__btn' + (v[0] === state.journeyView ? ' is-active' : '') + '" data-action="jview" data-view="' + v[0] + '" aria-pressed="' + (v[0] === state.journeyView) + '">' + esc(v[1]) + '</button>';
      }).join('') + '</div></section><div id="journeyBody">' + journeyViewHtml(d) + '</div>';
    $('#panel-journey').innerHTML = html;
  }

  /* ---------------------------------------------------------------
     9. TAB 3 – AUDIO GUIDE (Web Speech API, vi-VN)
     --------------------------------------------------------------- */
  var Speech = (function () {
    var synth = window.speechSynthesis;
    var ok = !!(synth && window.SpeechSynthesisUtterance);
    var chunks = [], cum = [0], total = 1, idx = 0, status = 'idle', token = 0, rate = 1, voice = null, keep = null, listener = null;

    function pickVoice() {
      if (!ok) return;
      var vs = synth.getVoices() || [];
      voice = null;
      for (var i = 0; i < vs.length; i++) { if (/^vi([-_]|$)/i.test(vs[i].lang)) { voice = vs[i]; break; } }
      emit();
    }
    function emit(finished, error) {
      if (listener) listener({ status: status, idx: idx, progress: status === 'idle' && !finished ? 0 : (finished ? 1 : cum[idx] / total), finished: !!finished, error: error || '', hasVoice: !!voice });
    }
    function speak() {
      if (status !== 'playing') return;
      var my = ++token;
      synth.cancel();
      var u = new SpeechSynthesisUtterance(chunks[idx]);
      u.lang = 'vi-VN';
      if (voice) u.voice = voice;
      u.rate = rate;
      u.onend = function () {
        if (my !== token) return;
        idx++;
        if (idx >= chunks.length) { status = 'idle'; idx = 0; emit(true); } else { emit(); speak(); }
      };
      u.onerror = function (e) {
        if (my !== token) return;
        if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
        status = 'idle'; emit(false, (e && e.error) || 'error');
      };
      keep = u; // giữ tham chiếu, tránh bị GC làm mất sự kiện trên Chrome
      setTimeout(function () { if (my === token && status === 'playing') synth.speak(keep); }, 40);
      emit();
    }
    if (ok) {
      pickVoice();
      if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice);
      else synth.onvoiceschanged = pickVoice;
      window.addEventListener('pagehide', function () { synth.cancel(); });
    }
    return {
      supported: ok,
      hasVoice: function () { return !!voice; },
      onChange: function (fn) { listener = fn; },
      load: function (list) {
        this.stop();
        chunks = list.slice(); cum = [0];
        chunks.forEach(function (c) { cum.push(cum[cum.length - 1] + c.length); });
        total = cum[cum.length - 1] || 1; idx = 0;
      },
      play: function () { if (!ok || !chunks.length || status === 'playing') return; status = 'playing'; speak(); },
      pause: function () { if (status !== 'playing') return; status = 'paused'; token++; synth.cancel(); emit(); },
      stop: function () { token++; status = 'idle'; idx = 0; if (ok) synth.cancel(); emit(); },
      toggle: function () { if (status === 'playing') this.pause(); else this.play(); },
      setRate: function (r) { rate = r; if (status === 'playing') speak(); },
      status: function () { return status; }
    };
  })();

  var AUDIO_OVERVIEW = [['short_30_45s', '35–45 giây'], ['medium_60_90s', '75–90 giây'], ['long_2_3m', '2–3 phút']];

  function buildAudioItems(d) {
    var ag = d.audio_guides || {}, ov = ag.overview_scripts || {}, items = [];
    var stops = arr(d.visitor_journey && d.visitor_journey.stops);
    var known = {};
    AUDIO_OVERVIEW.forEach(function (o) {
      known[o[0]] = true;
      if (ov[o[0]] && has(ov[o[0]].transcript)) items.push({ key: o[0], kind: 'overview', label: o[1], title: 'Tổng quan · ' + o[1], src: ov[o[0]] });
    });
    Object.keys(ov).forEach(function (k) {
      if (!known[k] && ov[k] && has(ov[k].transcript)) items.push({ key: k, kind: 'overview', label: String(ov[k].duration_estimate_seconds || k) + ' giây', title: 'Tổng quan · ' + k, src: ov[k] });
    });
    arr(ag.stop_scripts).forEach(function (s) {
      var stop = stops.filter(function (x) { return x.stop_id === s.stop_id; })[0] || {};
      var full = s.transcript || s.long_script || s.short_script;
      if (!has(full)) return;
      items.push({ key: s.stop_id, kind: 'stop', order: stop.order, title: s.title || stop.name || s.stop_id, label: s.stop_id, src: s, short: s.short_script, full: full });
    });
    return items;
  }
  function audioText(it) {
    if (it.kind === 'stop') return state.audio.variant === 'short' && has(it.short) ? it.short : it.full;
    return it.src.transcript;
  }

  function renderAudio(d) {
    var A = state.audio;
    A.items = buildAudioItems(d);
    if (!A.items.length) { $('#panel-audio').innerHTML = '<p class="empty">Hồ sơ này chưa có nội dung thuyết minh.</p>'; return; }
    var ovItems = A.items.filter(function (i) { return i.kind === 'overview'; });
    var stopItems = A.items.filter(function (i) { return i.kind === 'stop'; });

    var html = '<section class="block"><h2 class="block__title">Thuyết minh giọng đọc</h2>' +
      '<p class="muted small">Chọn một bài, bấm ▶ để nghe. Dùng tai nghe khi đang tham quan trong khu vực thờ tự.</p>';
    if (ovItems.length) {
      html += '<h3 class="mini-title">Tổng quan – chọn độ dài</h3><div class="seg" id="audioOv" role="group" aria-label="Độ dài tổng quan">' +
        ovItems.map(function (it) { return '<button type="button" class="seg__btn" data-action="audio-select" data-key="' + esc(it.key) + '">' + esc(it.label) + '</button>'; }).join('') + '</div>';
    }
    html += '</section>' +
      '<section class="player card" id="player" aria-label="Trình phát thuyết minh">' +
      '<div class="player__top"><button type="button" class="player__main" id="btnPlay" data-action="audio-toggle" aria-label="Phát">' + icon('play', 'i-play') + icon('pause', 'i-pause') + '</button>' +
      '<div class="player__info"><p class="player__title" id="playerTitle"></p><p class="player__status" id="playerStatus" aria-live="polite"></p></div>' +
      '<button type="button" class="btn btn--ghost btn--icon" data-action="audio-stop" aria-label="Dừng">' + icon('stop') + '</button></div>' +
      '<div class="bar" id="playerBar" role="progressbar" aria-label="Tiến độ thuyết minh" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="playerFill"></span></div>' +
      '<div class="player__tools"><div class="seg seg--sm" role="group" aria-label="Tốc độ đọc">' +
      [['0.9', '0.9×'], ['1', '1.0×'], ['1.15', '1.15×']].map(function (r) { return '<button type="button" class="seg__btn' + (r[0] === (isMemorial() ? '0.9' : '1') ? ' is-active' : '') + '" data-action="audio-rate" data-rate="' + r[0] + '" aria-pressed="' + (r[0] === (isMemorial() ? '0.9' : '1')) + '">' + r[1] + '</button>'; }).join('') +
      '</div><div class="seg seg--sm" id="audioVariant" role="group" aria-label="Phiên bản" hidden>' +
      '<button type="button" class="seg__btn" data-action="audio-variant" data-v="short">Bản ngắn</button><button type="button" class="seg__btn" data-action="audio-variant" data-v="full">Bản đầy đủ</button></div></div>' +
      '<p class="note note--warn" id="voiceHint" hidden></p>' +
      '<h3 class="mini-title">Lời thuyết minh</h3><div class="transcript" id="transcript" tabindex="0" aria-label="Lời thuyết minh"></div>' +
      '<div id="audioExtra"></div></section>';
    if (stopItems.length) {
      html += '<section class="block"><h2 class="block__title">Thuyết minh từng điểm dừng <span class="count">' + stopItems.length + '</span></h2><ul class="audio-list">' +
        stopItems.map(function (it) {
          return '<li><button type="button" class="audio-row" data-action="audio-select" data-key="' + esc(it.key) + '" data-play="1">' +
            '<span class="audio-row__no">' + esc(it.order || it.key.replace(/\D+/g, '')) + '</span><span class="audio-row__txt"><strong>' + esc(it.title) + '</strong><small>' + esc(it.key) + '</small></span>' +
            '<span class="audio-row__play" aria-hidden="true">' + icon('play') + '</span></button></li>';
        }).join('') + '</ul></section>';
    }
    $('#panel-audio').innerHTML = html;

    Speech.onChange(onSpeechChange);
    selectAudio(A.items[0].key, { play: false });
  }

  function selectAudio(key, opts) {
    opts = opts || {};
    var A = state.audio, n = -1;
    A.items.forEach(function (it, i) { if (it.key === key) n = i; });
    if (n < 0) return;
    A.cur = n;
    var it = A.items[n];
    if (opts.variant) A.variant = opts.variant;
    A.chunks = speechChunks(audioText(it));
    Speech.load(A.chunks);

    $$('[data-action="audio-select"]', $('#panel-audio')).forEach(function (b) {
      var on = b.getAttribute('data-key') === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var isStop = it.kind === 'stop' && has(it.short) && it.short !== it.full;
    var vSeg = $('#audioVariant');
    vSeg.hidden = !isStop;
    $$('[data-action="audio-variant"]', vSeg).forEach(function (b) {
      var on = b.getAttribute('data-v') === A.variant;
      b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    $('#playerTitle').textContent = it.title;
    var s = it.src || {};
    var metaBits = [];
    if (it.kind === 'overview') {
      if (has(s.duration_estimate_seconds)) metaBits.push('~' + s.duration_estimate_seconds + ' giây');
      if (s.word_count) metaBits.push(s.word_count + ' từ');
    } else {
      var words = audioText(it).split(/\s+/).length;
      metaBits.push('~' + words + ' từ · khoảng ' + Math.max(1, Math.round(words / 2.6)) + ' giây');
    }
    $('#playerStatus').textContent = metaBits.join(' · ');
    $('#playerStatus').setAttribute('data-idle', metaBits.join(' · '));

    $('#transcript').innerHTML = A.chunks.map(function (c, i) { return '<span class="tc" data-i="' + i + '">' + esc(c) + '</span> '; }).join('');
    $('#transcript').scrollTop = 0;

    var extra = '';
    if (arr(s.pronunciation_guides).length) {
      extra += '<div class="pron"><h4>Hướng dẫn phát âm</h4><dl>' + s.pronunciation_guides.map(function (g) {
        return '<div><dt>' + esc(g.term) + '</dt><dd>' + esc(g.reading_note) + '</dd></div>';
      }).join('') + '</dl></div>';
    }
    extra += metaRow(s.verification_status, s.source_ids);
    $('#audioExtra').innerHTML = extra;
    updatePlayerUI({ status: 'idle', idx: 0, progress: 0 });
    updateVoiceHint();

    if (opts.play) {
      Speech.play();
      if (opts.scroll !== false) {
        var p = $('#player');
        if (p && p.getBoundingClientRect().top < 0 || p && p.getBoundingClientRect().top > window.innerHeight * 0.6) p.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    }
  }

  function updateVoiceHint() {
    var h = $('#voiceHint');
    if (!h) return;
    if (!Speech.supported) {
      h.textContent = 'Trình duyệt này chưa hỗ trợ đọc giọng nói tự động. Bạn vẫn có thể đọc lời thuyết minh bên dưới.';
      h.hidden = false;
      $$('#player [data-action^="audio-"]').forEach(function (b) { if (b.id === 'btnPlay' || b.getAttribute('data-action') === 'audio-stop') b.disabled = true; });
    } else if (!Speech.hasVoice()) {
      h.textContent = 'Thiết bị chưa báo có giọng tiếng Việt (vi-VN). Trình duyệt sẽ dùng giọng mặc định – có thể đọc chưa chuẩn. Bạn có thể cài giọng Việt trong cài đặt chuyển văn bản thành giọng nói của thiết bị.';
      h.hidden = false;
    } else {
      h.hidden = true;
    }
  }

  function updatePlayerUI(s) {
    var btn = $('#btnPlay');
    if (!btn) return;
    var playing = s.status === 'playing';
    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-label', playing ? 'Tạm dừng' : (s.status === 'paused' ? 'Phát tiếp' : 'Phát'));
    var pct = Math.round((s.progress || 0) * 100);
    $('#playerFill').style.width = pct + '%';
    $('#playerBar').setAttribute('aria-valuenow', String(pct));
    var st = $('#playerStatus');
    if (playing) st.textContent = 'Đang đọc… ' + pct + '%';
    else if (s.status === 'paused') st.textContent = 'Tạm dừng · ' + pct + '%';
    else if (s.finished) st.textContent = 'Đã đọc xong';
    else if (s.error) st.textContent = 'Không đọc được (' + s.error + ')';
    else st.textContent = st.getAttribute('data-idle') || '';
    var box = $('#transcript');
    $$('.tc', box).forEach(function (el, i) {
      var now = (playing || s.status === 'paused') && i === s.idx;
      el.classList.toggle('is-now', now);
      el.classList.toggle('is-done', (playing || s.status === 'paused') && i < s.idx);
      if (now && playing) box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 3);
    });
  }
  function onSpeechChange(s) {
    updatePlayerUI(s);
    if (s.error) toast('Thiết bị không đọc được giọng nói (' + s.error + ').');
    if (s.hasVoice !== undefined) updateVoiceHint();
  }

  /* ---------------------------------------------------------------
     10. TAB 4 – THƯ VIỆN ẢNH
     --------------------------------------------------------------- */
  function imageSources(d) {
    var seen = {}, out = [];
    arr(d.gallery).forEach(function (g) {
      if (isHttp(g.url) && has(g.source_name) && !seen[g.source_name]) {
        seen[g.source_name] = 1;
        out.push(g.source_name);
      }
    });
    return out;
  }

  function credit(g) {
    var cc = ccLink(g.license);
    return (has(g.author) ? 'Ảnh: ' + esc(g.author) : '') + (has(g.license) ? ' · ' + (cc ? '<a href="' + esc(cc) + '" target="_blank" rel="noopener">' + esc(g.license) + '</a>' : esc(g.license)) : '');
  }

  function renderGallery(d) {
    var all = arr(d.gallery);
    var ok = all.filter(function (g) { return isHttp(g.url); });
    state.gallery = ok;
    var srcs = imageSources(d);
    var isWmOnly = srcs.length === 1 && srcs[0] === 'Wikimedia Commons';
    var srcNote = isWmOnly
      ? 'Chạm ảnh để phóng to. Ảnh từ Wikimedia Commons, ghi rõ tác giả và giấy phép.'
      : ('Chạm ảnh để phóng to. Nguồn ảnh: ' + esc(srcs.length ? srcs.join(', ') : 'tư liệu tham khảo') + ' (xem thông tin nguồn tại từng ảnh).');
    var html = '<section class="block"><h2 class="block__title">Thư viện ảnh <span class="count">' + ok.length + ' ảnh</span></h2>';
    if (ok.length) {
      if (isMountain()) {
        html += '<div class="gallery-filter" role="group" aria-label="Lọc ảnh theo danh mục">' + ['Tất cả', 'Ảnh toàn cảnh', 'Ảnh từng công trình', 'Ảnh chi tiết kiến trúc', 'Ảnh lễ hội'].map(function (category, i) {
          return '<button type="button" class="chip' + (i ? '' : ' is-active') + '" data-action="gallery-filter" data-category="' + esc(category) + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(category) + '</button>';
        }).join('') + '</div>';
      } else if (isChuaChan()) {
        html += '<div class="gallery-filter" role="group" aria-label="Lọc ảnh theo danh mục">' + ['Tất cả', 'Ảnh toàn cảnh', 'Ảnh tư liệu lịch sử'].map(function (category, i) {
          return '<button type="button" class="chip' + (i ? '' : ' is-active') + '" data-action="gallery-filter" data-category="' + esc(category) + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(category) + '</button>';
        }).join('') + '</div>';
      } else if (isTanHiep()) {
        html += '<div class="gallery-filter" role="group" aria-label="Lọc ảnh theo danh mục">' + ['Tất cả', 'Ảnh toàn cảnh', 'Ảnh từng công trình', 'Ảnh hiện vật', 'Ảnh tư liệu lịch sử'].map(function (category, i) {
          return '<button type="button" class="chip' + (i ? '' : ' is-active') + '" data-action="gallery-filter" data-category="' + esc(category) + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(category) + '</button>';
        }).join('') + '</div>';
      } else if (isHoTriAn()) {
        html += '<div class="gallery-filter" role="group" aria-label="Lọc ảnh theo danh mục">' + ['Tất cả', 'Ảnh công trình kỹ thuật', 'Ảnh toàn cảnh', 'Ảnh cảnh quan hồ chứa', 'Ảnh hạ tầng kết nối'].map(function (category, i) {
          return '<button type="button" class="chip' + (i ? '' : ' is-active') + '" data-action="gallery-filter" data-category="' + esc(category) + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(category) + '</button>';
        }).join('') + '</div>';
      }
      html += '<p class="muted small">' + srcNote + '</p><div class="gal">' +
        ok.map(function (g, i) {
          return '<figure class="gal__item" data-category="' + esc(g.category || '') + '"><button type="button" class="gal__btn" data-action="gallery-open" data-i="' + i + '" aria-label="Phóng to: ' + esc(g.title) + '">' +
            '<img class="js-img" loading="lazy" decoding="async" src="' + esc(wmThumb(g.url, 500)) + '" data-full="' + esc(g.url) + '" alt="' + esc(g.title) + '"></button>' +
            '<figcaption><strong>' + esc(g.title) + '</strong>' + (isMountain() && g.id === 'IMG-08' ? '<span class="photo-warning">Ảnh tư liệu 2013 — Hệ thống đã ngừng hoạt động</span>' : '') + '<span>' + credit(g) + (has(g.source_name) ? ' · ' + esc(g.source_name) : '') + '</span></figcaption></figure>';
        }).join('') + '</div>';
    } else {
      html += '<p class="empty">Chưa có ảnh hợp lệ trong hồ sơ này.</p>';
    }
    html += '</section>';
    $('#panel-gallery').innerHTML = html;
  }

  function openLightbox(i) {
    var g = state.gallery[i];
    if (!g) return;
    state.lbIndex = i;
    var img = $('#lbImg');
    if (!img) {
      img = document.createElement('img');
      img.id = 'lbImg';
      img.className = 'js-img';
      $('.lb__stage').insertBefore(img, $('.lb__nav--next'));
    }
    img.removeAttribute('data-retried');
    var fb = $('.lb__fail');
    if (fb) fb.remove();
    img.setAttribute('data-full', g.url);
    img.src = wmThumb(g.url, 1280);
    img.alt = g.title || '';
    $('#lbCap').innerHTML = '<strong>' + esc(g.title) + '</strong>' +
      (has(g.description) ? '<span>' + esc(g.description) + '</span>' : '') +
      (isMountain() && g.id === 'IMG-08' ? '<span class="photo-warning">Ảnh tư liệu 2013 — Hệ thống đã ngừng hoạt động</span>' : '') +
      '<span class="lb__credit">' + credit(g) + (isHttp(g.source_url) ? ' · <a href="' + esc(g.source_url) + '" target="_blank" rel="noopener">' + (g.source_name === 'Wikimedia Commons' ? 'Trang gốc Wikimedia' : 'Xem trang nguồn' + (has(g.source_name) ? ' (' + esc(g.source_name) + ')' : '')) + '</a>' : '') + '</span>' +
      '<span class="lb__count">' + (i + 1) + ' / ' + state.gallery.length + '</span>';
    var dlg = $('#lightbox');
    $$('.lb__nav', dlg).forEach(function (b) { b.hidden = state.gallery.length < 2; });
    showDialog(dlg);
  }
  function lbStep(delta) {
    var n = state.gallery.length;
    if (n) openLightbox((state.lbIndex + delta + n) % n);
  }

  /* ---------------------------------------------------------------
     11. TAB 5 – QUIZ
     --------------------------------------------------------------- */
  var LV_WORDS = { remember: 'Nhớ', understand: 'Hiểu', apply: 'Vận dụng', analyze: 'Phân tích', analyse: 'Phân tích', evaluate: 'Đánh giá', create: 'Sáng tạo', field_observation: 'Quan sát thực địa' };
  function levelInfo(key) {
    var m = /^level_(\d+)_(.+)$/.exec(key || '');
    if (!m) return { short: key || '—', word: '', full: key || '—' };
    var word = LV_WORDS[m[2]] || m[2].replace(/_/g, ' ');
    return { short: 'Cấp ' + m[1], word: word, full: 'Cấp ' + m[1] + ' · ' + word };
  }
  function quizQuestions() { return arr(state.data.quiz && state.data.quiz.questions); }
  function isOpenQ(q) { return q.question_type === 'open_field_observation' || !q.options; }
  function optionPairs(q) {
    if (Array.isArray(q.options)) return q.options.map(function (t, i) { return [String.fromCharCode(65 + i), t]; });
    return Object.keys(q.options || {}).map(function (k) { return [k, q.options[k]]; });
  }
  function quizTotals() {
    var qs = quizQuestions(), P = state.quiz.progress, done = 0, pts = 0, max = 0, correct = 0, mcDone = 0;
    qs.forEach(function (q) {
      max += Number(q.points) || 0;
      var p = P[q.id];
      if (p) { done++; pts += p.pts || 0; if (!isOpenQ(q)) { mcDone++; if (p.correct) correct++; } }
    });
    return { total: qs.length, done: done, pts: pts, max: max, correct: correct, mcDone: mcDone };
  }

  function qCardHtml(q, index) {
    var p = state.quiz.progress[q.id], lv = levelInfo(q.level), open = isOpenQ(q), pts = Number(q.points) || 0;
    var h = '<article class="q' + (p ? ' is-done' : '') + '" id="q-' + esc(q.id) + '" data-q="' + esc(q.id) + '">' +
      '<header class="q__head"><span class="q__no">Câu ' + (index + 1) + '</span><span class="tag tag--lv' + (open ? ' tag--field' : '') + '">' + esc(lv.full) + '</span>' +
      (has(q.topic) ? '<span class="tag">' + esc(q.topic) + '</span>' : '') + (isMemorial() ? '' : '<span class="q__pts">' + pts + ' điểm</span>') + '</header>' +
      '<h3 class="q__text">' + esc(q.question) + '</h3>';
    if (!open) {
      h += '<div class="opts" role="group" aria-label="Các đáp án">' + optionPairs(q).map(function (o) {
        var cls = 'opt';
        if (p) {
          if (o[0] === q.correct_answer) cls += ' is-correct';
          else if (o[0] === p.choice) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        return '<button type="button" class="' + cls + '" data-action="q-option" data-q="' + esc(q.id) + '" data-opt="' + esc(o[0]) + '"' + (p ? ' disabled' : '') + '>' +
          '<span class="opt__key">' + esc(o[0]) + '</span><span class="opt__txt">' + esc(o[1]) + '</span>' +
          (p && o[0] === q.correct_answer ? '<span class="opt__mark" aria-label="Đáp án đúng">✓</span>' : '') +
          (p && o[0] === p.choice && o[0] !== q.correct_answer ? '<span class="opt__mark" aria-label="Bạn chọn">✗</span>' : '') + '</button>';
      }).join('') + '</div>';
      if (p) {
        h += '<div class="fb ' + (p.correct ? 'fb--ok' : 'fb--bad') + '" role="status"><p class="fb__head">' +
          (p.correct ? (isMemorial() ? 'Đáp án phù hợp.' : '🎉 Chính xác! +' + p.pts + ' điểm') : 'Chưa đúng – đáp án đúng là ' + esc(q.correct_answer) + '.') + '</p>' +
          (has(q.explanation) ? '<p>' + esc(q.explanation) + '</p>' : '') + srcRefs(q.source_ids) + '</div>';
      }
    } else {
      var note = state.quiz.notes[q.id] || '';
      h += '<p class="field-tip">' + icon('observe') + ' Quan sát bằng mắt, không chạm vào công trình. Tự ghi lại điều em nhìn thấy trước khi xem gợi ý.</p>' +
        '<label class="sr-only" for="note-' + esc(q.id) + '">Ghi chú quan sát của em</label>' +
        '<textarea class="note-input" id="note-' + esc(q.id) + '" data-q="' + esc(q.id) + '" rows="4" placeholder="Em quan sát được…" ' + (p ? 'aria-describedby="fb-' + esc(q.id) + '"' : '') + '>' + esc(note) + '</textarea>';
      if (!p) {
        h += '<div class="q__actions"><button type="button" class="btn btn--primary" data-action="q-reveal" data-q="' + esc(q.id) + '">Xem gợi ý đối chiếu</button>' +
          (isMemorial() ? '' : '<span class="small muted">Ghi chú từ ' + CONFIG.MIN_NOTE_LENGTH + ' ký tự trở lên để được +' + pts + ' điểm</span>') + '</div>';
      } else {
        h += '<div class="fb fb--field" id="fb-' + esc(q.id) + '" role="status"><p class="fb__head">' +
          (isMemorial() ? 'Đã xem gợi ý suy ngẫm.' : (p.pts > 0 ? '✔ Đã đối chiếu! +' + p.pts + ' điểm' : 'Đã xem gợi ý (chưa có ghi chú nên chưa tính điểm)')) + '</p>' +
          '<h4>Gợi ý đối chiếu</h4><p>' + esc(q.suggested_reflection) + '</p>' +
          (has(q.explanation) ? '<p class="muted small">' + esc(q.explanation) + '</p>' : '') + srcRefs(q.source_ids) + '</div>';
      }
    }
    return h + '</article>';
  }

  function quizHeaderHtml() {
    var t = quizTotals(), pct = t.total ? Math.round(t.done / t.total * 100) : 0;
    var levels = arr(state.data.quiz.levels);
    if (!levels.length) {
      var seen = {};
      quizQuestions().forEach(function (q) { if (!seen[q.level]) { seen[q.level] = 1; levels.push(q.level); } });
    }
    var chips = '<button type="button" class="chip' + (state.quiz.level === 'all' ? ' is-active' : '') + '" data-action="q-filter" data-level="all" aria-pressed="' + (state.quiz.level === 'all') + '">Tất cả <b>' + t.total + '</b></button>' +
      levels.map(function (l) {
        var n = quizQuestions().filter(function (q) { return q.level === l; }).length;
        return '<button type="button" class="chip' + (state.quiz.level === l ? ' is-active' : '') + '" data-action="q-filter" data-level="' + esc(l) + '" aria-pressed="' + (state.quiz.level === l) + '">' + esc(levelInfo(l).full) + ' <b>' + n + '</b></button>';
      }).join('');
    var earned = state.quiz.badge;
    var spec = getBadgeSpec();
    if (isMemorial()) {
      return '<div class="quiz-head card"><p>Đã hoàn thành ' + t.done + '/' + t.total + ' câu hỏi</p>' +
        '<div class="bar bar--lg" role="progressbar" aria-label="Tiến độ ôn tập" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
        '<div class="award award--memorial ' + (earned ? 'is-earned' : '') + '"><span class="award__seal" aria-hidden="true">' + badgeSvg(spec, 'mini') + '</span><div><strong>' + esc(spec.name) + '</strong>' +
        '<p class="small">' + (earned ? esc(spec.motto) : 'Hoàn thành ' + t.total + '/' + t.total + ' câu suy ngẫm để mở biểu trưng tưởng niệm.') + '</p></div>' +
        (earned ? '<button type="button" class="btn btn--outline btn--sm" data-action="badge-show">Xem</button>' : '') + '</div></div>' +
        '<div class="chips-scroll" role="group" aria-label="Lọc theo cấp độ">' + chips + '</div>';
    }
    return '<div class="quiz-head card"><div class="quiz-head__row"><div><p class="quiz-head__big">' + t.done + '<small>/' + t.total + ' câu</small></p><p class="muted small">Đã hoàn thành</p></div>' +
      '<div class="quiz-head__score"><p class="quiz-head__big">' + t.pts + '<small>/' + t.max + ' điểm</small></p><p class="muted small">Trắc nghiệm đúng ' + t.correct + '/' + t.mcDone + '</p></div></div>' +
      '<div class="bar bar--lg" role="progressbar" aria-label="Tiến độ quiz" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="award ' + (earned ? 'is-earned' : '') + '"><span class="award__seal" aria-hidden="true">' + badgeSvg(spec, 'mini') + '</span><div><strong>' + esc(spec.name) + '</strong>' +
      '<p class="small">' + (earned ? 'Đã mở khóa · ' + esc(spec.motto) : 'Hoàn thành ' + t.total + '/' + t.total + ' câu để nhận huy hiệu.') + '</p></div>' +
      (earned ? '<button type="button" class="btn btn--gold btn--sm" data-action="badge-show">Xem</button>' : '') + '</div></div>' +
      '<div class="chips-scroll" role="group" aria-label="Lọc theo cấp độ">' + chips + '</div>';
  }

  function quizListHtml() {
    var qs = quizQuestions(), lvl = state.quiz.level;
    var out = '';
    qs.forEach(function (q, i) { if (lvl === 'all' || q.level === lvl) out += qCardHtml(q, i); });
    return out || '<p class="empty">Không có câu hỏi ở cấp độ này.</p>';
  }

  function renderQuiz(d) {
    var qs = quizQuestions();
    if (!qs.length) { $('#panel-quiz').innerHTML = '<p class="empty">Hồ sơ này chưa có bộ câu hỏi.</p>'; return; }
    var saved = store('heritage-quiz:' + state.id);
    if (saved && saved.progress) { state.quiz.progress = saved.progress; state.quiz.notes = saved.notes || {}; state.quiz.badge = !!saved.badge; }
    $('#panel-quiz').innerHTML = '<section class="block"><h2 class="block__title">' + esc(isMemorial() ? 'Ôn tập & Suy ngẫm' : (d.quiz.title || 'Thử thách Quiz')) + '</h2>' +
      '<div id="quizHead">' + quizHeaderHtml() + '</div><div id="quizList" class="qlist">' + quizListHtml() + '</div>' +
      '<p class="center"><button type="button" class="btn btn--link" data-action="quiz-reset">↺ Làm lại từ đầu</button></p></section>';
  }

  function saveQuiz() { store('heritage-quiz:' + state.id, state.quiz); }
  function refreshQuizHead() { $('#quizHead').innerHTML = quizHeaderHtml(); }
  function refreshQuizCard(id) {
    var q = null, idx = 0;
    quizQuestions().forEach(function (x, i) { if (x.id === id) { q = x; idx = i; } });
    var el = document.getElementById('q-' + id);
    if (q && el) {
      var tmp = document.createElement('div');
      tmp.innerHTML = qCardHtml(q, idx);
      el.parentNode.replaceChild(tmp.firstChild, el);
    }
  }

  function checkBadge() {
    var t = quizTotals();
    if (t.total && t.done === t.total && !state.quiz.badge) {
      state.quiz.badge = true;
      saveQuiz();
      refreshQuizHead();
      setTimeout(showBadge, 450);
    }
  }
  function showBadge() {
    var t = quizTotals();
    var spec = getBadgeSpec();
    var dlg = $('#badgeDlg');
    dlg.classList.toggle('is-memorial', !!spec.solemn);
    if (spec.solemn) {
      $('#confetti').innerHTML = '';
      $('#badgeBody').innerHTML =
        '<div class="medal medal--solemn" aria-hidden="true">' + badgeSvg(spec, 'full') + '</div>' +
        '<p class="badge__kicker">' + esc(spec.kicker) + '</p>' +
        '<h2 class="badge__title" id="badgeTitle">' + esc(spec.name) + '</h2>' +
        '<p class="badge__motto">' + esc(spec.motto) + '</p>' +
        '<p>Em đã hoàn thành <strong>' + t.done + '/' + t.total + '</strong> câu ôn tập và suy ngẫm về <strong>' + esc((state.data.overview || {}).official_name || 'di tích') + '</strong>.</p>' +
        '<p class="muted small">' + esc(new Date().toLocaleDateString('vi-VN')) + '</p>' +
        '<button type="button" class="btn btn--primary" data-action="close-dialog">' + esc(spec.cta) + '</button>';
      showDialog(dlg);
      return;
    }
    $('#badgeBody').innerHTML =
      '<div class="medal" aria-hidden="true">' + badgeSvg(spec, 'full') + '</div>' +
      '<p class="badge__kicker">' + esc(spec.kicker) + '</p>' +
      '<h2 class="badge__title" id="badgeTitle">' + esc(spec.name) + '</h2>' +
      '<p class="badge__motto">' + esc(spec.motto) + '</p>' +
      '<p>Em đã hoàn thành <strong>' + t.done + '/' + t.total + '</strong> câu hỏi về <strong>' + esc((state.data.overview || {}).official_name || 'di tích') + '</strong> với <strong>' + t.pts + '/' + t.max + '</strong> điểm.</p>' +
      '<p class="muted small">' + esc(CONFIG.BADGE_NAME) + ' · ' + esc(new Date().toLocaleDateString('vi-VN')) + '</p>' +
      '<button type="button" class="btn btn--primary" data-action="close-dialog">' + esc(spec.cta) + '</button>';
    var c = $('#confetti');
    c.innerHTML = '';
    var colors = arr(spec.confetti);
    if (colors.length && (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      for (var i = 0; i < 30; i++) {
        var s = document.createElement('i');
        s.style.cssText = 'left:' + (Math.random() * 100) + '%;background:' + colors[i % colors.length] + ';animation-delay:' + (Math.random() * 0.8) + 's;animation-duration:' + (1.8 + Math.random() * 1.6) + 's';
        c.appendChild(s);
      }
    }
    showDialog(dlg);
  }

  /* ---------------------------------------------------------------
     12. TAB 6 – THÔNG TIN, NỘI QUY & MINH BẠCH NGUỒN
     --------------------------------------------------------------- */
  var INFO_LABELS = {
    opening_hours: 'Giờ mở cửa', operating_days: 'Ngày hoạt động', admission_fee: 'Giá vé',
    parking: 'Bãi giữ xe', restrooms: 'Nhà vệ sinh', wheelchair_accessibility: 'Lối đi cho xe lăn', elderly_support: 'Hỗ trợ người cao tuổi',
    photography_and_worship_rules: 'Chụp ảnh & thờ tự'
  };
  function infoRow(label, body, status, ids, flag) {
    return '<div class="info-row"><div class="info-row__label">' + esc(label) + '</div><div class="info-row__val">' + body +
      (flag ? '<p class="small flag">⚑ Cần đối chiếu trực tiếp tại cổng di tích</p>' : '') + metaRow(status, ids) + '</div></div>';
  }
  function infoHtml(d) {
    var vi = d.visitor_information || {}, rows = '';
    ['opening_hours', 'operating_days', 'admission_fee'].forEach(function (k) {
      if (vi[k]) rows += infoRow(INFO_LABELS[k], '<p>' + esc(vi[k].value) + '</p>', vi[k].verification_status, vi[k].source_ids, vi[k].field_verification_required === true && vi[k].verification_status !== 'field_verification_required');
    });
    var mc = vi.management_contact;
    if (mc) {
      var contacts = [['Điện thoại', mc.phone], ['Email', mc.email], ['Website', mc.official_website]].filter(function (c) { return has(c[1]); });
      rows += infoRow('Liên hệ quản lý',
        '<p>' + esc(mc.managing_unit) + '</p>' +
        (contacts.length ? '<ul class="bullets">' + contacts.map(function (c) { return '<li>' + esc(c[0]) + ': ' + esc(c[1]) + '</li>'; }).join('') + '</ul>' : '<p class="muted small">Chưa có thông tin liên lạc đã được xác minh.</p>') +
        (has(mc.note) ? '<p class="small muted">' + esc(mc.note) + '</p>' : ''), mc.verification_status, mc.source_ids);
    }
    var fa = vi.facilities_and_accessibility || {};
    Object.keys(fa).forEach(function (k) {
      if (fa[k]) rows += infoRow(INFO_LABELS[k] || k.replace(/_/g, ' '), '<p>' + esc(fa[k].status) + '</p>', fa[k].verification_status, fa[k].source_ids);
    });
    if (vi.photography_and_worship_rules) rows += infoRow(INFO_LABELS.photography_and_worship_rules, '<p>' + esc(vi.photography_and_worship_rules.summary) + '</p>', vi.photography_and_worship_rules.verification_status, vi.photography_and_worship_rules.source_ids);
    return rows ? '<section class="block"><h2 class="block__title">Thông tin tham quan</h2><div class="info-card card">' + rows + '</div></section>' : '';
  }

  function etiquetteHtml(d) {
    var ve = d.visitor_etiquette;
    if (!ve) return '';
    var off = ve.official_site_rules || {}, rec = ve.editorial_recommendations || {};
    function col(cls, title, tagline, o) {
      return '<div class="rules ' + cls + '"><h3 class="rules__title">' + title + '</h3><p class="rules__tag">' + tagline + '</p>' +
        (has(o.summary) ? '<p class="small">' + esc(o.summary) + '</p>' : '') + list(o.items, 'ticks') + metaRow(o.verification_status, o.source_ids) + '</div>';
    }
    return '<section class="block"><h2 class="block__title">Nội quy & ứng xử</h2>' +
      (has(ve.distinction_note) ? '<p class="callout callout--note small">' + esc(ve.distinction_note) + '</p>' : '') +
      '<div class="rules-grid">' +
      col('rules--site', 'Nội quy di tích', isMemorial() ? 'Thông tin cần đối chiếu tại di tích' : 'Quy định của cơ sở di tích', off) +
      col('rules--student', 'Khuyến nghị cho học sinh', 'Gợi ý ứng xử của nhóm dự án', rec) + '</div></section>';
  }

  function legendHtml(d) {
    var lg = (d.metadata && d.metadata.verification_status_legend) || {};
    var keys = VSTATUS_ORDER.filter(function (k) { return lg[k]; });
    if (!keys.length) return '';
    return '<section class="block"><h2 class="block__title">Trạng thái xác minh</h2><dl class="legend">' +
      keys.map(function (k) { return '<div>' + '<dt>' + vBadge(k) + '</dt><dd>' + esc(lg[k]) + '</dd></div>'; }).join('') + '</dl></section>';
  }

  function sourcesHtml(d) {
    var src = arr(d.sources);
    if (!src.length) return '';
    var REL = { high: 'Độ tin cậy cao', medium: 'Trung bình', medium_corroborated: 'Trung bình (đã đối chiếu)', low: 'Thấp', medium_requires_external_verification: 'Cần kiểm chứng ngoài' };
    return '<details class="acc" id="srcAcc"><summary><span>Danh sách nguồn tham khảo</span><span class="count">' + src.length + '</span></summary><div class="acc__body">' +
      src.map(function (s) {
        return '<details class="src" id="src-' + esc(s.source_id) + '"><summary><span class="src__id">' + esc(s.source_id) + '</span><span class="src__title">' + esc(s.title) + '</span></summary><div class="src__body">' +
          '<p class="small muted">' + esc([s.author_or_agency, s.source_type, s.published_date].filter(has).join(' · ')) + '</p>' +
          (isHttp(s.url) ? '<p class="small"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + '</a></p>' : '') +
          (has(s.url_note) ? '<p class="small muted">' + esc(s.url_note) + '</p>' : '') +
          (arr(s.supported_claims).length ? '<h4>Nguồn này hỗ trợ</h4>' + list(s.supported_claims, 'bullets small') : '') +
          '<p class="small">' + (has(s.reliability_level) ? '<span class="tag">' + esc(REL[s.reliability_level] || s.reliability_level) + '</span> ' : '') + (has(s.accessed_date) ? '<span class="muted">Truy cập: ' + esc(fmtDate(s.accessed_date)) + '</span>' : '') + '</p>' +
          (has(s.notes) ? '<p class="small muted">' + esc(s.notes) + '</p>' : '') + '</div></details>';
      }).join('') + '</div></details>';
  }

  function researchHtml(d) {
    var rn = d.research_notes || {}, pts = arr(rn.unresolved_or_conflicting_points), ch = arr(rn.changes_from_input_file);
    if (!pts.length && !ch.length) return '';
    return '<details class="acc"><summary><span>Ghi chú mâu thuẫn nguồn</span><span class="count">' + pts.length + '</span></summary><div class="acc__body">' +
      pts.map(function (p) {
        return '<div class="conflict"><h4>' + esc(p.topic) + ' ' + vBadge(p.status, 'vb--sm') + '</h4><p>' + esc(p.conflict_detail) + '</p>' +
          (has(p.resolution_guidance) ? '<p class="note"><strong>Hướng xử lý:</strong> ' + esc(p.resolution_guidance) + '</p>' : '') + '</div>';
      }).join('') +
      (ch.length ? '<details class="more"><summary>Thay đổi so với bản dữ liệu đầu vào (' + ch.length + ')</summary><div class="more__body">' + list(ch, 'bullets small') + '</div></details>' : '') +
      '</div></details>';
  }

  function checklistHtml(d) {
    var items = arr(d.field_verification_checklist);
    if (!items.length) return '';
    var PR = { high: 'Ưu tiên cao', medium: 'Ưu tiên vừa', low: 'Ưu tiên thấp' };
    return '<details class="acc"><summary><span>Danh mục cần xác minh thực địa</span><span class="count" id="fvcCount"></span></summary><div class="acc__body"><p class="muted small">Dùng khi đi khảo sát tại di tích. Tick các mục em đã kiểm tra xong (lưu trên thiết bị này).</p>' +
      '<ul class="fvc">' + items.map(function (c) {
        var done = !!state.fvc[c.id];
        return '<li class="fvc__item' + (done ? ' is-done' : '') + '"><label><input type="checkbox" data-fvc="' + esc(c.id) + '"' + (done ? ' checked' : '') + '><span class="fvc__box" aria-hidden="true"></span>' +
          '<span class="fvc__txt"><span class="fvc__top"><span class="fvc__id">' + esc(c.id) + '</span><span class="prio prio--' + esc(c.priority) + '">' + esc(PR[c.priority] || c.priority) + '</span>' + vBadge('field_verification_required', 'vb--sm') + '</span>' +
          '<strong>' + esc(c.target) + '</strong><span>' + esc(c.action) + '</span></span></label></li>';
      }).join('') + '</ul></div></details>';
  }
  function updateFvcCount() {
    var el = $('#fvcCount');
    if (!el) return;
    var items = arr(state.data.field_verification_checklist), n = items.filter(function (c) { return state.fvc[c.id]; }).length;
    el.textContent = n + '/' + items.length;
  }

  function renderInfo(d) {
    state.fvc = store('heritage-fvc:' + state.id) || {};
    $('#panel-info').innerHTML = (isMountain() ? etiquetteHtml(d) : infoHtml(d) + etiquetteHtml(d)) + (isMountain() ? infoHtml(d) : '') + legendHtml(d) +
      '<section class="block"><h2 class="block__title">Minh bạch nguồn & kiểm chứng</h2>' + (isMemorial() ? '<p class="note note--warn">Một số nguồn pháp lý chỉ dẫn tới trang chủ, chưa phải văn bản gốc; cần đối chiếu độc lập. Câu Q-12 ghi 1,6 m, trong khi phần mô tả ghi 1,6 m²; cần xác minh đơn vị và bối cảnh thực địa.</p>' : '') + '<div class="acc-group">' +
      sourcesHtml(d) + researchHtml(d) + checklistHtml(d) + '</div></section>';
    updateFvcCount();
  }

  /* ---------------------------------------------------------------
     13. FOOTER
     --------------------------------------------------------------- */
  function renderFooter(d) {
    var md = d.metadata || {}, ov = d.overview || {};
    var imgSrcs = imageSources(d);
    var imgCredit = imgSrcs.length === 1 && imgSrcs[0] === 'Wikimedia Commons'
      ? 'Ảnh: Wikimedia Commons (xem giấy phép tại từng ảnh).'
      : ('Nguồn ảnh: ' + esc(imgSrcs.length ? imgSrcs.join(', ') : 'tư liệu tham khảo') + ' (xem thông tin nguồn tại từng ảnh).');
    $('#footer').innerHTML =
      '<p class="footer__name">' + esc(ov.official_name || '') + '</p>' +
      '<p>' + esc((ov.current_location && ov.current_location.full_address) || '') + '</p>' +
      '<p class="small">Dự án STEM “' + esc(md.project_name || 'Di sản số và văn hóa số') + '” – học sinh lớp 10. ' + imgCredit + '</p>' +
      '<p class="small muted">Hồ sơ v' + esc(md.version || d.schema_version || '') + (md.research_date ? ' · nghiên cứu ' + esc(fmtDate(md.research_date)) : '') +
      ' · mã <code>' + esc(d.id || state.id) + '</code> · ' + (state.origin === 'fallback' ? 'dữ liệu nhúng sẵn (chế độ ngoại tuyến)' : 'tải từ tệp JSON') + '</p>' +
      '<a class="footer__top" href="#" data-action="to-top">↑ Lên đầu trang</a>';
    $('#footer').hidden = false;
  }

  /* ---------------------------------------------------------------
     14. TAB, DIALOG, ĐIỀU HƯỚNG
     --------------------------------------------------------------- */
  function buildTabs(d) {
    var defs = [
      { id: 'overview', label: 'Tổng quan', icon: 'overview', render: renderOverview, ok: true },
      { id: 'journey', label: 'Hành trình', icon: 'journey', render: renderJourney, ok: arr(d.visitor_journey && d.visitor_journey.stops).length || arr(d.architecture).length },
      { id: 'audio', label: 'Audio', icon: 'audio', render: renderAudio, ok: !!d.audio_guides },
      { id: 'gallery', label: 'Ảnh', icon: 'gallery', render: renderGallery, ok: arr(d.gallery).length },
      { id: 'quiz', label: 'Quiz', icon: 'quiz', render: renderQuiz, ok: arr(d.quiz && d.quiz.questions).length },
      { id: 'info', label: 'Thông tin', icon: 'info', render: renderInfo, ok: true }
    ];
    state.tabs = defs.filter(function (t) { return t.ok; });
    var nav = $('#tabs'), main = $('#main');
    nav.innerHTML = state.tabs.map(function (t) {
      return '<button type="button" class="tab" role="tab" id="tab-' + t.id + '" aria-controls="panel-' + t.id + '" aria-selected="false" data-action="tab" data-tab="' + t.id + '" tabindex="-1">' +
        icon(t.icon) + '<span>' + esc(t.label) + '</span></button>';
    }).join('');
    nav.hidden = false;
    state.tabs.forEach(function (t) {
      var p = document.createElement('section');
      p.className = 'panel';
      p.id = 'panel-' + t.id;
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', 'tab-' + t.id);
      p.hidden = true;
      main.appendChild(p);
      t.render(d);
    });
  }

  function switchTab(id, opts) {
    opts = opts || {};
    if (!state.tabs.some(function (t) { return t.id === id; })) id = state.tabs[0].id;
    state.tab = id;
    state.tabs.forEach(function (t) {
      var on = t.id === id;
      var b = $('#tab-' + t.id), p = $('#panel-' + t.id);
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      p.hidden = !on;
    });
    if (opts.hash !== false) {
      try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (e) { /* file:// một số trình duyệt chặn */ }
    }
    if (opts.scroll !== false) {
      var top = $('#main').getBoundingClientRect().top + window.pageYOffset - (window.matchMedia('(min-width: 768px)').matches ? $('#tabs').offsetHeight : 0) - 8;
      if (window.pageYOffset > top) window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  function showDialog(dlg) {
    if (dlg.open) return;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeDialogs() {
    $$('dialog[open]').forEach(function (d) { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); });
  }
  function openModal(o) {
    $('#modalKicker').textContent = o.kicker || '';
    $('#modalTitle').textContent = o.title || '';
    $('#modalBody').innerHTML = o.html || '';
    showDialog($('#modal'));
  }

  function gotoSource(id) {
    closeDialogs();
    switchTab('info', { scroll: false });
    var acc = $('#srcAcc');
    if (acc) acc.open = true;
    var t = document.getElementById('src-' + id);
    if (t) {
      t.open = true;
      setTimeout(function () { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60);
      t.classList.add('flash');
      setTimeout(function () { t.classList.remove('flash'); }, 2200);
    } else {
      toast('Không tìm thấy nguồn ' + id);
    }
  }

  /* ---------------------------------------------------------------
     15. SỰ KIỆN (ủy quyền)
     --------------------------------------------------------------- */
  function onClick(e) {
    var dlg = e.target;
    if (dlg && dlg.tagName === 'DIALOG') { dlg.close(); return; }          // bấm nền mờ để đóng
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var a = el.getAttribute('data-action');
    switch (a) {
      case 'tab': e.preventDefault(); switchTab(el.getAttribute('data-tab')); break;
      case 'close-dialog': closeDialogs(); break;
      case 'to-top': e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'hero-audio':
        switchTab('audio', { scroll: false });
        selectAudio('short_30_45s', { play: true, scroll: false });
        $('#panel-audio').scrollIntoView({ block: 'start', behavior: 'smooth' });
        break;
      case 'hero-quiz': switchTab('quiz', { scroll: false }); $('#main').scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
      case 'memorial':
        var count = (Number(store('heritage-memorial:' + state.id)) || 0) + 1;
        store('heritage-memorial:' + state.id, count);
        $('.memorial-count').textContent = count + ' lượt tưởng niệm trên thiết bị này';
        $('#hero').classList.add('is-remembered');
        break;
      case 'admin-step': setAdminStep(Number(el.getAttribute('data-i'))); break;
      case 'legal': openLegal(); break;
      case 'intro':
        state.introKey = el.getAttribute('data-key');
        $$('[data-action="intro"]').forEach(function (b) { var on = b === el; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        $('#introBody').innerHTML = introHtml(state.introKey);
        break;
      case 'value': openValue(Number(el.getAttribute('data-i'))); break;
      case 'jview':
        state.journeyView = el.getAttribute('data-view');
        $$('[data-action="jview"]').forEach(function (b) { var on = b === el; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        $('#journeyBody').innerHTML = journeyViewHtml(state.data);
        break;
      case 'lc':
        var open = el.getAttribute('aria-expanded') !== 'true';
        el.setAttribute('aria-expanded', open ? 'true' : 'false');
        el.classList.toggle('is-open', open);
        $('.lc__toggle', el).textContent = open ? 'Thu gọn' : 'Mở rộng';
        break;
      case 'stop-next':
        var nx = document.getElementById('stop-' + el.getAttribute('data-stop'));
        if (nx) { nx.open = true; nx.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        break;
      case 'stop-audio':
        switchTab('audio', { scroll: false });
        selectAudio(el.getAttribute('data-stop'), { play: true, variant: 'full', scroll: false });
        $('#panel-audio').scrollIntoView({ block: 'start', behavior: 'smooth' });
        break;
      case 'audio-select': selectAudio(el.getAttribute('data-key'), { play: el.getAttribute('data-play') === '1' }); break;
      case 'audio-toggle': Speech.toggle(); break;
      case 'audio-stop': Speech.stop(); break;
      case 'audio-rate':
        Speech.setRate(parseFloat(el.getAttribute('data-rate')));
        $$('[data-action="audio-rate"]').forEach(function (b) { var on = b === el; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        break;
      case 'audio-variant':
        selectAudio(state.audio.items[state.audio.cur].key, { variant: el.getAttribute('data-v'), play: false });
        break;
      case 'gallery-filter':
        var category = el.getAttribute('data-category');
        $$('.gallery-filter button').forEach(function (b) { var active = b === el; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', active ? 'true' : 'false'); });
        $$('.gal__item').forEach(function (item) { item.hidden = category !== 'Tất cả' && item.getAttribute('data-category').indexOf(category) !== 0; });
        break;
      case 'gallery-open': openLightbox(Number(el.getAttribute('data-i'))); break;
      case 'lb-prev': lbStep(-1); break;
      case 'lb-next': lbStep(1); break;
      case 'q-filter':
        state.quiz.level = el.getAttribute('data-level');
        refreshQuizHead();
        $('#quizList').innerHTML = quizListHtml();
        break;
      case 'q-option': answerQuestion(el.getAttribute('data-q'), el.getAttribute('data-opt')); break;
      case 'q-reveal': revealQuestion(el.getAttribute('data-q')); break;
      case 'quiz-reset':
        if (window.confirm('Xóa kết quả và ghi chú quiz để làm lại từ đầu?')) {
          state.quiz.progress = {}; state.quiz.notes = {}; state.quiz.badge = false;
          saveQuiz(); refreshQuizHead(); $('#quizList').innerHTML = quizListHtml();
          toast('Đã đặt lại bộ câu hỏi.');
        }
        break;
      case 'badge-show': showBadge(); break;
      case 'src': gotoSource(el.getAttribute('data-src')); break;
      default: break;
    }
  }

  function answerQuestion(id, opt) {
    var q = quizQuestions().filter(function (x) { return x.id === id; })[0];
    if (!q || state.quiz.progress[id]) return;
    var ok = opt === q.correct_answer;
    state.quiz.progress[id] = { choice: opt, correct: ok, pts: ok ? (Number(q.points) || 0) : 0 };
    saveQuiz();
    refreshQuizCard(id);
    refreshQuizHead();
    checkBadge();
  }
  function revealQuestion(id) {
    var q = quizQuestions().filter(function (x) { return x.id === id; })[0];
    if (!q || state.quiz.progress[id]) return;
    var ta = document.getElementById('note-' + id);
    var note = ta ? ta.value.trim() : '';
    state.quiz.notes[id] = note;
    state.quiz.progress[id] = { revealed: true, pts: note.length >= CONFIG.MIN_NOTE_LENGTH ? (Number(q.points) || 0) : 0 };
    saveQuiz();
    refreshQuizCard(id);
    refreshQuizHead();
    checkBadge();
  }

  function onInput(e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('note-input')) {
      state.quiz.notes[t.getAttribute('data-q')] = t.value;
      clearTimeout(onInput._t);
      onInput._t = setTimeout(saveQuiz, 400);
    }
  }
  function onChange(e) {
    var t = e.target;
    if (t && t.hasAttribute && t.hasAttribute('data-fvc')) {
      state.fvc[t.getAttribute('data-fvc')] = t.checked;
      store('heritage-fvc:' + state.id, state.fvc);
      var li = t.closest('.fvc__item');
      if (li) li.classList.toggle('is-done', t.checked);
      updateFvcCount();
    }
  }

  function onKey(e) {
    var t = e.target;
    // mũi tên trái/phải trong thanh tab & thanh mốc hành chính
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && t.closest) {
      var group = t.closest('[role="tablist"]');
      if (group) {
        var btns = $$('[role="tab"]', group), i = btns.indexOf(t);
        if (i > -1) {
          e.preventDefault();
          var n = btns[(i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length];
          n.focus(); n.click();
        }
        return;
      }
    }
    var lb = $('#lightbox');
    if (lb && lb.open) {
      if (e.key === 'ArrowRight') lbStep(1);
      else if (e.key === 'ArrowLeft') lbStep(-1);
    }
  }

  /** Ảnh lỗi: thử ảnh gốc, nếu vẫn lỗi thì thay bằng khung chữ gọn (không để ảnh vỡ). */
  function onImgError(e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.classList.contains('js-img')) return;
    var full = img.getAttribute('data-full');
    if (full && !img.getAttribute('data-retried') && img.src !== full) {
      img.setAttribute('data-retried', '1');
      img.src = full;
      return;
    }
    if (img.classList.contains('js-img--hero')) { img.remove(); return; }
    var box = document.createElement('span');
    box.className = 'img-fail' + (img.id === 'lbImg' ? ' lb__fail' : '');
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', img.alt || 'Ảnh');
    box.innerHTML = '<span class="img-fail__ico" aria-hidden="true">🖼</span><span>Chưa tải được ảnh<br><small>Có thể đang ngoại tuyến – kết nối mạng để xem.</small></span>';
    if (img.parentNode) img.parentNode.replaceChild(box, img);
  }

  /* ---------------------------------------------------------------
     16. KHỞI ĐỘNG
     --------------------------------------------------------------- */
  function init(d) {
    if (d.schema_version && String(d.schema_version).split('.')[0] !== '2') {
      console.warn('[Di sản số] Dữ liệu có schema_version ' + d.schema_version + ' – khung mẫu được viết cho 2.x.');
    }
    state.data = d;
    state.id = state.id || d.id;
    if (isMemorial()) { document.documentElement.setAttribute('data-theme', 'memorial'); Speech.setRate(0.9); }
    if (isMountain()) document.documentElement.setAttribute('data-theme', 'mountain-eco');
    if (isTaThiet()) document.documentElement.setAttribute('data-theme', 'forest-command');
    if (isBuGiaMap()) document.documentElement.setAttribute('data-theme', 'rainforest-biodiversity');
    if (isChuaChan()) document.documentElement.setAttribute('data-theme', 'sacred-peak');
    if (isHoTriAn()) document.documentElement.setAttribute('data-theme', 'hydro-reservoir');
    if (isTanHiep()) document.documentElement.setAttribute('data-theme', 'tan-hiep-memorial');
    updateFavicon(getBadgeSpec());
    $('#stateLoading').hidden = true;
    renderHero(d);
    if (isMountain()) {
      var alert = document.createElement('aside');
      alert.className = 'mountain-alert';
      alert.setAttribute('role', 'note');
      alert.innerHTML = '<strong>Lưu ý trước khi đến</strong><p>Tuyến cáp treo dài 2.063 m đã ngừng hoạt động. Hiện nay đi xe lên Đồi Bằng Lăng (~450 m), rồi leo bộ 1.767 bậc đá lên đỉnh.</p>';
      $('#hero').insertAdjacentElement('afterend', alert);
    }
    renderAdmin(d);
    state.gallery = arr(d.gallery).filter(function (g) { return isHttp(g.url); });
    buildTabs(d);
    renderFooter(d);
    var hash = (location.hash || '').replace('#', '');
    switchTab(hash, { scroll: false, hash: false });
  }

  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('keydown', onKey);
  document.addEventListener('error', onImgError, true);
  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').replace('#', '');
    if (state.data && h && h !== state.tab && state.tabs.some(function (t) { return t.id === h; })) switchTab(h, { hash: false });
  });

  loadData().then(function (d) {
    try { init(d); } catch (err) { console.error('[Di sản số] Lỗi dựng giao diện:', err); showError(err); }
  }).catch(function (err) {
    console.warn('[Di sản số] Không nạp được dữ liệu:', err && err.message);
    showError(err);
  });
})();
