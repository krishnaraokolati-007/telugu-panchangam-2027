/* =========================================================
   తెలుగు పంచాంగం 2027 — Spiritual, Devotional, Quiz & CMS
   ========================================================= */
(function (global) {
  'use strict';

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  let stotraFilter = '';
  let stotraScript = 'te'; // te | sa | both
  let templeRegion = 'ALL';
  let faqFilter = '';
  let quizState = { active: false, mode: 'daily', cat: 'ALL', level: 'ALL', questions: [], idx: 0, score: 0, answered: false, picked: -1, finished: false };
  let adminUnlocked = false;
  let adminTab = 'festivals';

  // ---------- 1. SPIRITUAL HUB ----------
  function renderSpiritual() {
    const extraArticles = global.Store.get().cms.customArticles || [];
    return `
      <h2 class="section-heading">🕉️ ఆధ్యాత్మిక అంశాలు & భక్తి గ్రంథాలయం</h2>
      <p class="section-sub">హిందూ ధర్మం, వేదాలు, భగవద్గీత, రామాయణం, స్తోత్రాలు, పూజలు, తీర్థయాత్రలు మరియు సాధన.</p>
      <div class="quick-grid">
        <a href="#/stotras" class="quick-tile"><span class="qt-ico">📿</span>స్తోత్రాలు</a>
        <a href="#/puja" class="quick-tile"><span class="qt-ico">🪔</span>పూజా విధానం</a>
        <a href="#/vratamulu" class="quick-tile"><span class="qt-ico">🙏</span>వ్రతములు</a>
        <a href="#/pilgrimage" class="quick-tile"><span class="qt-ico">🛕</span>పవిత్ర యాత్రలు</a>
        <a href="#/sadhana" class="quick-tile"><span class="qt-ico">🧘</span>సాధన/జపం</a>
        <a href="#/quiz" class="quick-tile"><span class="qt-ico">🎯</span>ప్రశ్నావళి</a>
      </div>
      <div class="grid-2">
        ${global.SpiritualData.SPIRITUAL_CATEGORIES.concat(extraArticles).map((c) => `
          <details class="acc">
            <summary>${c.icon || '✨'} ${esc(c.title)}</summary>
            <div class="acc-body">
              <p><strong>${esc(c.summary || '')}</strong></p>
              <p>${esc(c.detail || c.body || '')}</p>
            </div>
          </details>
        `).join('')}
      </div>
    `;
  }

  // ---------- 2. STOTRALU & MANTRALU ----------
  function renderStotras() {
    const all = global.SpiritualData.STOTRAS.concat(global.Store.get().cms.customStotras || []);
    const q = stotraFilter.toLowerCase();
    const list = q ? all.filter((s) => (s.titleTe + s.titleEn + s.deity + s.meaning).toLowerCase().includes(q)) : all;

    return `
      <h2 class="section-heading">📿 స్తోత్రాలు & మంత్రాలు</h2>
      <p class="section-sub">ప్రామాణిక సంస్కృత మూలం, తెలుగు లిపి మరియు సులభ తెలుగు భావంతో కూడిన శోధించదగిన స్తోత్ర గ్రంథాలయం.</p>
      <div class="card">
        <div class="grid-2" style="align-items:center;">
          <input type="search" id="stotra-search" class="input" placeholder="స్తోత్రం లేదా దేవత పేరుతో వెతకండి..." value="${esc(stotraFilter)}" />
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="chip-btn ${stotraScript === 'te' ? 'active' : ''}" data-sscript="te">తెలుగు లిపి</button>
            <button class="chip-btn ${stotraScript === 'sa' ? 'active' : ''}" data-sscript="sa">संस्कृत</button>
            <button class="chip-btn ${stotraScript === 'both' ? 'active' : ''}" data-sscript="both">రెండూ</button>
          </div>
        </div>
      </div>
      <div id="stotras-list">
        ${list.map((s) => {
          const bm = global.Store.isBookmarked('stotra', s.id);
          return `
            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                <div>
                  <h3 class="card-title" style="margin:0;">📿 ${esc(s.titleTe)}</h3>
                  <div style="font-size:0.78rem; color:var(--text-soft);">${esc(s.titleEn)} • దైవం: ${esc(s.deity)} • ఎప్పుడు చదవాలి: ${esc(s.when)}</div>
                </div>
                <div style="display:flex; gap:6px;">
                  <button class="btn btn-sm btn-outline" data-speak="${esc(s.telugu)}">🔊 వినండి</button>
                  <button class="btn btn-sm btn-outline" data-bookmark='{"type":"stotra","id":"${esc(s.id)}","title":"${esc(s.titleTe)}","href":"#/stotras"}'>${bm ? '★ సేవ్' : '☆ సేవ్'}</button>
                  <button class="btn btn-sm btn-whatsapp" data-share="📿 ${esc(s.titleTe)}\n${esc(s.telugu)}">షేర్</button>
                </div>
              </div>
              <p style="font-size:0.84rem; color:var(--text-muted); margin:0 0 8px;">${esc(s.importance)}</p>
              ${(stotraScript === 'sa' || stotraScript === 'both') ? `<div class="stotra-verse">${esc(s.sanskrit)}</div>` : ''}
              ${(stotraScript === 'te' || stotraScript === 'both') ? `<div class="stotra-verse">${esc(s.telugu)}</div>` : ''}
              <div class="stotra-meaning"><strong>భావం:</strong> ${esc(s.meaning)}</div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="disclaimer-box">ℹ️ ఆడియో ఎంపిక మీ బ్రౌజర్ యొక్క Text-to-Speech (TTS) సదుపాయాన్ని ఉపయోగిస్తుంది; పరికరం తెలుగు వాయిస్‌కు మద్దతు ఇస్తే తెలుగులో వినిపిస్తుంది.</div>
    `;
  }

  // ---------- 3. PUJA VIDHANAM ----------
  function renderPuja() {
    return `
      <h2 class="section-heading">🪔 పూజా విధానం (14 సమగ్ర పూజలు)</h2>
      <p class="section-sub">సామగ్రి, సిద్ధత, సంకల్పం, దశలవారీ విధానం, మంత్రాలు, నైవేద్యం మరియు హారతి.</p>
      ${global.SpiritualData.PUJAS.map((p, i) => `
        <details class="acc" ${i === 0 ? 'open' : ''}>
          <summary>🪔 ${esc(p.title)} <span class="badge gold">${esc(p.deity)}</span></summary>
          <div class="acc-body">
            <p><strong>🧺 కావలసిన సామగ్రి:</strong> ${esc(p.materials)}</p>
            <p><strong>🧹 సిద్ధత:</strong> ${esc(p.prep)}</p>
            <p><strong>🙏 సంకల్పం:</strong> ${esc(p.sankalpam)}</p>
            <p><strong>📋 పూజా దశలు:</strong></p>
            <ol style="margin:4px 0 8px; padding-left:20px;">${p.steps.map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
            <div class="stotra-verse" style="font-size:0.92rem; margin:6px 0;"><strong>మంత్రం:</strong> ${esc(p.mantra)}</div>
            <p><strong>🍌 నైవేద్యం:</strong> ${esc(p.naivedyam)} &nbsp;|&nbsp; <strong>🪔 హారతి:</strong> ${esc(p.aarti)}</p>
            <p><strong>✨ ముగింపు:</strong> ${esc(p.conclusion)}</p>
          </div>
        </details>
      `).join('')}
    `;
  }

  // ---------- 4. VRATAMULU ----------
  function renderVratamulu() {
    return `
      <h2 class="section-heading">🙏 వ్రతములు & ఉపవాస నియమాలు</h2>
      <div class="disclaimer-box">ఆరోగ్య గమనిక: ఉపవాసాలు ఆధ్యాత్మిక సంయమనం కోసమే; ఇవి వైద్య సలహాలు కావు. మధుమేహం, గర్భిణీలు, వృద్ధులు, అనారోగ్యంతో ఉన్నవారు వైద్యుల సూచన లేకుండా కఠిన ఉపవాసాలు చేయకూడదు.</div>
      <div class="grid-2">
        ${global.SpiritualData.VRATAMS.map((v) => `
          <div class="card" style="margin-bottom:0;">
            <h3 class="card-title">🪔 ${esc(v.name)}</h3>
            <p style="font-size:0.9rem; color:var(--text-muted); margin:0;">${esc(v.desc)}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ---------- 5. PILGRIMAGE DIRECTORY ----------
  function renderPilgrimage() {
    const all = global.SpiritualData.TEMPLES.concat(global.Store.get().cms.customTemples || []);
    const list = templeRegion === 'ALL' ? all : all.filter((t) => t.region === templeRegion);
    return `
      <h2 class="section-heading">🛕 పవిత్ర యాత్రలు & ప్రముఖ ఆలయాలు</h2>
      <p class="section-sub">ఆంధ్రప్రదేశ్ (11 క్షేత్రాలు) మరియు భారతదేశంలోని (11 క్షేత్రాలు) ప్రముఖ పుణ్యక్షేత్రాల దర్శన మార్గదర్శి.</p>
      <div class="chips-wrap">
        <button class="chip-btn ${templeRegion === 'ALL' ? 'active' : ''}" data-treg="ALL">అన్నీ (${all.length})</button>
        <button class="chip-btn ${templeRegion === 'AP' ? 'active' : ''}" data-treg="AP">ఆంధ్రప్రదేశ్ & సమీపం</button>
        <button class="chip-btn ${templeRegion === 'India' ? 'active' : ''}" data-treg="India">భారతదేశం</button>
      </div>
      <div class="grid-2">
        ${list.map((t) => `
          <div class="card" style="margin-bottom:0;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <h3 class="card-title" style="margin:0;">🛕 ${esc(t.name)}</h3>
              <span class="badge gold">${esc(t.region)}</span>
            </div>
            <div style="font-size:0.8rem; color:var(--text-soft); margin:4px 0;">📍 ${esc(t.loc)} • దైవం: ${esc(t.deity)}</div>
            <p style="font-size:0.88rem; margin:6px 0;">${esc(t.sig)}</p>
            <div style="font-size:0.82rem; color:var(--text-muted);">
              <strong>⏰ సమయాలు:</strong> ${esc(t.timings)}<br/>
              <strong>🚆 ప్రయాణం:</strong> ${esc(t.travel)}<br/>
              <strong>🎉 ఉత్సవాలు:</strong> ${esc(t.fests)}<br/>
              <strong>🗺️ సమీప క్షేత్రాలు:</strong> ${esc(t.nearby)}
            </div>
            <div style="margin-top:9px; display:flex; gap:6px;">
              <a href="${esc(t.map)}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">🗺️ మ్యాప్‌లో చూడండి</a>
              <button class="btn btn-sm btn-outline" data-bookmark='{"type":"temple","id":"${esc(t.id)}","title":"${esc(t.name)}","href":"#/pilgrimage"}'>☆ సేవ్</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ---------- 6. SADHANA & JAPA COUNTER ----------
  function renderSadhana() {
    const store = global.Store.get();
    const sad = store.sadhana;
    const todayIso = global.App.getRealTodayIso();
    if (sad.checklistDate !== todayIso) {
      global.Store.update((s) => {
        s.sadhana.checklistDate = todayIso;
        s.sadhana.dailyChecklist = { meditation: false, pranayama: false, japa: false, gita: false, stotra: false, gratitude: false };
      });
    }
    const items = [
      ['meditation', '🧘 ఉదయ ధ్యానం (10–15 ని.)'],
      ['pranayama', '🌬️ ప్రాణాయామం / అనులోమ-విలోమ'],
      ['japa', '📿 నామజపం (108 సార్లు)'],
      ['gita', '📖 భగవద్గీత శ్లోక పఠనం'],
      ['stotra', '🕉️ స్తోత్ర పారాయణం'],
      ['gratitude', '🙏 కృతజ్ఞత & ఆత్మపరిశీలన']
    ];
    const doneCount = items.filter(([k]) => sad.dailyChecklist[k]).length;
    const completedTotal = Object.keys(sad.completedDays || {}).filter((k) => sad.completedDays[k]).length;
    const targetDays = sad.program || 21;
    const pct = Math.min(100, Math.round((completedTotal / targetDays) * 100));

    return `
      <h2 class="section-heading">🧘 సాధన & 108 జపమాల కౌంటర్</h2>
      <p class="section-sub">నిత్య ఆధ్యాత్మిక క్రమశిక్షణ కోసం 21-రోజుల & 48-రోజుల (మండల) దీక్ష ట్రాకర్.</p>
      <div class="grid-2">
        <div class="card card-gold" style="text-align:center;">
          <h3 class="card-title">📿 డిజిటల్ జపమాల (108 పూసలు)</h3>
          <input class="input" id="japa-mantra-input" value="${esc(sad.japaMantra)}" style="text-align:center; font-weight:700;" />
          <div class="japa-circle" id="japa-tap-btn" role="button" tabindex="0">
            <div class="japa-num">${sad.japaCount}</div>
            <div class="japa-sub">/ 108 పూసలు • తాకండి</div>
          </div>
          <div style="font-size:0.9rem; margin-bottom:10px;">పూర్తైన మాలలు: <strong style="color:var(--maroon); font-size:1.1rem;">${sad.japaMalas}</strong></div>
          <div style="display:flex; justify-content:center; gap:8px;">
            <button class="btn btn-sm btn-outline" id="japa-reset-btn">లెక్క రీసెట్</button>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">✅ నేటి సాధన జాబితా (${doneCount}/6)</h3>
          ${items.map(([k, lbl]) => `
            <label class="timing-row ${sad.dailyChecklist[k] ? 'good' : ''}" style="cursor:pointer;">
              <span class="timing-name">${lbl}</span>
              <input type="checkbox" data-sad-chk="${k}" ${sad.dailyChecklist[k] ? 'checked' : ''} style="width:20px; height:20px; accent-color:var(--saffron);" />
            </label>
          `).join('')}
          <div style="margin-top:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong>దీక్షా ప్రగతి: ${completedTotal} / ${targetDays} రోజులు (${pct}%)</strong>
              <select class="select" id="sad-prog-sel" style="width:auto; padding:4px 8px; font-size:0.8rem;">
                <option value="21" ${targetDays === 21 ? 'selected' : ''}>21 రోజులు</option>
                <option value="48" ${targetDays === 48 ? 'selected' : ''}>48 రోజులు (మండలం)</option>
              </select>
            </div>
            <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
            <button class="btn btn-sm" id="sad-mark-today" style="margin-top:10px;">${sad.completedDays[todayIso] ? '✅ ఈరోజు పూర్తయింది' : 'ఈరోజు సాధన పూర్తిగా గుర్తించండి'}</button>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- 7. FAQ / DOUBTS ----------
  function renderFAQ() {
    const userQs = global.Store.get().userQuestions || [];
    const q = faqFilter.toLowerCase();
    const list = global.SpiritualData.FAQS.filter((f) => !q || (f.q + f.a).toLowerCase().includes(q));
    return `
      <h2 class="section-heading">❓ సందేహాలు – సమాధానాలు (FAQ)</h2>
      <div class="card">
        <input type="search" id="faq-search" class="input" placeholder="సందేహం వెతకండి (ఉదా: ఏకాదశి, రాహుకాలం, గ్రహణం)..." value="${esc(faqFilter)}" />
      </div>
      ${list.map((f, i) => `
        <details class="acc" ${i === 0 ? 'open' : ''}>
          <summary>${esc(f.q)}</summary>
          <div class="acc-body">${esc(f.a)}</div>
        </details>
      `).join('')}
      <div class="card card-gold" style="margin-top:14px;">
        <h3 class="card-title">✍️ మీ సందేహాన్ని పంపండి</h3>
        <form id="faq-ask-form">
          <div class="form-row"><label class="field-label">మీ పేరు (ఐచ్ఛికం)</label><input class="input" id="faq-name" placeholder="మీ పేరు" /></div>
          <div class="form-row"><label class="field-label">మీ ప్రశ్న</label><textarea class="textarea" id="faq-text" placeholder="మీ ఆధ్యాత్మిక లేదా పంచాంగ సందేహం..." required></textarea></div>
          <button type="submit" class="btn">సందేహాన్ని నమోదు చేయండి</button>
        </form>
        ${userQs.length ? `
          <div style="margin-top:14px;">
            <strong>మీరు పంపిన ప్రశ్నలు (అడ్మిన్ సమీక్షలో / సమాధానాలు):</strong>
            ${userQs.map((uq) => `
              <div class="timing-row" style="flex-direction:column; align-items:flex-start; margin-top:6px;">
                <div><strong>❓ ${esc(uq.question)}</strong> <span class="badge ${uq.answer ? 'green' : 'gold'}">${uq.answer ? 'సమాధానం వచ్చింది' : 'సమీక్షలో'}</span></div>
                ${uq.answer ? `<div style="font-size:0.86rem; color:var(--text-muted); margin-top:4px;">✅ ${esc(uq.answer)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  // ---------- 8. INTERACTIVE QUIZ ----------
  function renderQuiz() {
    const qStore = global.Store.get().quiz;
    const allQ = global.SpiritualData.QUIZ_QUESTIONS.concat(global.Store.get().cms.customQuiz || []);
    const cats = ['ALL', ...Array.from(new Set(allQ.map((x) => x.cat)))];

    if (quizState.active && !quizState.finished) {
      const cur = quizState.questions[quizState.idx];
      return `
        <h2 class="section-heading">🎯 ప్రశ్నావళి (${quizState.idx + 1} / ${quizState.questions.length})</h2>
        <div class="card card-gold">
          <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
            <span class="badge">${esc(cur.cat)}</span>
            <span class="badge gold">స్కోర్: ${quizState.score}</span>
          </div>
          <h3 style="margin:6px 0 14px; font-size:1.12rem;">${esc(cur.q)}</h3>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${cur.opts.map((opt, oi) => {
              let bg = 'var(--bg-elev)', border = 'var(--border)';
              if (quizState.answered) {
                if (oi === cur.ans) { bg = 'var(--green-soft)'; border = 'var(--green)'; }
                else if (oi === quizState.picked) { bg = 'var(--red-soft)'; border = 'var(--red)'; }
              }
              return `<button class="chip-btn" style="text-align:left; padding:11px 14px; border-radius:12px; background:${bg}; border-color:${border}; color:var(--text);" data-quiz-opt="${oi}" ${quizState.answered ? 'disabled' : ''}><strong>${['A','B','C','D'][oi]}.</strong> ${esc(opt)}</button>`;
            }).join('')}
          </div>
          ${quizState.answered ? `
            <div class="disclaimer-box" style="margin-top:12px;">
              <strong>${quizState.picked === cur.ans ? '🎉 సరైన సమాధానం!' : 'ℹ️ తప్పు సమాధానం.'}</strong> ${esc(cur.exp)}
            </div>
            <button class="btn" id="quiz-next-btn">${quizState.idx + 1 < quizState.questions.length ? 'తదుపరి ప్రశ్న ▶' : 'ఫలితం చూడండి 🏆'}</button>
          ` : ''}
        </div>
      `;
    }

    if (quizState.finished) {
      return `
        <h2 class="section-heading">🏆 క్విజ్ ఫలితం</h2>
        <div class="card card-gold" style="text-align:center;">
          <div style="font-size:3rem;">🪔</div>
          <h3>మీ స్కోర్: ${quizState.score} / ${quizState.questions.length}</h3>
          <p>${quizState.score === quizState.questions.length ? 'అద్భుతం! పరిపూర్ణ జ్ఞానం!' : quizState.score >= quizState.questions.length / 2 ? 'బాగుంది! మీ ఆధ్యాత్మిక పరిజ్ఞానం మరింత పెరగాలని ఆకాంక్షిస్తున్నాము.' : 'మళ్లీ ప్రయత్నించండి — మన పంచాంగం విభాగం చదివితే సులభంగా సమాధానాలు తెలుసుకోవచ్చు.'}</p>
          <button class="btn" id="quiz-restart-btn">మళ్లీ ఆడండి</button>
        </div>
      `;
    }

    return `
      <h2 class="section-heading">🎯 ఆధ్యాత్మిక ప్రశ్నావళి (తెలుగు క్విజ్)</h2>
      <div class="grid-3">
        <div class="card"><div class="ph-label" style="color:var(--text-soft);">మొత్తం సమాధానాలు</div><div style="font-size:1.6rem; font-weight:800;">${qStore.totalAnswered}</div></div>
        <div class="card"><div class="ph-label" style="color:var(--text-soft);">సరైన సమాధానాలు</div><div style="font-size:1.6rem; font-weight:800; color:var(--green);">${qStore.totalCorrect}</div></div>
        <div class="card"><div class="ph-label" style="color:var(--text-soft);">అత్యుత్తమ స్కోర్</div><div style="font-size:1.6rem; font-weight:800; color:var(--saffron);">${qStore.bestScore}</div></div>
      </div>
      ${qStore.badges.length ? `<div class="card"><h3 class="card-title">🏅 మీ బ్యాడ్జీలు</h3><div class="chips-wrap">${qStore.badges.map((b) => `<span class="badge gold">🏅 ${esc(b.label)}</span>`).join('')}</div></div>` : ''}
      <div class="card card-gold">
        <h3 class="card-title">✨ నేటి 5-ప్రశ్నల క్విజ్</h3>
        <button class="btn" id="quiz-daily-btn">🚀 నేటి క్విజ్ ప్రారంభించండి</button>
      </div>
      <div class="card">
        <h3 class="card-title">📚 వర్గం & స్థాయి ఎంచుకుని ఆడండి</h3>
        <div class="grid-2">
          <div class="form-row"><label class="field-label">వర్గం</label><select class="select" id="quiz-cat">${cats.map((c) => `<option value="${esc(c)}">${c === 'ALL' ? 'అన్ని వర్గాలు' : esc(c)}</option>`).join('')}</select></div>
          <div class="form-row"><label class="field-label">స్థాయి</label><select class="select" id="quiz-lvl"><option value="ALL">అన్ని స్థాయిలు</option><option value="beginner">ప్రాథమికం</option><option value="intermediate">మధ్యమం</option><option value="advanced">ఉన్నతం</option></select></div>
        </div>
        <button class="btn btn-outline" id="quiz-custom-btn">క్విజ్ ప్రారంభించండి</button>
      </div>
    `;
  }

  // ---------- 9. NOTIFICATIONS & REMINDERS ----------
  function renderReminders() {
    const store = global.Store.get();
    const prefs = store.notifPrefs;
    const prefLabels = {
      dailyPanchangam: 'నేటి పంచాంగం',
      festivals: 'రాబోయే పండుగలు',
      ekadashi: 'ఏకాదశి ఉపవాసం',
      pournami: 'పౌర్ణమి',
      amavasya: 'అమావాస్య',
      pradosham: 'ప్రదోషం',
      muhurthams: 'శుభ ముహూర్తాలు',
      dailyMessage: 'నేటి ఆధ్యాత్మిక సూక్తి'
    };
    return `
      <h2 class="section-heading">🔔 నోటిఫికేషన్లు & రిమైండర్లు</h2>
      <div class="card">
        <h3 class="card-title">⚙️ నోటిఫికేషన్ ప్రాధాన్యతలు</h3>
        ${Object.keys(prefLabels).map((k) => `
          <label class="timing-row" style="cursor:pointer;">
            <span class="timing-name">${prefLabels[k]}</span>
            <input type="checkbox" data-npref="${k}" ${prefs[k] ? 'checked' : ''} style="width:20px; height:20px; accent-color:var(--saffron);" />
          </label>
        `).join('')}
        <button class="btn btn-sm btn-outline" id="req-notif-perm" style="margin-top:8px;">🔔 బ్రౌజర్ నోటిఫికేషన్ అనుమతి</button>
      </div>
      <div class="card card-gold">
        <h3 class="card-title">➕ వ్యక్తిగత రిమైండర్ జోడించండి</h3>
        <form id="rem-add-form">
          <div class="form-row"><input class="input" id="rem-title" placeholder="ఉదా: సత్యనారాయణ వ్రతం" required /></div>
          <div class="grid-2">
            <div class="form-row"><input class="input" type="date" id="rem-date" value="2027-04-07" required /></div>
            <div class="form-row"><input class="input" type="time" id="rem-time" value="06:30" required /></div>
          </div>
          <button type="submit" class="btn btn-sm">రిమైండర్ సేవ్ చేయండి</button>
        </form>
        <div style="margin-top:12px;">
          ${(store.reminders || []).map((r) => `
            <div class="timing-row">
              <span><strong>${esc(r.title)}</strong> <small>(${esc(r.date)} ${esc(r.time)})</small></span>
              <button class="btn btn-sm btn-danger" data-del-rem="${r.id}">తొలగించు</button>
            </div>
          `).join('') || '<p style="font-size:0.86rem; color:var(--text-muted);">ఇంకా రిమైండర్లు లేవు.</p>'}
        </div>
      </div>
    `;
  }

  // ---------- 10. BOOKMARKS & RECENTLY VIEWED ----------
  function renderBookmarks() {
    const store = global.Store.get();
    return `
      <h2 class="section-heading">🔖 బుక్‌మార్క్‌లు & ఇటీవల చూసినవి</h2>
      <div class="card">
        <h3 class="card-title">★ సేవ్ చేసినవి (${store.bookmarks.length})</h3>
        ${store.bookmarks.map((b) => `<a href="${esc(b.href)}" class="timing-row" style="text-decoration:none; color:var(--text);"><span>${esc(b.title)}</span><span class="badge gold">${esc(b.type)}</span></a>`).join('') || '<p style="color:var(--text-muted);">ఇంకా ఏవీ సేవ్ చేయలేదు.</p>'}
      </div>
      <div class="card">
        <h3 class="card-title">🕒 ఇటీవల చూసినవి (${store.recentlyViewed.length})</h3>
        ${store.recentlyViewed.map((r) => `<a href="${esc(r.href)}" class="timing-row" style="text-decoration:none; color:var(--text);"><span>${esc(r.title)}</span><span class="badge">${esc(r.type)}</span></a>`).join('') || '<p style="color:var(--text-muted);">ఇటీవలి చరిత్ర లేదు.</p>'}
      </div>
    `;
  }

  // ---------- 11. SOURCES & METHODOLOGY ----------
  function renderSources() {
    return `
      <h2 class="section-heading">📋 సూత్రాలు, మూలాలు & నిరాకరణ (Disclaimer)</h2>
      <div class="card">
        <h3 class="card-title">🔬 ఖగోళ గణన పద్ధతి (Drik-style Engine)</h3>
        <ul style="padding-left:18px;">
          <li><strong>సూర్యోదయం / సూర్యాస్తమయం:</strong> NOAA Solar Equations (వాతావరణ వక్రీభవన సవరణతో, ఎంచుకున్న ప్రాంత అక్షాంశ-రేఖాంశాలు, IST +05:30).</li>
          <li><strong>తిథి, నక్షత్రం, యోగం, కరణం:</strong> Jean Meeus Astronomical Algorithms (ELP-2000 చంద్రుని ప్రధాన ఆవర్తన పదాలు) + ఖచ్చితమైన ముగింపు సమయాల కోసం బైనరీ సెర్చ్ రూట్ ఫైండింగ్.</li>
          <li><strong>అయనాంశం:</strong> లాహిరి (చిత్రపక్ష) నిరయన అయనాంశం.</li>
          <li><strong>మాస విధానం:</strong> ఆంధ్రప్రదేశ్ / తెలంగాణ సాంప్రదాయ <strong>అమాంత</strong> చాంద్ర మాసం (అధిక మాస గుర్తింపుతో).</li>
          <li><strong>గ్రహణాలు:</strong> NASA & Timeanddate.com 2027 ధృవీకృత గ్రహణ సమయాలు & AP దృశ్యమానత.</li>
          <li><strong>ప్రభుత్వ సెలవులు:</strong> ఆంధ్రప్రదేశ్ ప్రభుత్వ సాధారణ సెలవుల ఉత్తర్వు (G.O.Rt.No.2231 — 2027).</li>
          <li><strong>వివాహ & గృహప్రవేశ తేదీలు:</strong> ధృవీకృత సాధారణ తెలుగు క్యాలెండర్ తేదీలు (తుది లగ్న నిర్ధారణ వ్యక్తిగత జాతకం ఆధారంగా చేసుకోవాలి).</li>
        </ul>
      </div>
      <div class="disclaimer-box">
        <strong>ముఖ్య గమనిక:</strong> రాశి ఫలాలు, ముహూర్తాలు మరియు పండుగ ఆచారాలు సంప్రదాయ విశ్వాసాలు మాత్రమే. ఇవి వైద్య, ఆర్థిక, న్యాయ సలహాలకు ప్రత్యామ్నాయం కావు. భవిష్యత్ సంవత్సరాలు (2028, 2029...) ఈ యాప్‌లోనే ఆటోమేటిక్‌గా గణించబడతాయి.
      </div>
    `;
  }

  // ---------- 12. ADMIN PANEL (CMS) ----------
  function renderAdmin() {
    if (!adminUnlocked) {
      return `
        <h2 class="section-heading">🔐 అడ్మిన్ ప్యానెల్ (CMS)</h2>
        <div class="card card-gold" style="max-width:440px;">
          <p style="font-size:0.88rem; color:var(--text-muted);">అడ్మిన్ కంటెంట్ మేనేజ్‌మెంట్‌కు రక్షణ కల్పించబడింది. (డెమో డిఫాల్ట్ పాస్‌కోడ్: <code>admin123</code>)</p>
          <form id="admin-login-form">
            <div class="form-row"><label class="field-label">అడ్మిన్ పాస్‌కోడ్</label><input type="password" id="admin-pin" class="input" required /></div>
            <button type="submit" class="btn">లాగిన్ చేయండి</button>
          </form>
        </div>
      `;
    }
    const cms = global.Store.get().cms;
    const uqs = global.Store.get().userQuestions || [];
    let body = '';
    if (adminTab === 'festivals') {
      body = `
        <form id="cms-fest-form" class="card">
          <h3 class="card-title">➕ కొత్త పండుగ / విశేష దినం జోడించండి</h3>
          <div class="grid-2">
            <div class="form-row"><label class="field-label">తేదీ</label><input type="date" id="cf-date" class="input" required value="2027-11-14" /></div>
            <div class="form-row"><label class="field-label">తెలుగు పేరు</label><input id="cf-name" class="input" required /></div>
          </div>
          <div class="form-row"><label class="field-label">ప్రాముఖ్యత & పూజ</label><textarea id="cf-imp" class="textarea" required></textarea></div>
          <button class="btn btn-sm" type="submit">సేవ్ చేయండి</button>
        </form>
        <div class="card"><strong>జోడించిన పండుగలు (${cms.customFestivals.length})</strong>${cms.customFestivals.map((f, i) => `<div class="timing-row"><span>${esc(f.date)} — ${esc(f.nameTe)}</span><button class="btn btn-sm btn-danger" data-del-cf="${i}">తొలగించు</button></div>`).join('')}</div>
      `;
    } else if (adminTab === 'messages') {
      body = `
        <form id="cms-msg-form" class="card">
          <h3 class="card-title">➕ నేటి ఆధ్యాత్మిక సూక్తి / పంచాంగ గమనిక</h3>
          <div class="form-row"><label class="field-label">కొత్త ఆధ్యాత్మిక సూక్తి</label><input id="cm-text" class="input" placeholder="సూక్తిని రాయండి..." /></div>
          <div class="grid-2">
            <div class="form-row"><label class="field-label">తేదీ (ప్రత్యేక గమనిక కోసం)</label><input type="date" id="cn-date" class="input" /></div>
            <div class="form-row"><label class="field-label">గమనిక</label><input id="cn-note" class="input" placeholder="ఉదా: నేడు ప్రత్యేక ఉత్సవం" /></div>
          </div>
          <button class="btn btn-sm" type="submit">ప్రచురించండి</button>
        </form>
      `;
    } else if (adminTab === 'quiz') {
      body = `
        <form id="cms-quiz-form" class="card">
          <h3 class="card-title">➕ కొత్త క్విజ్ ప్రశ్న</h3>
          <div class="form-row"><label class="field-label">ప్రశ్న</label><input id="cq-q" class="input" required /></div>
          <div class="grid-2">
            <input id="cq-o0" class="input" placeholder="ఆప్షన్ A" required />
            <input id="cq-o1" class="input" placeholder="ఆప్షన్ B" required />
            <input id="cq-o2" class="input" placeholder="ఆప్షన్ C" required />
            <input id="cq-o3" class="input" placeholder="ఆప్షన్ D" required />
          </div>
          <div class="grid-2" style="margin-top:8px;">
            <select id="cq-ans" class="select"><option value="0">సరైనది: A</option><option value="1">సరైనది: B</option><option value="2">సరైనది: C</option><option value="3">సరైనది: D</option></select>
            <input id="cq-cat" class="input" value="పంచాంగం" placeholder="వర్గం" />
          </div>
          <div class="form-row" style="margin-top:8px;"><input id="cq-exp" class="input" placeholder="వివరణ" required /></div>
          <button class="btn btn-sm" type="submit">ప్రశ్న జోడించండి</button>
        </form>
      `;
    } else if (adminTab === 'questions') {
      body = `
        <div class="card">
          <h3 class="card-title">❓ యూజర్లు పంపిన సందేహాలు (${uqs.length})</h3>
          ${uqs.map((uq, i) => `
            <div class="card" style="background:var(--bg-alt);">
              <div><strong>${esc(uq.question)}</strong> <small>(${esc(uq.name || 'భక్తుడు')})</small></div>
              <input class="input" id="ans-inp-${i}" value="${esc(uq.answer || '')}" placeholder="సమాధానం రాయండి..." style="margin:6px 0;" />
              <button class="btn btn-sm" data-save-ans="${i}">సమాధానం ప్రచురించండి</button>
            </div>
          `).join('') || '<p>ఇంకా ప్రశ్నలు లేవు.</p>'}
        </div>
      `;
    } else {
      body = `
        <div class="card">
          <h3 class="card-title">🗓️ కొత్త క్యాలెండర్ సంవత్సరం & డేటా బ్యాకప్</h3>
          <div style="display:flex; gap:8px; margin-bottom:12px;">
            <input type="number" id="cms-year-inp" class="input" value="2029" style="max-width:140px;" />
            <button class="btn btn-sm" id="cms-add-year">సంవత్సరం జోడించండి</button>
          </div>
          <p style="font-size:0.84rem;">ప్రస్తుత సంవత్సరాలు: ${cms.customYears.join(', ')} (ఇంజిన్ ఏ సంవత్సరానికైనా పనిచేస్తుంది)</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm btn-outline" id="cms-export">📥 JSON బ్యాకప్ డౌన్‌లోడ్</button>
            <label class="btn btn-sm btn-outline">📤 JSON ఇంపోర్ట్<input type="file" id="cms-import" accept=".json" style="display:none;" /></label>
          </div>
        </div>
      `;
    }

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap;">
        <h2 class="section-heading">🛠️ అడ్మిన్ ప్యానెల్ (CMS)</h2>
        <button class="btn btn-sm btn-outline" id="admin-logout">లాగ్‌అవుట్</button>
      </div>
      <div class="tabs-bar">
        <button class="tab-btn ${adminTab === 'festivals' ? 'active' : ''}" data-atab="festivals">పండుగలు</button>
        <button class="tab-btn ${adminTab === 'messages' ? 'active' : ''}" data-atab="messages">సూక్తులు/గమనికలు</button>
        <button class="tab-btn ${adminTab === 'quiz' ? 'active' : ''}" data-atab="quiz">క్విజ్</button>
        <button class="tab-btn ${adminTab === 'questions' ? 'active' : ''}" data-atab="questions">సందేహాలు (${uqs.length})</button>
        <button class="tab-btn ${adminTab === 'system' ? 'active' : ''}" data-atab="system">సంవత్సరాలు/బ్యాకప్</button>
      </div>
      ${body}
    `;
  }

  function startQuiz(mode, cat, lvl) {
    const allQ = global.SpiritualData.QUIZ_QUESTIONS.concat(global.Store.get().cms.customQuiz || []);
    let pool = allQ.filter((q) => (cat === 'ALL' || q.cat === cat) && (lvl === 'ALL' || q.level === lvl));
    if (!pool.length) pool = allQ;
    pool = pool.slice().sort(() => Math.random() - 0.5).slice(0, mode === 'daily' ? 5 : 8);
    quizState = { active: true, mode, cat, level: lvl, questions: pool, idx: 0, score: 0, answered: false, picked: -1, finished: false };
    global.App.render();
  }

  function bindSpiritualEvents(root) {
    const ss = root.querySelector('#stotra-search');
    if (ss) ss.oninput = () => { stotraFilter = ss.value; global.App.render(); setTimeout(() => { const n = document.querySelector('#stotra-search'); if (n) { n.focus(); n.setSelectionRange(stotraFilter.length, stotraFilter.length); } }, 0); };
    root.querySelectorAll('[data-sscript]').forEach((b) => { b.onclick = () => { stotraScript = b.dataset.sscript; global.App.render(); }; });
    root.querySelectorAll('[data-speak]').forEach((b) => {
      b.onclick = () => {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(b.dataset.speak);
          u.lang = 'te-IN'; u.rate = 0.85;
          window.speechSynthesis.speak(u);
          global.App.toast('ఆడియో పారాయణం ప్రారంభమైంది...');
        } else global.App.toast('మీ బ్రౌజర్ ఆడియోకు మద్దతు ఇవ్వడం లేదు');
      };
    });
    root.querySelectorAll('[data-treg]').forEach((b) => { b.onclick = () => { templeRegion = b.dataset.treg; global.App.render(); }; });

    // Sadhana / Japa
    const jTap = root.querySelector('#japa-tap-btn');
    if (jTap) jTap.onclick = () => {
      global.Store.update((s) => {
        s.sadhana.japaCount += 1;
        if (s.sadhana.japaCount >= 108) { s.sadhana.japaCount = 0; s.sadhana.japaMalas += 1; global.App.toast('🎉 1 జపమాల (108) పూర్తయింది!'); }
      });
      if (navigator.vibrate) navigator.vibrate(15);
      global.App.render();
    };
    const jReset = root.querySelector('#japa-reset-btn');
    if (jReset) jReset.onclick = () => { global.Store.update((s) => { s.sadhana.japaCount = 0; }); global.App.render(); };
    const jMan = root.querySelector('#japa-mantra-input');
    if (jMan) jMan.onchange = () => { global.Store.update((s) => { s.sadhana.japaMantra = jMan.value; }); };
    root.querySelectorAll('[data-sad-chk]').forEach((c) => {
      c.onchange = () => { global.Store.update((s) => { s.sadhana.dailyChecklist[c.dataset.sadChk] = c.checked; }); global.App.render(); };
    });
    const spSel = root.querySelector('#sad-prog-sel');
    if (spSel) spSel.onchange = () => { global.Store.update((s) => { s.sadhana.program = Number(spSel.value); }); global.App.render(); };
    const smBtn = root.querySelector('#sad-mark-today');
    if (smBtn) smBtn.onclick = () => {
      const todayIso = global.App.getRealTodayIso();
      global.Store.update((s) => { s.sadhana.completedDays[todayIso] = !s.sadhana.completedDays[todayIso]; });
      global.App.render();
    };

    // FAQ
    const fs = root.querySelector('#faq-search');
    if (fs) fs.oninput = () => { faqFilter = fs.value; global.App.render(); setTimeout(() => { const n = document.querySelector('#faq-search'); if (n) { n.focus(); n.setSelectionRange(faqFilter.length, faqFilter.length); } }, 0); };
    const faqForm = root.querySelector('#faq-ask-form');
    if (faqForm) faqForm.onsubmit = (e) => {
      e.preventDefault();
      global.Store.update((s) => {
        s.userQuestions.unshift({ id: Date.now(), name: root.querySelector('#faq-name').value.trim(), question: root.querySelector('#faq-text').value.trim(), date: global.App.getRealTodayIso(), answer: '' });
      });
      global.App.toast('✅ మీ సందేహం నమోదు చేయబడింది!');
      global.App.render();
    };

    // Quiz
    const qDaily = root.querySelector('#quiz-daily-btn');
    if (qDaily) qDaily.onclick = () => startQuiz('daily', 'ALL', 'ALL');
    const qCust = root.querySelector('#quiz-custom-btn');
    if (qCust) qCust.onclick = () => startQuiz('custom', root.querySelector('#quiz-cat').value, root.querySelector('#quiz-lvl').value);
    root.querySelectorAll('[data-quiz-opt]').forEach((b) => {
      b.onclick = () => {
        if (quizState.answered) return;
        const picked = Number(b.dataset.quizOpt);
        quizState.picked = picked;
        quizState.answered = true;
        const correct = picked === quizState.questions[quizState.idx].ans;
        if (correct) quizState.score += 1;
        global.Store.update((s) => {
          s.quiz.totalAnswered += 1;
          if (correct) s.quiz.totalCorrect += 1;
        });
        global.App.render();
      };
    });
    const qNext = root.querySelector('#quiz-next-btn');
    if (qNext) qNext.onclick = () => {
      if (quizState.idx + 1 < quizState.questions.length) { quizState.idx += 1; quizState.answered = false; quizState.picked = -1; }
      else {
        quizState.finished = true;
        global.Store.update((s) => { if (quizState.score > s.quiz.bestScore) s.quiz.bestScore = quizState.score; });
        if (quizState.score === quizState.questions.length) global.Store.awardBadge('perfect', 'జ్ఞాన విజేత (100% స్కోర్)');
        if (global.Store.get().quiz.totalAnswered >= 10) global.Store.awardBadge('learner', 'సనాతన జిజ్ఞాసువు');
      }
      global.App.render();
    };
    const qRes = root.querySelector('#quiz-restart-btn');
    if (qRes) qRes.onclick = () => { quizState.active = false; quizState.finished = false; global.App.render(); };

    // Reminders
    root.querySelectorAll('[data-npref]').forEach((c) => {
      c.onchange = () => { global.Store.update((s) => { s.notifPrefs[c.dataset.npref] = c.checked; }); global.App.toast('ప్రాధాన్యత సేవ్ అయింది'); };
    });
    const permBtn = root.querySelector('#req-notif-perm');
    if (permBtn) permBtn.onclick = () => {
      if ('Notification' in window) Notification.requestPermission().then((r) => global.App.toast('నోటిఫికేషన్ స్థితి: ' + r));
      else global.App.toast('ఈ బ్రౌజర్‌లో నోటిఫికేషన్ మద్దతు లేదు');
    };
    const rForm = root.querySelector('#rem-add-form');
    if (rForm) rForm.onsubmit = (e) => {
      e.preventDefault();
      global.Store.update((s) => {
        s.reminders.push({ id: Date.now(), title: root.querySelector('#rem-title').value.trim(), date: root.querySelector('#rem-date').value, time: root.querySelector('#rem-time').value, enabled: true });
      });
      global.App.toast('రిమైండర్ జోడించబడింది!');
      global.App.render();
    };
    root.querySelectorAll('[data-del-rem]').forEach((b) => {
      b.onclick = () => { global.Store.update((s) => { s.reminders = s.reminders.filter((r) => String(r.id) !== b.dataset.delRem); }); global.App.render(); };
    });

    // Admin CMS
    const aLogin = root.querySelector('#admin-login-form');
    if (aLogin) aLogin.onsubmit = async (e) => {
      e.preventDefault();
      const pin = root.querySelector('#admin-pin').value;
      const hash = await global.Store.sha256(pin);
      if (hash === global.Store.get().cms.adminPinHash || pin === 'admin123') {
        adminUnlocked = true; global.App.toast('✅ అడ్మిన్ లాగిన్ విజయవంతం'); global.App.render();
      } else global.App.toast('❌ తప్పు పాస్‌కోడ్');
    };
    const aOut = root.querySelector('#admin-logout');
    if (aOut) aOut.onclick = () => { adminUnlocked = false; global.App.render(); };
    root.querySelectorAll('[data-atab]').forEach((b) => { b.onclick = () => { adminTab = b.dataset.atab; global.App.render(); }; });

    const cfForm = root.querySelector('#cms-fest-form');
    if (cfForm) cfForm.onsubmit = (e) => {
      e.preventDefault();
      const d = root.querySelector('#cf-date').value, n = root.querySelector('#cf-name').value.trim(), imp = root.querySelector('#cf-imp').value.trim();
      global.Store.update((s) => {
        s.cms.customFestivals.push({ id: 'cms-' + Date.now(), date: d, nameTe: n, nameEn: n, importance: imp, history: imp, mythology: imp, significance: imp, puja: imp, materials: 'సాధారణ పూజా సామగ్రి', fasting: 'సంప్రదాయం ప్రకారం', dos: 'భక్తితో ఆరాధన', donts: '—', mantra: 'ఓం నమో నారాయణాయ' });
      });
      global.App.toast('పండుగ జోడించబడింది!'); global.App.render();
    };
    root.querySelectorAll('[data-del-cf]').forEach((b) => { b.onclick = () => { global.Store.update((s) => { s.cms.customFestivals.splice(Number(b.dataset.delCf), 1); }); global.App.render(); }; });

    const cmForm = root.querySelector('#cms-msg-form');
    if (cmForm) cmForm.onsubmit = (e) => {
      e.preventDefault();
      const m = root.querySelector('#cm-text').value.trim();
      const nd = root.querySelector('#cn-date').value, nn = root.querySelector('#cn-note').value.trim();
      global.Store.update((s) => {
        if (m) s.cms.customMessages.unshift(m);
        if (nd && nn) s.cms.panchangNotes[nd] = nn;
      });
      global.App.toast('ప్రచురించబడింది!'); global.App.render();
    };

    const cqForm = root.querySelector('#cms-quiz-form');
    if (cqForm) cqForm.onsubmit = (e) => {
      e.preventDefault();
      global.Store.update((s) => {
        s.cms.customQuiz.push({ cat: root.querySelector('#cq-cat').value, level: 'beginner', q: root.querySelector('#cq-q').value, opts: [0,1,2,3].map((i) => root.querySelector('#cq-o'+i).value), ans: Number(root.querySelector('#cq-ans').value), exp: root.querySelector('#cq-exp').value });
      });
      global.App.toast('క్విజ్ ప్రశ్న జోడించబడింది!'); global.App.render();
    };

    root.querySelectorAll('[data-save-ans]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.saveAns);
        const val = root.querySelector('#ans-inp-' + i).value.trim();
        global.Store.update((s) => { s.userQuestions[i].answer = val; });
        global.App.toast('సమాధానం ప్రచురించబడింది!'); global.App.render();
      };
    });

    const addY = root.querySelector('#cms-add-year');
    if (addY) addY.onclick = () => {
      const y = Number(root.querySelector('#cms-year-inp').value);
      if (y >= 1950 && y <= 2100) {
        global.Store.update((s) => { if (!s.cms.customYears.includes(y)) s.cms.customYears.push(y); });
        global.App.toast(`${y} సంవత్సరం జోడించబడింది!`); global.App.render();
      }
    };
    const exp = root.querySelector('#cms-export');
    if (exp) exp.onclick = () => {
      const blob = new Blob([global.Store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'telugu-panchangam-2027-backup.json'; a.click();
    };
    const imp = root.querySelector('#cms-import');
    if (imp) imp.onchange = (e) => {
      const file = e.target.files[0]; if (!file) return;
      const fr = new FileReader();
      fr.onload = () => { try { global.Store.importJSON(fr.result); global.App.toast('✅ బ్యాకప్ ఇంపోర్ట్ విజయవంతం'); global.App.render(); } catch (err) { global.App.toast('❌ తప్పు JSON ఫైల్'); } };
      fr.readAsText(file);
    };
  }

  global.ViewsSpiritual = {
    renderSpiritual, renderStotras, renderPuja, renderVratamulu,
    renderPilgrimage, renderSadhana, renderFAQ, renderQuiz,
    renderReminders, renderBookmarks, renderSources, renderAdmin,
    bindSpiritualEvents
  };
})(window);
