/* =========================================================
   తెలుగు పంచాంగం 2027 — Main Views
   Home Dashboard | Complete 2027 Calendar | Festivals |
   Muhurtham (13 categories) | Grahanalu (Eclipses)
   ========================================================= */
(function (global) {
  'use strict';

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const getLoc = () => global.App.getCurrentLocation();
  const t = (k) => global.I18N.t(k);
  const lang = () => global.I18N.getLang();

  function formatGregDate(y, m, d) {
    const months = ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్'];
    const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    if (lang() === 'en') return `${d} ${monthsEn[m - 1]} ${y}`;
    return `${d} ${months[m - 1]} ${y}`;
  }

  function renderPanchangCard(p, showShareBtn) {
    const fests = global.CalendarData.getFestivalsByDate(p.date.iso, global.Store.get().cms.customFestivals);
    const hol = global.CalendarData.getHolidayByDate(p.date.iso);
    const ecl = global.CalendarData.getEclipseByDate(p.date.iso);
    const cmsNote = global.Store.get().cms.panchangNotes[p.date.iso];
    const wdLabel = lang() === 'en' ? p.weekdayEn : lang() === 'hi' ? p.weekdayHi : p.weekdayTe;
    const tName = lang() === 'en' ? p.tithi.en : lang() === 'hi' ? p.tithi.hi : p.tithi.te;
    const nName = lang() === 'en' ? p.nakshatra.en : lang() === 'hi' ? p.nakshatra.hi : p.nakshatra.te;
    const mName = lang() === 'en' ? p.masaEn : lang() === 'hi' ? p.masaHi : p.masaTe;
    const pkName = lang() === 'en' ? p.pakshaEn : lang() === 'hi' ? p.pakshaHi : p.pakshaTe;
    const locName = lang() === 'en' ? (p.location.nameEn || p.location.nameTe) : p.location.nameTe;

    const shareText = `🕉️ ${t('appName')} — ${formatGregDate(p.date.year, p.date.month, p.date.day)} (${wdLabel})\n` +
      `📍 ${locName}\n` +
      `📅 శ్రీ ${p.samvatsaraTe} నామ సంవత్సరం | ${p.teluguDateStr}\n` +
      `🌙 తిథి: ${p.tithi.te} (${p.tithi.endTime} వరకు)\n` +
      `⭐ నక్షత్రం: ${p.nakshatra.te} (${p.nakshatra.endTime} వరకు)\n` +
      `🌅 సూర్యోదయం: ${p.sunrise} | సూర్యాస్తమయం: ${p.sunset}\n` +
      `⛔ రాహుకాలం: ${p.rahukalam}\n` +
      `✨ అభిజిత్: ${p.abhijit}`;

    return `
      <div class="hero-card">
        <img src="assets/hero-gopuram.svg" alt="" class="hero-bg" />
        <div class="hero-content">
          <div class="hero-top-row">
            <div>
              <div class="hero-samvat">🕉️ శ్రీ ${esc(p.samvatsaraTe)} నామ సంవత్సరం • శాలివాహన శకం ${p.shakaYear}</div>
              <div class="hero-date-main">${formatGregDate(p.date.year, p.date.month, p.date.day)} • ${esc(wdLabel)}</div>
              <div class="hero-date-sub">📍 ${esc(locName)} &nbsp;|&nbsp; ${esc(p.teluguDateStr)}</div>
            </div>
            <div class="hero-sunmoon">
              <div class="sun-pill">🌅 ${t('sunrise')}<strong>${esc(p.sunrise)}</strong></div>
              <div class="sun-pill">🌇 ${t('sunset')}<strong>${esc(p.sunset)}</strong></div>
              <div class="sun-pill">🌔 ${t('moonrise')}<strong>${esc(p.moonrise)}</strong></div>
              <div class="sun-pill">🌘 ${t('moonset')}<strong>${esc(p.moonset)}</strong></div>
            </div>
          </div>

          <div class="panchang-hero-grid">
            <div class="ph-cell">
              <div class="ph-label">${t('masam')} / ${t('paksham')}</div>
              <div class="ph-value">${esc(mName)}</div>
              <div class="ph-end">${esc(pkName)}${p.isAdhika ? ' (అధిక)' : ''}</div>
            </div>
            <div class="ph-cell">
              <div class="ph-label">${t('tithi')}</div>
              <div class="ph-value">${esc(tName)}</div>
              <div class="ph-end">${t('until')}: ${esc(p.tithi.endTime)} → ${esc(p.tithi.nextTe)}</div>
            </div>
            <div class="ph-cell">
              <div class="ph-label">${t('nakshatram')} (${p.nakshatra.pada} పాదం)</div>
              <div class="ph-value">${esc(nName)}</div>
              <div class="ph-end">${t('until')}: ${esc(p.nakshatra.endTime)} → ${esc(p.nakshatra.nextTe)}</div>
            </div>
            <div class="ph-cell">
              <div class="ph-label">${t('yogam')} / ${t('karanam')}</div>
              <div class="ph-value">${esc(p.yoga.te)}</div>
              <div class="ph-end">${esc(p.karana.te)} (${esc(p.karana.endTime)})</div>
            </div>
          </div>

          ${(fests.length || hol || ecl || cmsNote) ? `
            <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:6px;">
              ${fests.map((f) => `<a href="#/festival/${encodeURIComponent(f.id)}" class="badge gold" style="background:rgba(240,201,101,0.92); color:#450c0c;">🎉 ${esc(f.nameTe)}</a>`).join('')}
              ${hol ? `<span class="badge red" style="background:rgba(255,230,230,0.94); color:#8b1313;">🏛️ AP సెలవు: ${esc(hol.nameTe)}</span>` : ''}
              ${ecl ? `<a href="#/grahanalu" class="badge blue" style="background:rgba(220,240,255,0.94); color:#123d60;">🌘 ${esc(ecl.typeTe)}</a>` : ''}
              ${p.flags.isPournami ? `<span class="badge gold" style="background:#ffe082; color:#450c0c;">🌕 పౌర్ణమి</span>` : ''}
              ${p.flags.isAmavasya ? `<span class="badge" style="background:#2b1a12; color:#fff;">🌑 అమావాస్య</span>` : ''}
              ${p.flags.isEkadashi ? `<span class="badge gold" style="background:#ffd180; color:#450c0c;">🙏 ఏకాదశి</span>` : ''}
              ${p.flags.isPradosham ? `<span class="badge" style="background:#f8bbd0; color:#5a0c2e;">🔱 ప్రదోషం</span>` : ''}
              ${p.flags.isSankramanam ? `<span class="badge gold" style="background:#ffecb3; color:#450c0c;">☀️ సంక్రమణం</span>` : ''}
            </div>
          ` : ''}
          ${cmsNote ? `<div style="margin-top:8px; font-size:0.84rem; background:rgba(0,0,0,0.3); padding:7px 11px; border-radius:10px;">📌 ${esc(cmsNote)}</div>` : ''}

          ${showShareBtn ? `
            <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:8px;">
              <button class="btn btn-sm btn-whatsapp" data-share="${esc(shareText)}">📲 ${t('shareWhatsApp')}</button>
              <a href="#/calendar/${p.date.iso}" class="btn btn-sm btn-outline" style="background:rgba(255,255,255,0.92); color:#450c0c;">🔎 పూర్తి వివరాలు</a>
              <button class="btn btn-sm btn-outline" style="background:rgba(255,255,255,0.92); color:#450c0c;" onclick="window.App.openLocationModal()">📍 ${esc(locName)}</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderTimingsGrid(p) {
    return `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">⛔ అశుభ / వర్జిత సమయాలు</h3>
          <div class="timing-row bad"><span class="timing-name">${t('rahukalam')}</span><span class="timing-val">${esc(p.rahukalam)}</span></div>
          <div class="timing-row bad"><span class="timing-name">${t('yamagandam')}</span><span class="timing-val">${esc(p.yamagandam)}</span></div>
          <div class="timing-row warn"><span class="timing-name">${t('gulika')}</span><span class="timing-val">${esc(p.gulikakalam)}</span></div>
          <div class="timing-row warn"><span class="timing-name">${t('durmuhurtham')}</span><span class="timing-val">${p.durmuhurtham.map(esc).join('<br/>')}</span></div>
          <div class="timing-row bad"><span class="timing-name">${t('varjyam')}</span><span class="timing-val">${esc(p.varjyam)}</span></div>
        </div>
        <div class="card">
          <h3 class="card-title">✨ శుభ సమయాలు & రాశి స్థితి</h3>
          <div class="timing-row good"><span class="timing-name">${t('abhijit')}${p.abhijitWednesdayNote ? ' *' : ''}</span><span class="timing-val">${esc(p.abhijit)}</span></div>
          <div class="timing-row good"><span class="timing-name">${t('amrita')}</span><span class="timing-val">${esc(p.amrita)}</span></div>
          <div class="timing-row"><span class="timing-name">${t('moonRashi')}</span><span class="timing-val">${esc(p.moonRashi.te)}</span></div>
          <div class="timing-row"><span class="timing-name">${t('sunRashi')} / ${t('lagna')}</span><span class="timing-val">${esc(p.sunRashi.te)} / ${esc(p.lagnaAtSunrise.te)}</span></div>
          <div class="timing-row warn"><span class="timing-name">${t('chandrashtamam')}</span><span class="timing-val">${esc(p.chandrashtamam.te)} రాశి వారికి</span></div>
          ${p.abhijitWednesdayNote ? `<div style="font-size:0.74rem; color:var(--text-soft);">* సంప్రదాయం ప్రకారం బుధవారం అభిజిత్ ముహూర్తాన్ని శుభారంభాలకు సాధారణంగా నివారిస్తారు.</div>` : ''}
        </div>
      </div>
    `;
  }

  // ---------- 1. HOME DASHBOARD ----------
  function renderHome() {
    const today = global.App.getDefaultDisplayDate();
    const loc = getLoc();
    const p = global.PanchangEngine.calculateDayPanchangam(today.year, today.month, today.day, loc);
    const store = global.Store.get();
    const rashi = global.AstroData.RASHIS[store.selectedRashi || 0];

    const allMsgs = global.SpiritualData.DAILY_THOUGHTS.concat(store.cms.customMessages || []);
    const daySeed = (today.year * 372 + today.month * 31 + today.day) % allMsgs.length;
    const thought = allMsgs[daySeed];

    const weekdayDeities = [
      'సూర్యభగవానుడు — ఆదిత్య హృదయం పఠనం',
      'పరమశివుడు — శివాభిషేకం & లింగాష్టకం',
      'హనుమంతుడు / సుబ్రహ్మణ్యుడు — హనుమాన్ చాలీసా',
      'మహాగణపతి / విష్ణువు — విష్ణు సహస్రనామం',
      'దత్తాత్రేయుడు / గురు దక్షిణామూర్తి — గురు వందనం',
      'మహాలక్ష్మి / లలితా దేవి — కనకధార / లలితా స్తోత్రం',
      'వేంకటేశ్వరస్వామి / శనిదేవుడు — గోవింద నామావళి'
    ];
    const specialPuja = weekdayDeities[p.date.weekday];

    const allFests = global.CalendarData.FESTIVALS_2027.concat(store.cms.customFestivals || [])
      .filter((f) => f.date >= p.date.iso)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 6);

    const nextMarriages = global.CalendarData.MARRIAGE_DATES_2027
      .filter((d) => d >= p.date.iso)
      .slice(0, 6);

    return `
      ${renderPanchangCard(p, true)}

      <div class="quick-grid">
        <a href="#/calendar" class="quick-tile"><span class="qt-ico">📅</span>2027 క్యాలెండర్</a>
        <a href="#/festivals" class="quick-tile"><span class="qt-ico">🪔</span>పండుగలు</a>
        <a href="#/muhurtham" class="quick-tile"><span class="qt-ico">💍</span>ముహూర్తాలు</a>
        <a href="#/grahanalu" class="quick-tile"><span class="qt-ico">🌘</span>గ్రహణాలు</a>
        <a href="#/stotras" class="quick-tile"><span class="qt-ico">📿</span>స్తోత్రాలు</a>
        <a href="#/quiz" class="quick-tile"><span class="qt-ico">🎯</span>క్విజ్</a>
      </div>

      ${renderTimingsGrid(p)}

      <div class="grid-2">
        <div class="card card-gold">
          <h3 class="card-title">✨ ${t('dailyThought')}</h3>
          <p style="font-size:1.02rem; font-weight:600; color:var(--maroon); margin:4px 0 10px;">${esc(thought)}</p>
          <div style="font-size:0.86rem; background:var(--bg-alt); padding:9px 11px; border-radius:10px;">
            <strong>🛕 ${t('specialPuja')}:</strong> ${esc(specialPuja)}
          </div>
          <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
            <a href="#/puja" class="btn btn-sm btn-outline">పూజా విధానం</a>
            <a href="#/sadhana" class="btn btn-sm btn-outline">జపమాల / సాధన</a>
            <button class="btn btn-sm btn-whatsapp" data-share="🕉️ నేటి సూక్తి: ${esc(thought)} — తెలుగు పంచాంగం 2027">షేర్</button>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">
            <span>♈ నేటి రాశి ఫలం — ${esc(rashi.nameTe)}</span>
            <a href="#/rashi" class="btn btn-sm btn-outline">${t('viewAll')}</a>
          </h3>
          <div style="margin-bottom:8px;">
            <select class="select" id="home-rashi-select" style="padding:6px 10px; font-size:0.86rem;">
              ${global.AstroData.RASHIS.map((r) => `<option value="${r.idx}" ${r.idx === rashi.idx ? 'selected' : ''}>${r.sym} ${esc(r.nameTe)} (${esc(r.nameEn)})</option>`).join('')}
            </select>
          </div>
          <p style="font-size:0.9rem; margin:6px 0;">${esc(rashi.idx === p.chandrashtamam.idx ? '⚠️ ఈరోజు మీ రాశికి చంద్రాష్టమం! కొత్త రిస్కులు, పెద్ద నిర్ణయాలు, వాగ్వాదాలు నివారించి దైవ ధ్యానం చేయండి.' : 'ఈరోజు చంద్రబలం సాధారణం/అనుకూలంగా ఉంది. ' + rashi.overall.slice(0, 145) + '...')}</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="badge gold">శుభ రంగు: ${esc(rashi.luckyColor)}</span>
            <span class="badge">సంఖ్య: ${esc(rashi.luckyNum)}</span>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title"><span>🎉 ${t('upcomingFestivals')}</span><a href="#/festivals" class="btn btn-sm btn-outline">${t('viewAll')}</a></h3>
          ${allFests.map((f) => `
            <a href="#/festival/${encodeURIComponent(f.id)}" class="timing-row" style="text-decoration:none; color:var(--text);">
              <span class="timing-name">🪔 ${esc(f.nameTe)}</span>
              <span class="badge gold">${esc(f.date)}</span>
            </a>
          `).join('')}
        </div>

        <div class="card">
          <h3 class="card-title"><span>💍 ${t('upcomingMuhurthams')}</span><a href="#/muhurtham" class="btn btn-sm btn-outline">${t('viewAll')}</a></h3>
          <p style="font-size:0.8rem; color:var(--text-muted); margin-top:-4px;">2027 ధృవీకృత సాధారణ వివాహ తేదీలు (తుది లగ్నానికి పురోహితుల నిర్ధారణ అవసరం):</p>
          <div style="display:flex; flex-wrap:wrap; gap:7px; margin-bottom:12px;">
            ${nextMarriages.map((d) => `<a href="#/calendar/${d}" class="badge gold" style="padding:6px 10px; font-size:0.82rem;">📅 ${d}</a>`).join('')}
          </div>
          <div class="timing-row good">
            <span class="timing-name">🎯 ${t('dailyQuiz')} (5 ప్రశ్నలు)</span>
            <a href="#/quiz" class="btn btn-sm">ప్రారంభించండి</a>
          </div>
          <div class="timing-row">
            <span class="timing-name">📿 ${t('quickStotras')} (15 స్తోత్రాలు)</span>
            <a href="#/stotras" class="btn btn-sm btn-outline">చదవండి</a>
          </div>
        </div>
      </div>

      <div class="disclaimer-box">
        <strong>ℹ️ ${esc(t('calcMethod'))}</strong><br/>
        ${esc(t('disclaimerShort'))} <a href="#/sources">వివరాలకు ఇక్కడ క్లిక్ చేయండి →</a>
      </div>
    `;
  }

  // ---------- 2. COMPLETE 2027 CALENDAR ----------
  let calState = { year: 2027, month: 1, mode: 'month', selectedIso: '2027-01-15', search: '' };

  function renderCalendar(paramDate) {
    if (paramDate && /^\d{4}-\d{2}-\d{2}$/.test(paramDate)) {
      const [yy, mm] = paramDate.split('-').map(Number);
      calState.year = yy;
      calState.month = mm;
      calState.selectedIso = paramDate;
      calState.mode = 'daily';
    }
    const loc = getLoc();
    const extraFests = global.Store.get().cms.customFestivals || [];
    const years = Array.from(new Set([2026, 2027, 2028, ...(global.Store.get().cms.customYears || [])])).sort();
    const monthNames = global.AstroData.MONTH_NAMES_TE;

    const tabs = `
      <div class="tabs-bar">
        <button class="tab-btn ${calState.mode === 'month' ? 'active' : ''}" data-cal-mode="month">📅 నెలవారీ (Monthly)</button>
        <button class="tab-btn ${calState.mode === 'daily' ? 'active' : ''}" data-cal-mode="daily">📋 రోజువారీ వివరాలు</button>
        <button class="tab-btn ${calState.mode === 'festivals' ? 'active' : ''}" data-cal-mode="festivals">🪔 పండుగల జాబితా</button>
        <button class="tab-btn ${calState.mode === 'important' ? 'active' : ''}" data-cal-mode="important">⭐ ముఖ్య దినాలు (పౌర్ణమి/ఏకాదశి)</button>
        <button class="tab-btn ${calState.mode === 'search' ? 'active' : ''}" data-cal-mode="search">🔍 శోధన</button>
      </div>
    `;

    let bodyHtml = '';

    if (calState.mode === 'month') {
      const daysInMonth = new Date(calState.year, calState.month, 0).getDate();
      const firstDow = new Date(calState.year, calState.month - 1, 1).getDay();
      const todayIso = global.App.getRealTodayIso();
      let cells = '';
      for (let i = 0; i < firstDow; i++) cells += `<div class="cal-cell empty"></div>`;
      const monthHighlights = [];

      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${calState.year}-${String(calState.month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const p = global.PanchangEngine.calculateDayPanchangam(calState.year, calState.month, d, loc);
        const fests = global.CalendarData.getFestivalsByDate(iso, extraFests);
        const hol = global.CalendarData.getHolidayByDate(iso);
        const ecl = global.CalendarData.getEclipseByDate(iso);

        if (fests.length || hol || ecl || p.flags.isPournami || p.flags.isAmavasya || p.flags.isEkadashi) {
          monthHighlights.push({ iso, d, p, fests, hol, ecl });
        }

        const cls = ['cal-cell'];
        if (iso === todayIso) cls.push('today');
        if (iso === calState.selectedIso) cls.push('selected');
        if (fests.length) cls.push('has-festival');
        if (hol || p.date.weekday === 0) cls.push('is-holiday');

        const dots = [
          p.flags.isPournami ? '<span class="dot pournami" title="పౌర్ణమి"></span>' : '',
          p.flags.isAmavasya ? '<span class="dot amavasya" title="అమావాస్య"></span>' : '',
          p.flags.isEkadashi ? '<span class="dot ekadashi" title="ఏకాదశి"></span>' : '',
          fests.length ? '<span class="dot fest" title="పండుగ"></span>' : '',
          hol ? '<span class="dot hol" title="ప్రభుత్వ సెలవు"></span>' : '',
          ecl ? '<span class="dot eclipse" title="గ్రహణం"></span>' : ''
        ].join('');

        cells += `
          <div class="${cls.join(' ')}" data-select-date="${iso}">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <span class="cal-num">${d}</span>
              <div class="cal-dots">${dots}</div>
            </div>
            <div class="cal-tithi">${esc(p.tithi.te)}</div>
            ${fests.length ? `<div class="cal-fest-label">${esc(fests[0].nameTe)}</div>` : (hol ? `<div class="cal-fest-label" style="color:var(--red);">${esc(hol.nameTe)}</div>` : '')}
          </div>
        `;
      }

      const selParts = calState.selectedIso.split('-').map(Number);
      const selP = global.PanchangEngine.calculateDayPanchangam(selParts[0], selParts[1], selParts[2], loc);

      bodyHtml = `
        <div class="card">
          <div class="cal-toolbar">
            <button class="btn btn-sm btn-outline" id="cal-prev">◀ గత నెల</button>
            <div style="display:flex; gap:6px; align-items:center;">
              <select class="select" id="cal-month-sel" style="width:auto; padding:6px 10px;">
                ${monthNames.map((mn, i) => `<option value="${i + 1}" ${i + 1 === calState.month ? 'selected' : ''}>${mn}</option>`).join('')}
              </select>
              <select class="select" id="cal-year-sel" style="width:auto; padding:6px 10px;">
                ${years.map((y) => `<option value="${y}" ${y === calState.year ? 'selected' : ''}>${y}</option>`).join('')}
              </select>
            </div>
            <button class="btn btn-sm btn-outline" id="cal-next">తదుపరి నెల ▶</button>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:0.72rem; color:var(--text-muted); margin-bottom:9px;">
            <span><span class="dot pournami"></span> పౌర్ణమి</span>
            <span><span class="dot amavasya"></span> అమావాస్య</span>
            <span><span class="dot ekadashi"></span> ఏకాదశి</span>
            <span><span class="dot fest"></span> పండుగ</span>
            <span><span class="dot hol"></span> AP సెలవు</span>
            <span><span class="dot eclipse"></span> గ్రహణం</span>
          </div>
          <div class="cal-grid">
            ${global.PanchangEngine.WEEKDAY_SHORT_TE.map((w, i) => `<div class="cal-dow ${i === 0 ? 'sun' : ''}">${w}</div>`).join('')}
            ${cells}
          </div>
        </div>

        <div id="cal-selected-preview">
          ${renderPanchangCard(selP, true)}
          ${renderTimingsGrid(selP)}
        </div>

        <div class="card">
          <h3 class="card-title">📌 ${monthNames[calState.month - 1]} ${calState.year} ముఖ్య విశేషాలు</h3>
          ${monthHighlights.length ? monthHighlights.map((h) => `
            <div class="timing-row" style="cursor:pointer;" data-open-daily="${h.iso}">
              <span class="timing-name"><strong>${h.d}</strong> — ${[
                ...h.fests.map((f) => '🪔 ' + f.nameTe),
                h.hol ? '🏛️ ' + h.hol.nameTe : '',
                h.ecl ? '🌘 ' + h.ecl.typeTe : '',
                h.p.flags.isPournami ? '🌕 పౌర్ణమి' : '',
                h.p.flags.isAmavasya ? '🌑 అమావాస్య' : '',
                h.p.flags.isEkadashi ? '🙏 ఏకాదశి' : ''
              ].filter(Boolean).join(' • ')}</span>
              <span class="badge">${esc(h.p.tithi.te)}</span>
            </div>
          `).join('') : '<p style="color:var(--text-muted);">ఈ నెలలో నమోదు చేసిన ప్రత్యేక దినాలు లేవు.</p>'}
        </div>
      `;
    } else if (calState.mode === 'daily') {
      const [sy, sm, sd] = calState.selectedIso.split('-').map(Number);
      const p = global.PanchangEngine.calculateDayPanchangam(sy, sm, sd, loc);
      bodyHtml = `
        <div class="card" style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between;">
          <input type="date" id="daily-date-picker" class="input" style="max-width:220px;" value="${calState.selectedIso}" />
          <div style="display:flex; gap:6px;">
            <button class="btn btn-sm btn-outline" id="daily-prev">◀ నిన్న</button>
            <button class="btn btn-sm btn-outline" id="daily-next">రేపు ▶</button>
          </div>
        </div>
        ${renderPanchangCard(p, true)}
        ${renderTimingsGrid(p)}
        <div class="card">
          <h3 class="card-title">📊 పూర్తి దిన పంచాంగ వివరాలు</h3>
          <div class="table-wrap"><table class="p-table">
            <tr><th>అంశం</th><th>వివరాలు</th></tr>
            <tr><td>తెలుగు సంవత్సరం</td><td>శ్రీ ${esc(p.samvatsaraTe)} నామ సంవత్సరం (శాలివాహన శకం ${p.shakaYear})</td></tr>
            <tr><td>మాసం / పక్షం</td><td>${esc(p.masaTe)} / ${esc(p.pakshaTe)}</td></tr>
            <tr><td>తిథి</td><td>${esc(p.tithi.te)} (${esc(p.tithi.en)}) — ${esc(p.tithi.endTime)} వరకు, అనంతరం ${esc(p.tithi.nextTe)}</td></tr>
            <tr><td>నక్షత్రం</td><td>${esc(p.nakshatra.te)} ${p.nakshatra.pada}వ పాదం — ${esc(p.nakshatra.endTime)} వరకు, అనంతరం ${esc(p.nakshatra.nextTe)}</td></tr>
            <tr><td>యోగం</td><td>${esc(p.yoga.te)} (${esc(p.yoga.endTime)} వరకు)</td></tr>
            <tr><td>కరణం</td><td>${esc(p.karana.te)} (${esc(p.karana.endTime)} వరకు) → ${esc(p.karana.nextTe)}</td></tr>
            <tr><td>పగటి నిడివి</td><td>${esc(p.dayLengthHours)} గంటలు</td></tr>
            <tr><td>లాహిరి అయనాంశం</td><td>${p.ayanamsha.toFixed(4)}°</td></tr>
          </table></div>
        </div>
      `;
    } else if (calState.mode === 'festivals') {
      const all = global.CalendarData.FESTIVALS_2027.concat(extraFests).sort((a, b) => a.date.localeCompare(b.date));
      bodyHtml = `
        <div class="card">
          <h3 class="card-title">🪔 2027 పండుగలు & AP ప్రభుత్వ సెలవులు</h3>
          ${all.map((f) => `
            <a href="#/festival/${encodeURIComponent(f.id)}" class="timing-row" style="text-decoration:none; color:var(--text);">
              <span class="timing-name">🪔 ${esc(f.nameTe)} <small style="color:var(--text-soft);">(${esc(f.nameEn)})</small></span>
              <span class="badge gold">${esc(f.date)}</span>
            </a>
          `).join('')}
        </div>
        <div class="card">
          <h3 class="card-title">🏛️ 2027 ఆంధ్రప్రదేశ్ ప్రభుత్వ సాధారణ సెలవులు (G.O.Rt.No.2231)</h3>
          <div class="table-wrap"><table class="p-table">
            <tr><th>తేదీ</th><th>సెలవు / పండుగ</th></tr>
            ${global.CalendarData.AP_HOLIDAYS_2027.map((h) => `<tr><td><strong>${esc(h.date)}</strong></td><td>${esc(h.nameTe)} <small style="color:var(--text-soft);">(${esc(h.nameEn)})</small></td></tr>`).join('')}
          </table></div>
          <p style="font-size:0.78rem; color:var(--text-muted); margin-top:8px;">* ముస్లిం పండుగల తేదీలు చంద్రదర్శనం ఆధారంగా మారవచ్చు. పాఠశాల/ఐచ్ఛిక సెలవులు రాష్ట్ర ప్రభుత్వ మరియు జిల్లా ఆదేశాల మేరకు ఉంటాయి.</p>
        </div>
      `;
    } else if (calState.mode === 'important') {
      const rows = [];
      for (let m = 1; m <= 12; m++) {
        const dim = new Date(calState.year, m, 0).getDate();
        for (let d = 1; d <= dim; d++) {
          const p = global.PanchangEngine.calculateDayPanchangam(calState.year, m, d, loc);
          const tags = [];
          if (p.flags.isPournami) tags.push('🌕 పౌర్ణమి');
          if (p.flags.isAmavasya) tags.push('🌑 అమావాస్య');
          if (p.flags.isEkadashi) tags.push('🙏 ఏకాదశి');
          if (p.flags.isPradosham) tags.push('🔱 ప్రదోషం');
          if (p.flags.isMasikShivaratri) tags.push('🕉️ మాస శివరాత్రి');
          if (p.flags.isSankashti) tags.push('🐘 సంకష్టహర చతుర్థి');
          if (p.flags.isSankramanam) tags.push('☀️ సంక్రమణం');
          if (tags.length) rows.push({ iso: p.date.iso, tags, masa: p.masaTe, tithi: p.tithi.te });
        }
      }
      bodyHtml = `
        <div class="card">
          <h3 class="card-title">⭐ ${calState.year} ముఖ్య పర్వదినాలు (గణితపరంగా లెక్కించినవి)</h3>
          <div class="table-wrap"><table class="p-table">
            <tr><th>తేదీ</th><th>విశేషం</th><th>మాసం / తిథి</th></tr>
            ${rows.map((r) => `<tr style="cursor:pointer;" data-open-daily="${r.iso}"><td><strong>${r.iso}</strong></td><td>${r.tags.join(' • ')}</td><td>${esc(r.masa)} ${esc(r.tithi)}</td></tr>`).join('')}
          </table></div>
        </div>
      `;
    } else {
      const q = (calState.search || '').toLowerCase();
      const allF = global.CalendarData.FESTIVALS_2027.concat(extraFests);
      const matches = q ? allF.filter((f) => (f.nameTe + f.nameEn + f.date + f.importance).toLowerCase().includes(q)) : allF.slice(0, 10);
      bodyHtml = `
        <div class="card">
          <h3 class="card-title">🔍 తేదీ లేదా పండుగ ద్వారా శోధన</h3>
          <div class="form-row">
            <label class="field-label">తేదీని ఎంచుకోండి (ఏ సంవత్సరమైనా):</label>
            <input type="date" id="cal-jump-date" class="input" value="${calState.selectedIso}" />
          </div>
          <div class="form-row">
            <label class="field-label">పండుగ పేరుతో వెతకండి:</label>
            <input type="search" id="cal-fest-search" class="input" placeholder="ఉదా: ఉగాది, దీపావళి, Ugadi..." value="${esc(calState.search)}" />
          </div>
          <div id="cal-search-results">
            ${matches.map((f) => `
              <a href="#/festival/${encodeURIComponent(f.id)}" class="timing-row" style="text-decoration:none; color:var(--text);">
                <span class="timing-name">🪔 ${esc(f.nameTe)}</span>
                <span class="badge gold">${esc(f.date)}</span>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <h2 class="section-heading">📅 పూర్తి తెలుగు క్యాలెండర్ ${calState.year}</h2>
      <p class="section-sub">దృక్ పద్ధతి • అమాంత మాసం • ${esc(loc.nameTe)} (ఏ తేదీపై క్లిక్ చేసినా పూర్తి పంచాంగం చూడవచ్చు)</p>
      ${tabs}
      ${bodyHtml}
    `;
  }

  // ---------- 3. FESTIVALS LIST & DETAIL ----------
  function renderFestivalsList() {
    const all = global.CalendarData.FESTIVALS_2027.concat(global.Store.get().cms.customFestivals || [])
      .sort((a, b) => a.date.localeCompare(b.date));
    return `
      <h2 class="section-heading">🪔 2027 పండుగలు & విశేష దినాలు</h2>
      <p class="section-sub">ప్రతి పండుగ యొక్క ప్రాముఖ్యత, పౌరాణిక నేపథ్యం, పూజా విధానం, సామగ్రి, ఉపవాస నియమాలు మరియు మంత్రాల కోసం క్లిక్ చేయండి.</p>
      <div class="grid-2">
        ${all.map((f) => `
          <a href="#/festival/${encodeURIComponent(f.id)}" class="card" style="text-decoration:none; color:var(--text); margin-bottom:0;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div>
                <div style="font-family:var(--font-display); font-weight:700; font-size:1.08rem; color:var(--maroon);">🪔 ${esc(f.nameTe)}</div>
                <div style="font-size:0.78rem; color:var(--text-soft);">${esc(f.nameEn)}</div>
              </div>
              <span class="badge gold">${esc(f.date)}</span>
            </div>
            <p style="font-size:0.86rem; color:var(--text-muted); margin:8px 0 0;">${esc((f.importance || '').slice(0, 120))}...</p>
          </a>
        `).join('')}
      </div>
    `;
  }

  function renderFestivalDetail(id) {
    const all = global.CalendarData.FESTIVALS_2027.concat(global.Store.get().cms.customFestivals || []);
    const f = all.find((x) => x.id === id);
    if (!f) return `<div class="card">పండుగ వివరాలు కనుగొనబడలేదు. <a href="#/festivals">తిరిగి వెళ్లండి</a></div>`;
    global.Store.addRecent({ type: 'festival', id: f.id, title: f.nameTe, href: `#/festival/${f.id}` });
    const bm = global.Store.isBookmarked('festival', f.id);
    const [y, m, d] = f.date.split('-').map(Number);
    const p = global.PanchangEngine.calculateDayPanchangam(y, m, d, getLoc());
    return `
      <div style="margin-bottom:10px;"><a href="#/festivals" class="btn btn-sm btn-outline">◀ అన్ని పండుగలు</a></div>
      <div class="card card-gold">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
          <div>
            <span class="badge gold">${esc(f.date)} • ${esc(p.weekdayTe)}</span>
            <h2 class="section-heading" style="margin:6px 0 2px;">🪔 ${esc(f.nameTe)}</h2>
            <div style="color:var(--text-soft); font-size:0.86rem;">${esc(f.nameEn)} | ${esc(p.teluguDateStr)}</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-sm btn-outline" data-bookmark='{"type":"festival","id":"${esc(f.id)}","title":"${esc(f.nameTe)}","href":"#/festival/${esc(f.id)}"}'>${bm ? '★ సేవ్ అయింది' : '☆ సేవ్ చేయండి'}</button>
            <button class="btn btn-sm btn-whatsapp" data-share="🪔 ${esc(f.nameTe)} (${esc(f.date)})\n${esc(f.importance)}\nమంత్రం: ${esc(f.mantra)}">షేర్</button>
          </div>
        </div>
      </div>
      <div class="grid-2">
        <div class="card"><h3 class="card-title">✨ ప్రాముఖ్యత</h3><p>${esc(f.importance)}</p><h3 class="card-title" style="margin-top:12px;">📜 చరిత్ర</h3><p>${esc(f.history)}</p></div>
        <div class="card"><h3 class="card-title">🕉️ పౌరాణిక నేపథ్యం</h3><p>${esc(f.mythology)}</p><h3 class="card-title" style="margin-top:12px;">🙏 ఆధ్యాత్మిక అర్థం</h3><p>${esc(f.significance)}</p></div>
        <div class="card"><h3 class="card-title">🪔 పూజా విధానం</h3><p>${esc(f.puja)}</p><h3 class="card-title" style="margin-top:12px;">🧺 కావలసిన సామగ్రి</h3><p>${esc(f.materials)}</p></div>
        <div class="card"><h3 class="card-title">🍽️ ఉపవాస నియమాలు</h3><p>${esc(f.fasting)}</p><h3 class="card-title" style="margin-top:12px;">📿 ముఖ్య మంత్రం / స్తోత్రం</h3><div class="stotra-verse" style="margin:0;">${esc(f.mantra)}</div></div>
        <div class="card"><h3 class="card-title">✅ చేయవలసినవి</h3><p>${esc(f.dos)}</p></div>
        <div class="card"><h3 class="card-title">⚠️ చేయకూడనివి</h3><p>${esc(f.donts)}</p></div>
      </div>
      <div class="card"><h3 class="card-title">📅 ఆ రోజు పంచాంగం (${esc(f.date)})</h3>${renderTimingsGrid(p)}</div>
    `;
  }

  // ---------- 4. 2027 MUHURTHAM ----------
  let muhState = { cat: 'marriage', month: 0 };

  function renderMuhurtham() {
    const loc = getLoc();
    const cats = global.CalendarData.MUHURTHAM_CATEGORIES;
    const activeCat = cats.find((c) => c.id === muhState.cat) || cats[0];
    let contentHtml = '';

    if (muhState.cat === 'marriage') {
      const dates = global.CalendarData.MARRIAGE_DATES_2027.filter((d) => !muhState.month || Number(d.split('-')[1]) === muhState.month);
      contentHtml = `
        <div class="chips-wrap">
          <button class="chip-btn ${muhState.month === 0 ? 'active' : ''}" data-muh-month="0">అన్ని నెలలు (${global.CalendarData.MARRIAGE_DATES_2027.length})</button>
          ${[1,2,3,4,5,6,7,11,12].map((m) => `<button class="chip-btn ${muhState.month === m ? 'active' : ''}" data-muh-month="${m}">${global.AstroData.MONTH_NAMES_TE[m-1]}</button>`).join('')}
        </div>
        <div class="disclaimer-box">
          <strong>⚠️ ఆగస్టు, సెప్టెంబర్, అక్టోబర్ 2027 లో వివాహ ముహూర్తాలు లేవు</strong> (చాతుర్మాస్యం మరియు గ్రహ స్థితుల కారణంగా). సాధారణ తేదీలు మరియు వ్యక్తిగత జాతక ఆధారిత లగ్నం వేరువేరు — తుది లగ్న పత్రిక కోసం స్థానిక సిద్ధాంతిని సంప్రదించండి.
        </div>
        <div class="grid-2">
          ${dates.map((iso) => {
            const [y, m, d] = iso.split('-').map(Number);
            const p = global.PanchangEngine.calculateDayPanchangam(y, m, d, loc);
            return `
              <div class="card" style="margin-bottom:0;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong style="font-size:1.02rem; color:var(--maroon);">💍 ${formatGregDate(y, m, d)} (${esc(p.weekdayTe)})</strong>
                  <a href="#/calendar/${iso}" class="badge gold">పూర్తి పంచాంగం</a>
                </div>
                <div style="font-size:0.84rem; margin-top:6px; color:var(--text-muted);">
                  <strong>తిథి:</strong> ${esc(p.tithi.te)} | <strong>నక్షత్రం:</strong> ${esc(p.nakshatra.te)}<br/>
                  <strong>యోగం:</strong> ${esc(p.yoga.te)} | <strong>ఉదయ లగ్నం:</strong> ${esc(p.lagnaAtSunrise.te)}<br/>
                  <strong>అనుకూల సమయం (సాధారణ):</strong> ${esc(p.abhijit)} / శుభ లగ్నం<br/>
                  <span style="color:var(--red);"><strong>వర్జ్యం:</strong> ${esc(p.varjyam)} | <strong>రాహుకాలం:</strong> ${esc(p.rahukalam)}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (muhState.cat === 'gruhapravesam') {
      contentHtml = `
        <div class="grid-2">
          ${global.CalendarData.GRUHAPRAVESAM_2027.map((g) => {
            const [y, m, d] = g.date.split('-').map(Number);
            const p = global.PanchangEngine.calculateDayPanchangam(y, m, d, loc);
            return `
              <div class="card" style="margin-bottom:0;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong style="color:var(--maroon);">🏠 ${formatGregDate(y, m, d)} (${esc(p.weekdayTe)})</strong>
                  <span class="badge green">${esc(g.time)}</span>
                </div>
                <div style="font-size:0.84rem; margin-top:6px; color:var(--text-muted);">
                  <strong>తిథి:</strong> ${esc(p.tithi.te)} | <strong>నక్షత్రం:</strong> ${esc(p.nakshatra.te)} | <strong>యోగం:</strong> ${esc(p.yoga.te)}<br/>
                  <span style="color:var(--red);">రాహుకాలం: ${esc(p.rahukalam)}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const targetMonth = muhState.month || 1;
      const results = global.CalendarData.getRuleBasedDatesForCategory(muhState.cat, 2027, loc)
        .filter((r) => !muhState.month || Number(r.date.split('-')[1]) === targetMonth)
        .slice(0, 24);
      contentHtml = `
        <div class="chips-wrap">
          <button class="chip-btn ${muhState.month === 0 ? 'active' : ''}" data-muh-month="0">మొదటి 24 శుభ రోజులు</button>
          ${global.AstroData.MONTH_NAMES_TE.map((mn, i) => `<button class="chip-btn ${muhState.month === i+1 ? 'active' : ''}" data-muh-month="${i+1}">${mn}</button>`).join('')}
        </div>
        <div class="disclaimer-box">
          ℹ️ ఈ తేదీలు శాస్త్రీయంగా <strong>శుభ నక్షత్రం + శుభ వారం + రిక్త తిథి రహితం</strong> ఆధారంగా దృక్ పంచాంగ ఇంజిన్ ద్వారా గణించబడిన సాధారణ మార్గదర్శక తేదీలు మాత్రమే. వ్యక్తిగత జన్మనక్షత్ర తారాబలం కోసం పురోహితుల సలహా తీసుకోండి.
        </div>
        <div class="grid-2">
          ${results.map(({ date, panchang: p }) => `
            <div class="card" style="margin-bottom:0;">
              <div style="display:flex; justify-content:space-between;">
                <strong style="color:var(--maroon);">${activeCat.icon} ${date} (${esc(p.weekdayTe)})</strong>
                <a href="#/calendar/${date}" class="badge gold">వివరాలు</a>
              </div>
              <div style="font-size:0.84rem; color:var(--text-muted); margin-top:5px;">
                తిథి: ${esc(p.tithi.te)} | నక్షత్రం: ${esc(p.nakshatra.te)} | యోగం: ${esc(p.yoga.te)}<br/>
                అభిజిత్: ${esc(p.abhijit)} | <span style="color:var(--red);">రాహు: ${esc(p.rahukalam)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <h2 class="section-heading">💍 2027 శుభ ముహూర్తాలు</h2>
      <p class="section-sub">వివాహం, గృహప్రవేశం, భూమిపూజ, వాహనం, వ్యాపారం, నామకరణం, అక్షరాభ్యాసం మొదలైన 13 వర్గాలు.</p>
      <div class="tabs-bar">
        ${cats.map((c) => `<button class="tab-btn ${muhState.cat === c.id ? 'active' : ''}" data-muh-cat="${c.id}">${c.icon} ${esc(c.nameTe)}</button>`).join('')}
      </div>
      <div class="card card-gold">
        <h3 class="card-title">${activeCat.icon} ${esc(activeCat.nameTe)}</h3>
        <p style="font-size:0.9rem; margin:0;">${esc(activeCat.desc)}</p>
        ${activeCat.note ? `<p style="font-size:0.82rem; color:var(--maroon); margin:6px 0 0;"><strong>గమనిక:</strong> ${esc(activeCat.note)}</p>` : ''}
      </div>
      ${contentHtml}
    `;
  }

  // ---------- 5. GRAHANALU (ECLIPSES 2027) ----------
  function renderGrahanalu() {
    return `
      <h2 class="section-heading">🌘 గ్రహణాలు 2027 (సూర్య & చంద్ర గ్రహణాలు)</h2>
      <p class="section-sub">NASA మరియు Timeanddate ఖగోళ గణాంకాల ఆధారంగా ధృవీకరించబడిన 2027 లోని మొత్తం 5 గ్రహణాలు.</p>
      <div class="disclaimer-box">
        <strong>🔭 ఖగోళ శాస్త్రం vs సంప్రదాయ ఆచారాలు:</strong> గ్రహణాలు భూమి, సూర్యుడు, చంద్రుడు ఒకే సరళరేఖలో రావడం వల్ల కలిగే సహజ ఖగోళ దృగ్విషయాలు. సూతకం, స్నానం, దానం వంటివి ధార్మిక సంప్రదాయ విశ్వాసాలు. <strong>కంటి భద్రత:</strong> సూర్యగ్రహణాన్ని ఎప్పుడూ నేరుగా చూడకూడదు — ISO 12312-2 సోలార్ గ్లాసెస్ మాత్రమే వాడండి.
      </div>
      <div class="card" style="text-align:center;">
        <h3 class="card-title">🌍 గ్రహణం ఎలా ఏర్పడుతుంది? (ఖగోళ చిత్రం)</h3>
        <svg viewBox="0 0 600 120" style="max-width:560px; width:100%;">
          <circle cx="80" cy="60" r="36" fill="#f5a623"/>
          <text x="80" y="112" text-anchor="middle" font-size="13" fill="currentColor">సూర్యుడు</text>
          <polygon points="116,40 310,52 310,68 116,80" fill="#f5a623" opacity="0.22"/>
          <circle cx="310" cy="60" r="10" fill="#777"/>
          <text x="310" y="92" text-anchor="middle" font-size="12" fill="currentColor">చంద్రుడు (అమావాస్య)</text>
          <polygon points="318,53 470,56 470,64 318,67" fill="#333" opacity="0.35"/>
          <circle cx="480" cy="60" r="24" fill="#1e6fb8"/>
          <text x="480" y="106" text-anchor="middle" font-size="13" fill="currentColor">భూమి (సూర్యగ్రహణం)</text>
        </svg>
      </div>
      ${global.CalendarData.ECLIPSES_2027.map((e) => `
        <div class="card ${e.visibilityIndia ? 'card-gold' : ''}">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <div>
              <h3 class="card-title" style="margin:0;">${e.type === 'solar' ? '☀️' : '🌕'} ${esc(e.typeTe)}</h3>
              <div style="font-size:0.82rem; color:var(--text-soft);">${esc(e.typeEn)} • ${esc(e.date)}</div>
            </div>
            <span class="badge ${e.visibilityIndia ? 'red' : 'green'}">${e.visibilityIndia ? 'భారతదేశం / AP లో దృశ్యమానం' : 'భారతదేశంలో కనిపించదు'}</span>
          </div>
          <p style="font-size:0.9rem; white-space:pre-line; margin:6px 0;"><strong>AP దృశ్యమానత:</strong> ${esc(e.visibilityAP)}<br/>${esc(e.visibilityDetail)}</p>
          <div class="timing-row warn"><span class="timing-name">సమయాలు (IST)</span><span class="timing-val" style="font-size:0.82rem;">${esc(e.timingsIST)}</span></div>
          <div class="timing-row"><span class="timing-name">సూతక కాలం</span><span class="timing-val" style="font-size:0.82rem;">${esc(e.sutak)}</span></div>
          <div class="grid-2" style="margin-top:8px;">
            <div style="font-size:0.86rem;"><strong>✅ పాటించవలసినవి:</strong> ${esc(e.dos)}</div>
            <div style="font-size:0.86rem;"><strong>⚠️ జాగ్రత్తలు:</strong> ${esc(e.donts)}</div>
          </div>
          <div class="stotra-verse" style="margin-top:10px; font-size:0.92rem;"><strong>మంత్రం:</strong> ${esc(e.mantra)}</div>
        </div>
      `).join('')}
    `;
  }

  function bindMainEvents(root) {
    const homeRashi = root.querySelector('#home-rashi-select');
    if (homeRashi) homeRashi.onchange = () => {
      global.Store.update((s) => { s.selectedRashi = Number(homeRashi.value); });
      global.App.render();
    };
    root.querySelectorAll('[data-cal-mode]').forEach((b) => {
      b.onclick = () => { calState.mode = b.dataset.calMode; global.App.render(); };
    });
    const prev = root.querySelector('#cal-prev');
    if (prev) prev.onclick = () => {
      calState.month -= 1; if (calState.month < 1) { calState.month = 12; calState.year -= 1; }
      global.App.render();
    };
    const next = root.querySelector('#cal-next');
    if (next) next.onclick = () => {
      calState.month += 1; if (calState.month > 12) { calState.month = 1; calState.year += 1; }
      global.App.render();
    };
    const mSel = root.querySelector('#cal-month-sel');
    if (mSel) mSel.onchange = () => { calState.month = Number(mSel.value); global.App.render(); };
    const ySel = root.querySelector('#cal-year-sel');
    if (ySel) ySel.onchange = () => { calState.year = Number(ySel.value); global.App.render(); };

    root.querySelectorAll('[data-select-date]').forEach((c) => {
      c.onclick = () => { calState.selectedIso = c.dataset.selectDate; global.App.render(); };
    });
    root.querySelectorAll('[data-open-daily]').forEach((el) => {
      el.onclick = () => {
        calState.selectedIso = el.dataset.openDaily;
        const [y, m] = calState.selectedIso.split('-').map(Number);
        calState.year = y; calState.month = m; calState.mode = 'daily';
        global.App.render();
      };
    });
    const dp = root.querySelector('#daily-date-picker');
    if (dp) dp.onchange = () => { calState.selectedIso = dp.value; global.App.render(); };
    const dPrev = root.querySelector('#daily-prev');
    if (dPrev) dPrev.onclick = () => {
      const dt = new Date(calState.selectedIso + 'T12:00:00'); dt.setDate(dt.getDate() - 1);
      calState.selectedIso = dt.toISOString().slice(0, 10); global.App.render();
    };
    const dNext = root.querySelector('#daily-next');
    if (dNext) dNext.onclick = () => {
      const dt = new Date(calState.selectedIso + 'T12:00:00'); dt.setDate(dt.getDate() + 1);
      calState.selectedIso = dt.toISOString().slice(0, 10); global.App.render();
    };
    const jDate = root.querySelector('#cal-jump-date');
    if (jDate) jDate.onchange = () => {
      calState.selectedIso = jDate.value; calState.mode = 'daily'; global.App.render();
    };
    const fSearch = root.querySelector('#cal-fest-search');
    if (fSearch) fSearch.oninput = () => {
      calState.search = fSearch.value;
      const box = root.querySelector('#cal-search-results');
      const q = calState.search.toLowerCase();
      const allF = global.CalendarData.FESTIVALS_2027.concat(global.Store.get().cms.customFestivals || []);
      const matches = q ? allF.filter((f) => (f.nameTe + f.nameEn + f.date + f.importance).toLowerCase().includes(q)) : allF.slice(0, 10);
      if (box) box.innerHTML = matches.map((f) => `<a href="#/festival/${encodeURIComponent(f.id)}" class="timing-row" style="text-decoration:none; color:var(--text);"><span class="timing-name">🪔 ${esc(f.nameTe)}</span><span class="badge gold">${esc(f.date)}</span></a>`).join('');
    };

    root.querySelectorAll('[data-muh-cat]').forEach((b) => {
      b.onclick = () => { muhState.cat = b.dataset.muhCat; muhState.month = 0; global.App.render(); };
    });
    root.querySelectorAll('[data-muh-month]').forEach((b) => {
      b.onclick = () => { muhState.month = Number(b.dataset.muhMonth); global.App.render(); };
    });
  }

  global.ViewsMain = {
    renderHome,
    renderCalendar,
    renderFestivalsList,
    renderFestivalDetail,
    renderMuhurtham,
    renderGrahanalu,
    bindMainEvents
  };
})(window);
