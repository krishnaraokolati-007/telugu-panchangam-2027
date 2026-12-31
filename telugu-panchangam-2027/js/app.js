/* =========================================================
   తెలుగు పంచాంగం 2027 — App Router, Global Search, Modals
   ========================================================= */
(function (global) {
  'use strict';

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  function getRealTodayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getDefaultDisplayDate() {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
  }

  function getCurrentLocation() {
    const st = global.Store.get();
    if (st.locationId === 'custom' && st.customLocation) return st.customLocation;
    return global.CalendarData.LOCATIONS.find((l) => l.id === st.locationId) || global.CalendarData.LOCATIONS[0];
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function applyThemeAndLang() {
    const st = global.Store.get();
    document.documentElement.setAttribute('data-theme', st.theme || 'light');
    document.documentElement.style.setProperty('--font-scale', String(st.fontScale || 1));
    document.documentElement.lang = global.I18N.getLang();
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.textContent = st.theme === 'dark' ? '☀️' : '🌙';
    const locBtn = document.getElementById('loc-chip-label');
    if (locBtn) locBtn.textContent = getCurrentLocation().nameTe.split(' ')[0];
    const langSel = document.getElementById('lang-select');
    if (langSel) langSel.value = global.I18N.getLang();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = global.I18N.t(el.dataset.i18n);
    });
  }

  function renderDrawerLinks() {
    const ms = global.I18N.t('menuSections');
    const items = [
      ['#/festivals', '🪔', ms.festivals],
      ['#/grahanalu', '🌘', ms.grahanalu],
      ['#/astro-tools', '🔭', ms.astroTools],
      ['#/dos-donts', '⚖️', ms.dosDonts],
      ['#/learning', '🎓', ms.learning],
      ['#/stotras', '📿', ms.stotras],
      ['#/puja', '🙏', ms.puja],
      ['#/vratamulu', '🌸', ms.vratamulu],
      ['#/pilgrimage', '🛕', ms.pilgrimage],
      ['#/sadhana', '🧘', ms.sadhana],
      ['#/faq', '❓', ms.faq],
      ['#/quiz', '🎯', ms.quiz],
      ['#/reminders', '🔔', ms.reminders],
      ['#/bookmarks', '🔖', ms.bookmarks],
      ['#/sources', '📋', ms.sources],
      ['#/admin', '🔐', ms.admin]
    ];
    const box = document.getElementById('drawer-links');
    if (box) {
      box.innerHTML = items.map(([href, ico, lbl]) => `<a href="${href}" class="drawer-link" data-close-drawer><span>${ico}</span><span>${esc(lbl)}</span></a>`).join('');
      box.querySelectorAll('[data-close-drawer]').forEach((a) => { a.onclick = closeDrawer; });
    }
  }

  function render() {
    applyThemeAndLang();
    renderDrawerLinks();
    const rawHash = (location.hash || '#/').slice(1);
    const parts = rawHash.split('/').filter(Boolean);
    const route = parts[0] || 'home';
    const param = parts[1] ? decodeURIComponent(parts[1]) : null;

    const root = document.getElementById('app-root');
    if (!root) return;

    let html = '';
    if (route === 'home') html = global.ViewsMain.renderHome();
    else if (route === 'calendar') html = global.ViewsMain.renderCalendar(param);
    else if (route === 'festivals') html = global.ViewsMain.renderFestivalsList();
    else if (route === 'festival') html = global.ViewsMain.renderFestivalDetail(param);
    else if (route === 'muhurtham') html = global.ViewsMain.renderMuhurtham();
    else if (route === 'grahanalu') html = global.ViewsMain.renderGrahanalu();
    else if (route === 'rashi') html = global.ViewsAstro.renderRashiPhalalu();
    else if (route === 'astro-tools') html = global.ViewsAstro.renderAstroTools();
    else if (route === 'dos-donts') html = global.ViewsAstro.renderDosDonts();
    else if (route === 'learning') html = global.ViewsAstro.renderLearning();
    else if (route === 'spiritual') html = global.ViewsSpiritual.renderSpiritual();
    else if (route === 'stotras') html = global.ViewsSpiritual.renderStotras();
    else if (route === 'puja') html = global.ViewsSpiritual.renderPuja();
    else if (route === 'vratamulu') html = global.ViewsSpiritual.renderVratamulu();
    else if (route === 'pilgrimage') html = global.ViewsSpiritual.renderPilgrimage();
    else if (route === 'sadhana') html = global.ViewsSpiritual.renderSadhana();
    else if (route === 'faq') html = global.ViewsSpiritual.renderFAQ();
    else if (route === 'quiz') html = global.ViewsSpiritual.renderQuiz();
    else if (route === 'reminders') html = global.ViewsSpiritual.renderReminders();
    else if (route === 'bookmarks') html = global.ViewsSpiritual.renderBookmarks();
    else if (route === 'sources') html = global.ViewsSpiritual.renderSources();
    else if (route === 'admin') html = global.ViewsSpiritual.renderAdmin();
    else html = global.ViewsMain.renderHome();

    root.innerHTML = html;

    // Update active nav indicators
    const navGroup = ['festivals','festival','grahanalu'].includes(route) ? 'calendar'
      : ['stotras','puja','vratamulu','pilgrimage','sadhana','faq','quiz'].includes(route) ? 'spiritual'
      : ['astro-tools','dos-donts','learning'].includes(route) ? 'rashi' : route;
    document.querySelectorAll('[data-nav]').forEach((a) => {
      a.classList.toggle('active', a.dataset.nav === navGroup);
    });

    // Bind global action buttons inside rendered content
    root.querySelectorAll('[data-share]').forEach((b) => {
      b.onclick = () => {
        const text = b.dataset.share;
        const waUrl = 'https://wa.me/?text=' + encodeURIComponent(text);
        if (navigator.share) navigator.share({ text }).catch(() => window.open(waUrl, '_blank'));
        else window.open(waUrl, '_blank');
      };
    });
    root.querySelectorAll('[data-bookmark]').forEach((b) => {
      b.onclick = () => {
        try {
          const item = JSON.parse(b.dataset.bookmark);
          const added = global.Store.toggleBookmark(item);
          toast(added ? '★ బుక్‌మార్క్‌లలో సేవ్ అయింది' : 'బుక్‌మార్క్ తొలగించబడింది');
          render();
        } catch (e) {}
      };
    });

    global.ViewsMain.bindMainEvents(root);
    global.ViewsAstro.bindAstroEvents(root);
    global.ViewsSpiritual.bindSpiritualEvents(root);
  }

  function openDrawer() {
    document.getElementById('menu-drawer').classList.add('open');
    document.getElementById('drawer-backdrop').classList.add('open');
  }
  function closeDrawer() {
    document.getElementById('menu-drawer').classList.remove('open');
    document.getElementById('drawer-backdrop').classList.remove('open');
  }

  function openSearchModal() {
    const ov = document.getElementById('search-overlay');
    ov.classList.add('open');
    const inp = document.getElementById('global-search-inp');
    inp.value = '';
    runGlobalSearch('');
    setTimeout(() => inp.focus(), 50);
  }

  function runGlobalSearch(q) {
    const box = document.getElementById('global-search-results');
    const term = q.trim().toLowerCase();
    const hits = [];
    if (!term) {
      box.innerHTML = `<p style="color:var(--text-muted); font-size:0.88rem;">ఉగాది, దీపావళి, విష్ణు సహస్రనామం, తిరుమల, మేష, ఏకాదశి, గ్రహణం వంటి పదాలు టైప్ చేయండి.</p>`;
      return;
    }
    global.CalendarData.FESTIVALS_2027.concat(global.Store.get().cms.customFestivals || []).forEach((f) => {
      if ((f.nameTe + f.nameEn + f.date + f.importance).toLowerCase().includes(term)) hits.push({ ico: '🪔', title: `${f.nameTe} (${f.date})`, href: `#/festival/${f.id}` });
    });
    global.SpiritualData.STOTRAS.forEach((s) => {
      if ((s.titleTe + s.titleEn + s.deity).toLowerCase().includes(term)) hits.push({ ico: '📿', title: s.titleTe, href: '#/stotras' });
    });
    global.SpiritualData.PUJAS.forEach((p) => {
      if ((p.title + p.deity).toLowerCase().includes(term)) hits.push({ ico: '🙏', title: p.title, href: '#/puja' });
    });
    global.AstroData.RASHIS.forEach((r) => {
      if ((r.nameTe + r.nameEn).toLowerCase().includes(term)) hits.push({ ico: r.sym, title: r.nameTe, href: '#/rashi' });
    });
    global.SpiritualData.TEMPLES.forEach((t) => {
      if ((t.name + t.loc + t.deity).toLowerCase().includes(term)) hits.push({ ico: '🛕', title: t.name, href: '#/pilgrimage' });
    });
    global.SpiritualData.FAQS.forEach((f) => {
      if ((f.q + f.a).toLowerCase().includes(term)) hits.push({ ico: '❓', title: f.q, href: '#/faq' });
    });
    box.innerHTML = hits.slice(0, 20).map((h) => `<a href="${h.href}" class="timing-row" style="text-decoration:none; color:var(--text);" data-close-search><span>${h.ico} ${esc(h.title)}</span><span>→</span></a>`).join('') || `<p style="color:var(--text-muted);">ఫలితాలు కనుగొనబడలేదు.</p>`;
    box.querySelectorAll('[data-close-search]').forEach((a) => { a.onclick = () => document.getElementById('search-overlay').classList.remove('open'); });
  }

  function openLocationModal() {
    const ov = document.getElementById('loc-overlay');
    const sel = document.getElementById('loc-select-modal');
    sel.innerHTML = global.CalendarData.LOCATIONS.map((l) => `<option value="${l.id}" ${l.id === global.Store.get().locationId ? 'selected' : ''}>${esc(l.nameTe)} — ${esc(l.nameEn)}</option>`).join('');
    ov.classList.add('open');
  }

  function init() {
    window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
    document.getElementById('theme-toggle').onclick = () => {
      global.Store.update((s) => { s.theme = s.theme === 'dark' ? 'light' : 'dark'; });
      applyThemeAndLang();
    };
    document.getElementById('lang-select').onchange = (e) => {
      global.I18N.setLang(e.target.value);
      render();
    };
    document.getElementById('menu-btn').onclick = openDrawer;
    document.getElementById('drawer-close').onclick = closeDrawer;
    document.getElementById('drawer-backdrop').onclick = closeDrawer;
    document.getElementById('search-btn').onclick = openSearchModal;
    document.getElementById('search-close').onclick = () => document.getElementById('search-overlay').classList.remove('open');
    document.getElementById('global-search-inp').oninput = (e) => runGlobalSearch(e.target.value);
    document.getElementById('loc-btn').onclick = openLocationModal;
    document.getElementById('loc-close').onclick = () => document.getElementById('loc-overlay').classList.remove('open');
    document.getElementById('loc-save').onclick = () => {
      const val = document.getElementById('loc-select-modal').value;
      global.Store.update((s) => { s.locationId = val; });
      document.getElementById('loc-overlay').classList.remove('open');
      toast('📍 ప్రాంతం మార్చబడింది!');
      render();
    };
    document.getElementById('loc-custom-save').onclick = () => {
      const name = document.getElementById('cl-name').value.trim() || 'Custom';
      const lat = parseFloat(document.getElementById('cl-lat').value);
      const lon = parseFloat(document.getElementById('cl-lon').value);
      if (isNaN(lat) || isNaN(lon)) return toast('సరైన అక్షాంశం/రేఖాంశం ఇవ్వండి');
      global.Store.update((s) => {
        s.locationId = 'custom';
        s.customLocation = { id: 'custom', nameTe: name, nameEn: name, lat, lon, tz: 5.5 };
      });
      document.getElementById('loc-overlay').classList.remove('open');
      toast(`📍 ${name} సెట్ చేయబడింది!`);
      render();
    };
    document.getElementById('font-inc').onclick = () => {
      global.Store.update((s) => { s.fontScale = Math.min(1.3, +(Number(s.fontScale || 1) + 0.08).toFixed(2)); });
      applyThemeAndLang();
    };
    document.getElementById('font-dec').onclick = () => {
      global.Store.update((s) => { s.fontScale = Math.max(0.88, +(Number(s.fontScale || 1) - 0.08).toFixed(2)); });
      applyThemeAndLang();
    };

    render();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  global.App = {
    init, render, toast,
    getCurrentLocation,
    getRealTodayIso,
    getDefaultDisplayDate,
    openLocationModal
  };

  document.addEventListener('DOMContentLoaded', init);
})(window);
