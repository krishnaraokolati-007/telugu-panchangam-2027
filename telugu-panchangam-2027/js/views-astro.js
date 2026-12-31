/* =========================================================
   తెలుగు పంచాంగం 2027 — Astrology & Learning Views
   Rashi Phalalu (12 Signs) | Kundali & Compatibility Tools |
   Do's & Don'ts | Panchangam Learning Centre
   ========================================================= */
(function (global) {
  'use strict';

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let rashiState = { tab: 'annual', selected: 0 };
  let astroToolResult = null;
  let compatResult = null;

  function renderRashiPhalalu() {
    rashiState.selected = global.Store.get().selectedRashi ?? 0;
    const r = global.AstroData.RASHIS[rashiState.selected];
    const override = (global.Store.get().cms.rashiOverrides || {})[r.idx];
    const today = global.App.getDefaultDisplayDate();
    const p = global.PanchangEngine.calculateDayPanchangam(today.year, today.month, today.day, global.App.getCurrentLocation());
    const isChandrashtama = p.chandrashtamam.idx === r.idx;

    let body = '';
    if (rashiState.tab === 'annual') {
      body = `
        <div class="card card-gold">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <h3 class="card-title" style="margin:0; font-size:1.3rem;">${r.sym} ${esc(r.nameTe)} (${esc(r.nameEn)}) — 2027 వార్షిక ఫలాలు</h3>
              <div style="font-size:0.84rem; color:var(--text-muted);">అధిపతి: ${esc(r.lord)} • తత్వం: ${esc(r.element)} • శుభ రంగు: ${esc(r.luckyColor)} • శుభ సంఖ్య: ${esc(r.luckyNum)}</div>
            </div>
            <button class="btn btn-sm btn-whatsapp" data-share="${r.sym} ${esc(r.nameTe)} 2027 రాశి ఫలాలు: ${esc(override || r.overall)}">షేర్</button>
          </div>
          <p style="margin-top:10px; font-weight:500;">${esc(override || r.overall)}</p>
        </div>

        <div class="grid-2">
          <div class="card"><h3 class="card-title">💼 ఉద్యోగం & వృత్తి</h3><p>${esc(r.career)}</p></div>
          <div class="card"><h3 class="card-title">🏪 వ్యాపారం</h3><p>${esc(r.business)}</p></div>
          <div class="card"><h3 class="card-title">💰 ఆర్థిక స్థితి</h3><p>${esc(r.finance)}</p></div>
          <div class="card"><h3 class="card-title">👨‍👩‍👧‍👦 కుటుంబ సంబంధాలు</h3><p>${esc(r.family)}</p></div>
          <div class="card"><h3 class="card-title">💍 వివాహం & దాంపత్యం</h3><p>${esc(r.marriage)}</p></div>
          <div class="card"><h3 class="card-title">🎓 విద్య</h3><p>${esc(r.education)}</p></div>
          <div class="card"><h3 class="card-title">🩺 ఆరోగ్యం & శ్రేయస్సు</h3><p>${esc(r.health)}</p></div>
          <div class="card"><h3 class="card-title">✈️ ప్రయాణాలు</h3><p>${esc(r.travel)}</p></div>
          <div class="card"><h3 class="card-title">🕉️ ఆధ్యాత్మిక పురోగతి</h3><p>${esc(r.spirituality)}</p></div>
          <div class="card"><h3 class="card-title">📅 అనుకూల / సవాలు మాసాలు</h3><p><strong style="color:var(--green);">అనుకూలం:</strong> ${esc(r.favourable)}<br/><strong style="color:var(--red);">జాగ్రత్త:</strong> ${esc(r.challenging)}</p></div>
        </div>

        <div class="card">
          <h3 class="card-title">🪐 2027 గ్రహ సంచార ప్రభావం (గురు, శని, రాహు-కేతు)</h3>
          <div class="timing-row good"><span class="timing-name">గురు గోచారం</span><span class="timing-val" style="font-size:0.82rem; max-width:66%;">${esc(r.guru)}</span></div>
          <div class="timing-row warn"><span class="timing-name">శని గోచారం</span><span class="timing-val" style="font-size:0.82rem; max-width:66%;">${esc(r.shani)}</span></div>
          <div class="timing-row"><span class="timing-name">రాహు–కేతు</span><span class="timing-val" style="font-size:0.82rem; max-width:66%;">${esc(r.rahuKetu)}</span></div>
        </div>

        <div class="card">
          <h3 class="card-title">🪔 పరిహారాలు & సూచించిన మంత్రాలు</h3>
          <p>${esc(r.pariharam)}</p>
          <div class="stotra-verse" style="margin:0;">${esc(r.mantra)}</div>
        </div>
      `;
    } else if (rashiState.tab === 'monthly') {
      body = `
        <div class="grid-2">
          ${Array.from({ length: 12 }, (_, m) => {
            const mf = global.AstroData.getMonthlyForecast(r.idx, m);
            const cls = mf.level === 2 ? 'green' : mf.level === 1 ? 'gold' : 'red';
            return `
              <div class="card" style="margin-bottom:0;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="color:var(--maroon);">${mf.month} 2027</strong>
                  <span class="badge ${cls}">${mf.label}</span>
                </div>
                <p style="font-size:0.86rem; color:var(--text-muted); margin:0;">${esc(mf.text)}</p>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (rashiState.tab === 'daily') {
      body = `
        <div class="card card-gold">
          <h3 class="card-title">${r.sym} ${esc(r.nameTe)} — నేటి & వార ఫలం</h3>
          ${isChandrashtama ? `<div class="timing-row bad"><strong>⚠️ నేడు చంద్రాష్టమం!</strong><span>కొత్త పనులు/పెద్ద ఆర్థిక నిర్ణయాలు వాయిదా వేయండి.</span></div>` : `<div class="timing-row good"><strong>✅ చంద్రబలం అనుకూలం</strong><span>ఉత్సాహంగా రోజువారీ పనులను పూర్తి చేయండి.</span></div>`}
          <p><strong>నేటి ఫలం (${p.date.iso}):</strong> చంద్రుడు నేడు ${esc(p.moonRashi.te)} రాశిలో, ${esc(p.nakshatra.te)} నక్షత్రంలో సంచరిస్తున్నాడు. ${esc(r.overall.slice(0, 130))}</p>
          <p><strong>ఈ వారం సూచన:</strong> వృత్తిపరమైన బాధ్యతలను క్రమశిక్షణతో పూర్తి చేయండి. ఆధ్యాత్మిక పారాయణం (${esc(r.mantra)}) మనశ్శాంతిని ఇస్తుంది.</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="badge gold">శుభ రంగు: ${esc(r.luckyColor)}</span>
            <span class="badge">శుభ సంఖ్య: ${esc(r.luckyNum)}</span>
            <span class="badge blue">నేటి నక్షత్రం: ${esc(p.nakshatra.te)}</span>
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="card">
          <h3 class="card-title">🪐 2027 ముఖ్య గ్రహ సంచార తేదీలు (లాహిరి సిధ్ధంతం)</h3>
          <div class="table-wrap"><table class="p-table">
            <tr><th>గ్రహం</th><th>తేదీ</th><th>మార్పు వివరాలు</th></tr>
            ${global.AstroData.TRANSITS_2027.map((tr) => `<tr><td><strong>${esc(tr.planet)}</strong></td><td>${esc(tr.date)}</td><td>${esc(tr.desc)}</td></tr>`).join('')}
          </table></div>
        </div>
      `;
    }

    return `
      <h2 class="section-heading">♈ 2027 రాశి ఫలాలు (శ్రీ ప్లవంగ నామ సంవత్సరం)</h2>
      <div class="disclaimer-box">
        ℹ️ జ్యోతిష్య ఫలితాలు సంప్రదాయ విశ్వాసాలు మరియు సాధారణ మార్గదర్శనం మాత్రమే — ఖచ్చితమైన భవిష్యత్తు హామీలు లేదా వైద్య/ఆర్థిక/న్యాయ సలహాలు కావు.
      </div>
      <div class="grid-4" style="margin-bottom:14px;">
        ${global.AstroData.RASHIS.map((rr) => `
          <div class="rashi-tile ${rr.idx === r.idx ? 'active' : ''}" data-pick-rashi="${rr.idx}">
            <div class="rashi-sym">${rr.sym}</div>
            <div class="rashi-name">${esc(rr.nameTe)}</div>
            <div class="rashi-en">${esc(rr.nameEn)}</div>
          </div>
        `).join('')}
      </div>
      <div class="tabs-bar">
        <button class="tab-btn ${rashiState.tab === 'annual' ? 'active' : ''}" data-rashi-tab="annual">📅 వార్షిక (2027)</button>
        <button class="tab-btn ${rashiState.tab === 'monthly' ? 'active' : ''}" data-rashi-tab="monthly">🗓️ నెలవారీ (జన–డిసె)</button>
        <button class="tab-btn ${rashiState.tab === 'daily' ? 'active' : ''}" data-rashi-tab="daily">☀️ నేటి / వార ఫలం</button>
        <button class="tab-btn ${rashiState.tab === 'transits' ? 'active' : ''}" data-rashi-tab="transits">🪐 2027 గ్రహ సంచారాలు</button>
      </div>
      ${body}
    `;
  }

  // ---------- PERSONALIZED ASTROLOGY TOOLS & MATCHING ----------
  function renderAstroTools() {
    const bp = global.Store.get().birthProfile;
    const naks = global.PanchangEngine.NAKSHATRA_NAMES_TE;

    return `
      <h2 class="section-heading">🔭 దైనందిన జ్యోతిష్యం & వ్యక్తిగత జాతక గణన</h2>
      <p class="section-sub">లాహిరి (చిత్రపక్ష) అయనాంశం ఉపయోగించి అసలైన ఖగోళ గ్రహ స్థితులను (జన్మ రాశి, జన్మ నక్షత్రం, లగ్నం) గణించండి.</p>

      <div class="grid-2">
        <div class="card card-gold">
          <h3 class="card-title">🧑‍💼 వ్యక్తిగత జన్మ పట్టిక (Birth Chart Calculator)</h3>
          <form id="kundali-form">
            <div class="form-row"><label class="field-label">పేరు (ఐచ్ఛికం)</label><input class="input" id="k-name" value="${esc(bp.name)}" placeholder="మీ పేరు" /></div>
            <div class="grid-2">
              <div class="form-row"><label class="field-label">పుట్టిన తేదీ</label><input class="input" type="date" id="k-dob" value="${esc(bp.dob || '1995-05-15')}" required /></div>
              <div class="form-row"><label class="field-label">పుట్టిన సమయం (IST)</label><input class="input" type="time" id="k-tob" value="${esc(bp.tob || '06:00')}" required /></div>
            </div>
            <div class="form-row">
              <label class="field-label">పుట్టిన ప్రాంతం</label>
              <select class="select" id="k-loc">
                ${global.CalendarData.LOCATIONS.map((l) => `<option value="${l.id}" ${l.nameEn.includes(bp.place) || l.id === 'vizianagaram' && !bp.place ? 'selected' : ''}>${esc(l.nameTe)} (${l.lat.toFixed(2)}°N, ${l.lon.toFixed(2)}°E)</option>`).join('')}
              </select>
            </div>
            <button type="submit" class="btn">📊 జాతక గ్రహ స్థితులు గణించండి</button>
          </form>
          ${astroToolResult ? `
            <div style="margin-top:14px;">
              <div class="timing-row good"><strong>జన్మ రాశి / నక్షత్రం</strong><span>${esc(astroToolResult.moon.rashiTe)} • ${esc(astroToolResult.moon.nakTe)} (${astroToolResult.moon.pada} పాదం)</span></div>
              <div class="timing-row"><strong>జన్మ లగ్నం</strong><span>${esc(astroToolResult.lagnaTe)}</span></div>
              <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:6px;">గణన పద్ధతి: నిరయన (Lahiri Ayanamsha = ${astroToolResult.ayanamsha.toFixed(4)}°). ఇవి ఖగోళపరంగా గణించిన స్థితులు; వివరణలు సంప్రదాయ నమ్మకాలపై ఆధారపడినవి.</div>
              <div class="table-wrap"><table class="p-table">
                <tr><th>గ్రహం</th><th>రాశి</th><th>డిగ్రీ</th><th>నక్షత్రం (పాదం)</th></tr>
                ${astroToolResult.positions.map((pos) => `<tr><td><strong>${esc(pos.te)}</strong></td><td>${esc(pos.rashiTe)}</td><td>${esc(pos.degText)}</td><td>${esc(pos.nakTe)} (${pos.pada})</td></tr>`).join('')}
              </table></div>
            </div>
          ` : ''}
        </div>

        <div class="card">
          <h3 class="card-title">💑 అష్టకూట పొంతన (36 గుణాల ప్రాథమిక సరిపోలిక)</h3>
          <p style="font-size:0.84rem; color:var(--text-muted);">వధూవరుల జన్మ నక్షత్రాల ఆధారంగా ప్రాథమిక 36 గుణాల పరిశీలన (సాంప్రదాయ గణన).</p>
          <form id="compat-form">
            <div class="form-row"><label class="field-label">వధువు జన్మ నక్షత్రం</label><select class="select" id="c-bride">${naks.map((n, i) => `<option value="${i}">${i+1}. ${n}</option>`).join('')}</select></div>
            <div class="form-row"><label class="field-label">వరుని జన్మ నక్షత్రం</label><select class="select" id="c-groom">${naks.map((n, i) => `<option value="${i}" ${i === 3 ? 'selected' : ''}>${i+1}. ${n}</option>`).join('')}</select></div>
            <button type="submit" class="btn">✨ పొంతన చూడండి</button>
          </form>
          ${compatResult ? `
            <div style="margin-top:14px;">
              <div class="timing-row ${compatResult.total >= 18 ? 'good' : 'bad'}">
                <strong>మొత్తం గుణాలు: ${compatResult.total} / 36</strong>
                <span class="badge ${compatResult.total >= 24 ? 'green' : compatResult.total >= 18 ? 'gold' : 'red'}">${compatResult.total >= 24 ? 'ఉత్తమం' : compatResult.total >= 18 ? 'మధ్యమం / ఆమోదయోగ్యం' : 'పురోహితుని సలహా అవసరం'}</span>
              </div>
              <div style="font-size:0.82rem; margin-bottom:8px;">వధువు రాశి: ${esc(compatResult.brideRashi)} | వరుని రాశి: ${esc(compatResult.groomRashi)}</div>
              <div class="table-wrap"><table class="p-table">
                <tr><th>కూటం</th><th>పాయింట్లు</th></tr>
                ${compatResult.kootas.map((k) => `<tr><td>${esc(k.name)}</td><td><strong>${k.score}</strong> / ${k.max}</td></tr>`).join('')}
              </table></div>
              <div class="disclaimer-box" style="font-size:0.74rem;">గమనిక: ఇది ప్రాథమిక నక్షత్ర పొంతన మాత్రమే. తుది వివాహ నిర్ణయం కోసం ఇద్దరి పూర్తి జాతక చక్రాలను (కుజ దోషం, దశా భుక్తులు) నిపుణులైన జ్యోతిష్కుల వద్ద పరిశీలించుకోండి.</div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // ---------- THINGS TO DO & NOT TO DO ----------
  function renderDosDonts() {
    return `
      <h2 class="section-heading">⚖️ శుభకార్యాలు – చేయవలసినవి – చేయకూడనివి</h2>
      <p class="section-sub">వారం, తిథి, పౌర్ణమి, అమావాస్య, ఏకాదశి, ప్రదోషం, గ్రహణం మరియు శుభకార్యాల సంప్రదాయ మార్గదర్శకాలు.</p>
      <div class="disclaimer-box">ఇవి వివిధ తెలుగు సంప్రదాయాలలో పాటించే సాధారణ ఆచారాలు; ఇవి అన్ని ప్రాంతాలకూ తప్పనిసరి నియమాలు కావు. ఆరోగ్యం మరియు వివేకానికి మొదటి ప్రాధాన్యత ఇవ్వండి.</div>
      ${global.AstroData.DOS_DONTS.map((grp) => `
        <div class="card">
          <h3 class="card-title">📌 ${esc(grp.title)}</h3>
          ${grp.items.map((it) => `
            <details class="acc">
              <summary>${esc(it.head)}</summary>
              <div class="acc-body">
                <p><strong style="color:var(--green);">✅ చేయవలసినవి:</strong> ${esc(it.dos)}</p>
                <p><strong style="color:var(--red);">⚠️ చేయకూడనివి:</strong> ${esc(it.donts)}</p>
                <p><strong style="color:var(--maroon);">🕉️ ఆధ్యాత్మిక ప్రాముఖ్యత:</strong> ${esc(it.spiritual)}</p>
              </div>
            </details>
          `).join('')}
        </div>
      `).join('')}
    `;
  }

  // ---------- PANCHANGAM LEARNING CENTRE ----------
  function renderLearning() {
    return `
      <h2 class="section-heading">🎓 మన పంచాంగం – నేర్చుకుందాం</h2>
      <p class="section-sub">పంచాంగంలోని ఐదు అంగాలు, 27 నక్షత్రాలు, 12 రాశులు, నవగ్రహాలు మరియు 60 తెలుగు సంవత్సరాల సులభ పరిచయం.</p>

      <div class="card" style="text-align:center;">
        <h3 class="card-title">🧭 పంచాంగం — ఐదు అంగాల నిర్మాణం</h3>
        <svg viewBox="0 0 560 150" style="max-width:540px; width:100%;">
          <rect x="200" y="10" width="160" height="40" rx="12" fill="#6e1717"/>
          <text x="280" y="36" text-anchor="middle" fill="#f0c965" font-weight="700" font-size="16">పంచాంగం</text>
          ${[
            ['తిథి', '12° దూరం', 10],
            ['వారం', '7 రోజులు', 120],
            ['నక్షత్రం', '27 నక్షత్రాలు', 230],
            ['యోగం', '27 యోగాలు', 340],
            ['కరణం', '6° (½ తిథి)', 450]
          ].map(([title, sub, x]) => `
            <line x1="280" y1="50" x2="${x+50}" y2="78" stroke="#c9962a" stroke-width="2"/>
            <rect x="${x}" y="78" width="100" height="58" rx="12" fill="#fde8d5" stroke="#c84b11" stroke-width="1.5"/>
            <text x="${x+50}" y="104" text-anchor="middle" fill="#6e1717" font-weight="700" font-size="14">${title}</text>
            <text x="${x+50}" y="124" text-anchor="middle" fill="#6c4f3d" font-size="11">${sub}</text>
          `).join('')}
        </svg>
      </div>

      <div class="card">
        <h3 class="card-title">📚 ముఖ్య ప్రశ్నలు & సులభ వివరణలు</h3>
        ${global.AstroData.LEARNING_TOPICS.map((tp, i) => `
          <details class="acc" ${i < 2 ? 'open' : ''}>
            <summary>${i + 1}. ${esc(tp.q)}</summary>
            <div class="acc-body">${esc(tp.a)}</div>
          </details>
        `).join('')}
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">⭐ 27 నక్షత్రాల విశేషాలు</h3>
          <div style="max-height:420px; overflow-y:auto;">
            ${global.AstroData.NAKSHATRA_DETAILS.map((n, i) => `<div style="padding:7px 9px; border-bottom:1px dashed var(--border); font-size:0.86rem;"><strong>${i+1}.</strong> ${esc(n)}</div>`).join('')}
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">🪐 నవగ్రహాల పరిచయం</h3>
          <div class="table-wrap"><table class="p-table">
            <tr><th>గ్రహం</th><th>కారకత్వం</th><th>వారం / రంగు</th></tr>
            ${global.AstroData.NAVAGRAHAS.map((g) => `<tr><td><strong>${esc(g.name)}</strong></td><td>${esc(g.role)}</td><td>${esc(g.day)}<br/><small>${esc(g.color)}</small></td></tr>`).join('')}
          </table></div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">📜 60 తెలుగు సంవత్సరాల పేర్లు (ప్రభవ నుండి అక్షయ వరకు)</h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(135px, 1fr)); gap:7px;">
          ${global.PanchangEngine.SAMVATSARA_60_TE.map((name, i) => `
            <div style="padding:7px 9px; border-radius:9px; font-size:0.83rem; border:1px solid var(--border); background:${i === 40 ? 'var(--gold-soft)' : i === 39 ? 'var(--saffron-soft)' : 'var(--bg-alt)'};">
              <strong>${i + 1}.</strong> ${esc(name)} ${i === 40 ? '⭐' : ''}
            </div>
          `).join('')}
        </div>
        <p style="font-size:0.78rem; color:var(--text-muted); margin-top:8px;">⭐ 41వ సంవత్సరం <strong>ప్లవంగ</strong> (ఏప్రిల్ 7, 2027 ఉగాది నుండి ప్రారంభం). 40వది పరాభవ (2026–2027 ఏప్రిల్ 6 వరకు).</p>
      </div>
    `;
  }

  function bindAstroEvents(root) {
    root.querySelectorAll('[data-pick-rashi]').forEach((el) => {
      el.onclick = () => {
        global.Store.update((s) => { s.selectedRashi = Number(el.dataset.pickRashi); });
        global.App.render();
      };
    });
    root.querySelectorAll('[data-rashi-tab]').forEach((b) => {
      b.onclick = () => { rashiState.tab = b.dataset.rashiTab; global.App.render(); };
    });
    const kForm = root.querySelector('#kundali-form');
    if (kForm) kForm.onsubmit = (e) => {
      e.preventDefault();
      const name = root.querySelector('#k-name').value.trim();
      const dob = root.querySelector('#k-dob').value;
      const tob = root.querySelector('#k-tob').value || '06:00';
      const locId = root.querySelector('#k-loc').value;
      const loc = global.CalendarData.LOCATIONS.find((l) => l.id === locId) || global.CalendarData.LOCATIONS[0];
      const [y, m, d] = dob.split('-').map(Number);
      const [hh, mm] = tob.split(':').map(Number);
      const res = global.PanchangEngine.computePlanetaryPositions(y, m, d, hh, mm, loc.tz);
      const lagnaLon = global.PanchangEngine.computeSiderealLagna(res.jd, loc.lat, loc.lon);
      astroToolResult = {
        ...res,
        moon: res.positions.find((p) => p.key === 'moon'),
        lagnaTe: global.PanchangEngine.RASHI_NAMES_TE[Math.floor(lagnaLon / 30)]
      };
      global.Store.update((s) => {
        s.birthProfile = { name, dob, tob, place: loc.nameEn, lat: loc.lat, lon: loc.lon };
      });
      global.App.render();
    };
    const cForm = root.querySelector('#compat-form');
    if (cForm) cForm.onsubmit = (e) => {
      e.preventDefault();
      const b = Number(root.querySelector('#c-bride').value);
      const g = Number(root.querySelector('#c-groom').value);
      compatResult = global.PanchangEngine.calculateCompatibility(b, g);
      global.App.render();
    };
  }

  global.ViewsAstro = {
    renderRashiPhalalu,
    renderAstroTools,
    renderDosDonts,
    renderLearning,
    bindAstroEvents
  };
})(window);
