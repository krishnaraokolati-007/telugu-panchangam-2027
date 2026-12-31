/* =========================================================
   తెలుగు పంచాంగం 2027 — LocalStorage & Admin CMS Store
   ========================================================= */
(function (global) {
  'use strict';

  const KEY = 'tp2027_store_v1';

  const DEFAULT_STORE = {
    theme: 'light',
    locationId: 'vizianagaram',
    customLocation: null,
    selectedRashi: 0,
    fontScale: 1,
    bookmarks: [],         // [{type, id, title, href, ts}]
    recentlyViewed: [],    // [{type, id, title, href, ts}]
    reminders: [],         // [{id, title, date, time, enabled}]
    notifPrefs: {
      dailyPanchangam: true,
      festivals: true,
      ekadashi: true,
      pournami: true,
      amavasya: true,
      pradosham: false,
      muhurthams: false,
      dailyMessage: true
    },
    sadhana: {
      program: 21, // 21 or 48
      startDate: '',
      completedDays: {}, // { 'YYYY-MM-DD': true }
      dailyChecklist: {
        meditation: false, pranayama: false, japa: false,
        gita: false, stotra: false, gratitude: false
      },
      checklistDate: '',
      japaCount: 0,
      japaMalas: 0,
      japaMantra: 'ఓం నమో భగవతే వాసుదేవాయ'
    },
    quiz: {
      totalAnswered: 0,
      totalCorrect: 0,
      streak: 0,
      bestScore: 0,
      dailyDate: '',
      dailyDone: false,
      badges: []
    },
    birthProfile: {
      name: '', dob: '', tob: '06:00', place: 'Vizianagaram', lat: 18.1067, lon: 83.3956
    },
    userQuestions: [], // [{id, question, name, date, status, answer}]
    // Admin CMS dynamic content overrides/additions
    cms: {
      adminPinHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', // default demo: admin123
      customFestivals: [],
      customArticles: [],
      customStotras: [],
      customQuiz: [],
      customTemples: [],
      customMessages: [],
      customYears: [2027],
      rashiOverrides: {},
      panchangNotes: {} // { 'YYYY-MM-DD': 'custom note' }
    }
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(DEFAULT_STORE);
      const parsed = JSON.parse(raw);
      return deepMerge(structuredClone(DEFAULT_STORE), parsed);
    } catch (e) {
      return structuredClone(DEFAULT_STORE);
    }
  }

  function deepMerge(target, src) {
    if (!src || typeof src !== 'object') return target;
    for (const k of Object.keys(src)) {
      if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])) {
        deepMerge(target[k], src[k]);
      } else {
        target[k] = src[k];
      }
    }
    return target;
  }

  let state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function get() { return state; }

  function update(fn) {
    fn(state);
    save();
  }

  function toggleBookmark(item) {
    const idx = state.bookmarks.findIndex((b) => b.type === item.type && b.id === item.id);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      save();
      return false;
    } else {
      state.bookmarks.unshift({ ...item, ts: Date.now() });
      state.bookmarks = state.bookmarks.slice(0, 60);
      save();
      return true;
    }
  }

  function isBookmarked(type, id) {
    return state.bookmarks.some((b) => b.type === type && b.id === id);
  }

  function addRecent(item) {
    state.recentlyViewed = state.recentlyViewed.filter((r) => !(r.type === item.type && r.id === item.id));
    state.recentlyViewed.unshift({ ...item, ts: Date.now() });
    state.recentlyViewed = state.recentlyViewed.slice(0, 20);
    save();
  }

  function awardBadge(id, label) {
    if (!state.quiz.badges.some((b) => b.id === id)) {
      state.quiz.badges.push({ id, label, ts: Date.now() });
      save();
      return true;
    }
    return false;
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(str) {
    const parsed = JSON.parse(str);
    state = deepMerge(structuredClone(DEFAULT_STORE), parsed);
    save();
  }

  async function sha256(text) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Simple fallback hash if subtle crypto unavailable on non-HTTPS localhost
    return text === 'admin123'
      ? '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9'
      : 'fallback_' + text;
  }

  global.Store = { get, update, save, toggleBookmark, isBookmarked, addRecent, awardBadge, exportJSON, importJSON, sha256 };
})(window);
