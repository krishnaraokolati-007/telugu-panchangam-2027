/* =========================================================
   తెలుగు పంచాంగం 2027 — Astronomical Engine (Drik-style)
   Based on Meeus Astronomical Algorithms + ELP-2000 Lunar
   Main Terms + Lahiri (Chitrapaksha) Ayanamsha + NOAA Solar
   All times computed in local timezone (default IST +05:30).
   ========================================================= */
(function (global) {
  'use strict';

  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const mod360 = (x) => ((x % 360) + 360) % 360;
  const sind = (d) => Math.sin(d * DEG);
  const cosd = (d) => Math.cos(d * DEG);
  const tand = (d) => Math.tan(d * DEG);

  // Reference names in Telugu / English / Hindi
  const TITHI_NAMES_TE = [
    'పాడ్యమి', 'విదియ', 'తదియ', 'చవితి', 'పంచమి', 'షష్ఠి', 'సప్తమి', 'అష్టమి', 'నవమి', 'దశమి',
    'ఏకాదశి', 'ద్వాదశి', 'త్రయోదశి', 'చతుర్దశి', 'పౌర్ణమి',
    'పాడ్యమి', 'విదియ', 'తదియ', 'చవితి', 'పంచమి', 'షష్ఠి', 'సప్తమి', 'అష్టమి', 'నవమి', 'దశమి',
    'ఏకాదశి', 'ద్వాదశి', 'త్రయోదశి', 'చతుర్దశి', 'అమావాస్య'
  ];
  const TITHI_NAMES_EN = [
    'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
    'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Pournami',
    'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
    'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya'
  ];
  const TITHI_NAMES_HI = [
    'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
    'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा',
    'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
    'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'अमावस्या'
  ];

  const NAKSHATRA_NAMES_TE = [
    'అశ్విని', 'భరణి', 'కృత్తిక', 'రోహిణి', 'మృగశిర', 'ఆర్ద్ర', 'పునర్వసు', 'పుష్యమి', 'ఆశ్లేష',
    'మఘ', 'పుబ్బ (పూర్వఫల్గుణి)', 'ఉత్తర (ఉత్తరఫల్గుణి)', 'హస్త', 'చిత్త', 'స్వాతి', 'విశాఖ', 'అనూరాధ', 'జ్యేష్ఠ',
    'మూల', 'పూర్వాషాఢ', 'ఉత్తరాషాఢ', 'శ్రవణం', 'ధనిష్ఠ', 'శతభిషం', 'పూర్వాభాద్ర', 'ఉత్తరాభాద్ర', 'రేవతి'
  ];
  const NAKSHATRA_NAMES_EN = [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
    'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
    'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
  ];
  const NAKSHATRA_NAMES_HI = [
    'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा',
    'मघा', 'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
    'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वाभाद्रपद', 'उत्तराभाद्रपद', 'रेवती'
  ];

  const YOGA_NAMES_TE = [
    'విష్కంభం', 'ప్రీతి', 'ఆయుష్మాన్', 'సౌభాగ్యం', 'శోభనం', 'అతిగండం', 'సుకర్మ', 'ధృతి', 'శూలం',
    'గండం', 'వృద్ధి', 'ధ్రువం', 'వ్యాఘాతం', 'హర్షణం', 'వజ్రం', 'సిద్ధి', 'వ్యతీపాతం', 'వరీయాన్',
    'పరిఘం', 'శివం', 'సిద్ధం', 'సాధ్యం', 'శుభం', 'శుక్లం', 'బ్రహ్మం', 'ఇంద్రం', 'వైధృతి'
  ];
  const YOGA_NAMES_EN = [
    'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula',
    'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan',
    'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'
  ];

  const KARANA_FIXED_START = { te: 'కింస్తుఘ్న', en: 'Kimstughna' };
  const KARANA_REPEAT = {
    te: ['బవ', 'బాలవ', 'కౌలవ', 'తైతిల', 'గరజి', 'వణిజి', 'భద్ర (విష్టి)'],
    en: ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti (Bhadra)']
  };
  const KARANA_FIXED_END = {
    te: ['శకుని', 'చతుష్పాద', 'నాగవ'],
    en: ['Shakuni', 'Chatushpada', 'Nagava']
  };

  const RASHI_NAMES_TE = [
    'మేషం', 'వృషభం', 'మిథునం', 'కర్కాటకం', 'సింహం', 'కన్య',
    'తుల', 'వృశ్చికం', 'ధనుస్సు', 'మకరం', 'కుంభం', 'మీనం'
  ];
  const RASHI_NAMES_EN = [
    'Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 'Karkataka (Cancer)',
    'Simha (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Vrishchika (Scorpio)',
    'Dhanus (Sagittarius)', 'Makara (Capricorn)', 'Kumbha (Aquarius)', 'Meena (Pisces)'
  ];
  const RASHI_NAMES_HI = [
    'मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या',
    'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन'
  ];
  const RASHI_LORDS_TE = ['కుజుడు', 'శుక్రుడు', 'బుధుడు', 'చంద్రుడు', 'సూర్యుడు', 'బుధుడు', 'శుక్రుడు', 'కుజుడు', 'గురువు', 'శని', 'శని', 'గురువు'];

  const MASA_NAMES_TE = [
    'చైత్రం', 'వైశాఖం', 'జ్యేష్ఠం', 'ఆషాఢం', 'శ్రావణం', 'భాద్రపదం',
    'ఆశ్వయుజం', 'కార్తీకం', 'మార్గశిరం', 'పుష్యం', 'మాఘం', 'ఫాల్గుణం'
  ];
  const MASA_NAMES_EN = [
    'Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada',
    'Ashwina', 'Kartika', 'Margashirsha', 'Pausha', 'Magha', 'Phalguna'
  ];
  const MASA_NAMES_HI = [
    'चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद',
    'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'
  ];

  const WEEKDAY_TE = ['ఆదివారం', 'సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం'];
  const WEEKDAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const WEEKDAY_HI = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  const WEEKDAY_SHORT_TE = ['ఆది', 'సోమ', 'మంగళ', 'బుధ', 'గురు', 'శుక్ర', 'శని'];

  // 60 Telugu Samvatsarams (starting with Prabhava = index 0; Parabhava = 39; Plavanga = 40)
  const SAMVATSARA_60_TE = [
    'ప్రభవ', 'విభవ', 'శుక్ల', 'ప్రమోదూత', 'ప్రజోత్పత్తి', 'ఆంగీరస', 'శ్రీముఖ', 'భావ', 'యువ', 'ధాత',
    'ఈశ్వర', 'బహుధాన్య', 'ప్రమాది', 'విక్రమ', 'వృష', 'చిత్రభాను', 'స్వభాను', 'తారణ', 'పార్థివ', 'వ్యయ',
    'సర్వజిత్', 'సర్వధారి', 'విరోధి', 'వికృతి', 'ఖర', 'నందన', 'విజయ', 'జయ', 'మన్మథ', 'దుర్ముఖి',
    'హేవిలంబి', 'విలంబి', 'వికారి', 'శార్వరి', 'ప్లవ', 'శుభకృత్', 'శోభకృత్', 'క్రోధి', 'విశ్వావసు', 'పరాభవ',
    'ప్లవంగ', 'కీలక', 'సౌమ్య', 'సాధారణ', 'విరోధికృత్', 'పరిధావి', 'ప్రమాదీచ', 'ఆనంద', 'రాక్షస', 'నల',
    'పింగళ', 'కాళయుక్తి', 'సిద్ధార్థి', 'రౌద్రి', 'దుర్మతి', 'దుందుభి', 'రుధిరోద్గారి', 'రక్తాక్షి', 'క్రోధన', 'అక్షయ'
  ];
  const SAMVATSARA_60_EN = [
    'Prabhava', 'Vibhava', 'Shukla', 'Pramodoota', 'Prajothpatti', 'Angirasa', 'Shrimukha', 'Bhava', 'Yuva', 'Dhata',
    'Ishwara', 'Bahudhanya', 'Pramathi', 'Vikrama', 'Vrisha', 'Chitrabhanu', 'Svabhanu', 'Tarana', 'Parthiva', 'Vyaya',
    'Sarvajit', 'Sarvadhari', 'Virodhi', 'Vikriti', 'Khara', 'Nandana', 'Vijaya', 'Jaya', 'Manmatha', 'Durmukhi',
    'Hevilambi', 'Vilambi', 'Vikari', 'Sharvari', 'Plava', 'Shubhakrit', 'Shobhakrit', 'Krodhi', 'Vishvavasu', 'Parabhava',
    'Plavanga', 'Kilaka', 'Saumya', 'Sadharana', 'Virodhikrit', 'Paridhavi', 'Pramadicha', 'Ananda', 'Rakshasa', 'Nala',
    'Pingala', 'Kalayukti', 'Siddharthi', 'Raudri', 'Durmati', 'Dundubhi', 'Rudhirodgari', 'Raktakshi', 'Krodhana', 'Akshaya'
  ];

  // Traditional Varjyam (Tyajya) & Amrita Kalam starting ghatis (out of 60 ghatis per nakshatra)
  // Standard Telugu Panchangam (Surya Siddhanta / Drik standard table)
  const VARJYAM_START_GHATI = [
    50, 24, 30, 40, 14, 21, 30, 20, 32,
    30, 20, 18, 21, 20, 14, 14, 10, 14,
    20, 24, 20, 10, 10, 18, 16, 24, 30
  ];
  const AMRITA_START_GHATI = [
    42, 48, 54, 52, 38, 35, 54, 44, 56,
    54, 44, 42, 45, 44, 38, 38, 34, 38,
    44, 48, 44, 34, 34, 42, 40, 48, 54
  ];

  // Rahukalam, Yamagandam, Gulika Kalam 1-based slot indices (out of 8 daytime segments)
  // Sun=0..Sat=6
  const RAHU_SLOT = [8, 2, 7, 5, 6, 4, 3];
  const YAMA_SLOT = [5, 4, 3, 2, 1, 7, 6];
  const GULIKA_SLOT = [7, 6, 5, 4, 3, 2, 1];

  // Standard daytime Durmuhurtham slots (1-based out of 15 daytime muhurtas)
  const DURMUHURTHA_DAY = {
    0: [14],        // Sunday
    1: [9, 12],     // Monday
    2: [4],         // Tuesday (+ night slot handled below)
    3: [8],         // Wednesday
    4: [6, 12],     // Thursday
    5: [4, 9],      // Friday
    6: [1, 2]       // Saturday
  };
  const DURMUHURTHA_NIGHT = {
    2: [7]          // Tuesday night (Mahanishitha / Nishitha)
  };

  // ---------- Julian Day ----------
  function toJD(year, month, day, hourUT) {
    let y = year, m = month;
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + (hourUT || 0) / 24 + B - 1524.5;
  }

  function jdToDateObj(jd, tzOffsetHours) {
    const localJD = jd + (tzOffsetHours || 5.5) / 24;
    const z = Math.floor(localJD + 0.5);
    const f = localJD + 0.5 - z;
    let a = z;
    if (z >= 2299161) {
      const alpha = Math.floor((z - 1867216.25) / 36524.25);
      a = z + 1 + alpha - Math.floor(alpha / 4);
    }
    const b = a + 1524;
    const c = Math.floor((b - 122.1) / 365.25);
    const d = Math.floor(365.25 * c);
    const e = Math.floor((b - d) / 30.6001);
    const dayFloat = b - d - Math.floor(30.6001 * e) + f;
    const day = Math.floor(dayFloat);
    const frac = dayFloat - day;
    const month = e < 14 ? e - 1 : e - 13;
    const year = month > 2 ? c - 4716 : c - 4715;
    const totalMinutes = Math.round(frac * 1440);
    const hour = Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;
    return { year, month, day, hour, minute, totalMinutes };
  }

  function formatTime(hour, minute, includeNextDayTag, refDay) {
    let h = hour;
    let m = minute;
    let dayShift = 0;
    if (m >= 60) { h += 1; m -= 60; }
    if (h >= 24) { dayShift = Math.floor(h / 24); h = h % 24; }
    if (h < 0) { dayShift = -1; h += 24; }
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    const mm = String(m).padStart(2, '0');
    const hh = String(h12).padStart(2, '0');
    let tag = '';
    if (includeNextDayTag && refDay !== undefined && dayShift !== 0) {
      tag = dayShift > 0 ? ' (+1)' : ' (-1)';
    }
    return `${hh}:${mm} ${ampm}${tag}`;
  }

  function formatJDTime(jd, tzOffset, refYMD) {
    const dt = jdToDateObj(jd, tzOffset);
    let suffix = '';
    if (refYMD) {
      const refNum = Date.UTC(refYMD.year, refYMD.month - 1, refYMD.day);
      const curNum = Date.UTC(dt.year, dt.month - 1, dt.day);
      const diff = Math.round((curNum - refNum) / 86400000);
      if (diff === 1) suffix = ` (${dt.day}/${dt.month})`;
      else if (diff > 1) suffix = ` (${dt.day}/${dt.month})`;
    }
    return formatTime(dt.hour, dt.minute, false) + suffix;
  }

  // ---------- Lahiri (Chitrapaksha) Ayanamsha ----------
  function lahiriAyanamsha(jd) {
    // High-accuracy Chitrapaksha Lahiri polynomial anchored to Spica = 180°00'00"
    // Standard IAE / Drik value at J2000.0 (JD 2451545.0): 23.853056° (23°51'11")
    const T = (jd - 2451545.0) / 36525.0;
    const omega = mod360(125.04452 - 1934.136261 * T);
    const L = mod360(280.4665 + 36000.7698 * T);
    // Precession + small nutation in longitude term
    const nut = (-17.20 * sind(omega) - 1.32 * sind(2 * L)) / 3600.0;
    return 23.853056 + (50.290966 * T * 100 + 0.0111 * T * T * 100) / 3600.0 + nut;
  }

  // ---------- Solar Apparent Longitude (Meeus Ch. 25) ----------
  function sunTropicalLongitude(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const L0 = mod360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    const M = mod360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
    const C =
      (1.914602 - 0.004817 * T - 0.000014 * T * T) * sind(M) +
      (0.019993 - 0.000101 * T) * sind(2 * M) +
      0.000289 * sind(3 * M);
    const trueLon = L0 + C;
    const omega = 125.04 - 1934.136 * T;
    const apparent = trueLon - 0.00569 - 0.00478 * sind(omega);
    return mod360(apparent);
  }

  // ---------- Lunar Apparent Longitude (Meeus Ch. 47 — 44 main periodic terms) ----------
  const MOON_TERMS = [
    [0, 0, 1, 0, 6288774],
    [2, 0, -1, 0, 1274027],
    [2, 0, 0, 0, 658314],
    [0, 0, 2, 0, 213618],
    [0, 1, 0, 0, -185116],
    [0, 0, 0, 2, -114332],
    [2, 0, -2, 0, 58793],
    [2, -1, -1, 0, 57066],
    [2, 0, 1, 0, 53322],
    [2, -1, 0, 0, 45758],
    [0, 1, -1, 0, -40923],
    [1, 0, 0, 0, -34720],
    [0, 1, 1, 0, -30383],
    [2, 0, 0, -2, 15327],
    [0, 0, 1, 2, -12528],
    [0, 0, 1, -2, 10980],
    [4, 0, -1, 0, 10675],
    [0, 0, 3, 0, 10034],
    [4, 0, -2, 0, 8548],
    [2, 1, -1, 0, -7888],
    [2, 1, 0, 0, -6766],
    [1, 0, -1, 0, -5163],
    [1, 1, 0, 0, 4987],
    [2, -1, 1, 0, 4036],
    [2, 0, 2, 0, 3994],
    [4, 0, 0, 0, 3861],
    [2, 0, -3, 0, 3665],
    [0, 1, -2, 0, -2689],
    [2, 0, -1, 2, -2602],
    [2, -1, -2, 0, 2390],
    [1, 0, 1, 0, -2348],
    [2, -2, 0, 0, 2236],
    [0, 1, 2, 0, -2120],
    [0, 2, 0, 0, -2069],
    [2, -2, -1, 0, 2048],
    [2, 0, 1, -2, -1773],
    [2, 0, 0, 2, -1595],
    [4, -1, -1, 0, 1215],
    [0, 0, 2, 2, -1110],
    [3, 0, -1, 0, -892],
    [2, 1, 1, 0, -810],
    [4, -1, -2, 0, 759],
    [0, 2, -1, 0, -713],
    [2, 2, -1, 0, -700]
  ];

  // Latitude terms for moonrise/moonset accuracy
  const MOON_LAT_TERMS = [
    [0, 0, 0, 1, 5128122],
    [0, 0, 1, 1, 280602],
    [0, 0, 1, -1, 277693],
    [2, 0, 0, -1, 173237],
    [2, 0, -1, 1, 55413],
    [2, 0, -1, -1, 46271],
    [2, 0, 0, 1, 32573],
    [0, 0, 2, 1, 17198],
    [2, 0, 1, -1, 9266],
    [0, 0, 2, -1, 8822],
    [2, -1, 0, -1, 8216],
    [2, 0, -2, -1, 4324],
    [2, 0, 1, 1, 4200]
  ];

  function moonTropicalCoords(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const T2 = T * T, T3 = T2 * T, T4 = T3 * T;
    const Lp = mod360(218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000);
    const D = mod360(297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000);
    const M = mod360(357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000);
    const Mp = mod360(134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000);
    const F = mod360(93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000);
    const E = 1 - 0.002516 * T - 0.0000074 * T2;
    const A1 = mod360(119.75 + 131.849 * T);
    const A2 = mod360(53.09 + 479264.290 * T);
    const A3 = mod360(313.45 + 481266.484 * T);

    let sumL = 0;
    for (let i = 0; i < MOON_TERMS.length; i++) {
      const [d, m, mp, f, coeff] = MOON_TERMS[i];
      let c = coeff;
      if (Math.abs(m) === 1) c *= E;
      else if (Math.abs(m) === 2) c *= E * E;
      sumL += c * sind(d * D + m * M + mp * Mp + f * F);
    }
    sumL += 3958 * sind(A1) + 1962 * sind(Lp - F) + 318 * sind(A2);

    let sumB = 0;
    for (let i = 0; i < MOON_LAT_TERMS.length; i++) {
      const [d, m, mp, f, coeff] = MOON_LAT_TERMS[i];
      let c = coeff;
      if (Math.abs(m) === 1) c *= E;
      sumB += c * sind(d * D + m * M + mp * Mp + f * F);
    }
    sumB += -2235 * sind(Lp) + 382 * sind(A3) + 175 * sind(A1 - F) + 175 * sind(A1 + F) + 127 * sind(Lp - Mp) - 115 * sind(Lp + Mp);

    const omega = 125.04452 - 1934.136261 * T;
    const nutL = (-17.20 * sind(omega)) / 3600.0;
    return {
      lon: mod360(Lp + sumL / 1000000.0 + nutL),
      lat: sumB / 1000000.0
    };
  }

  function moonTropicalLongitude(jd) {
    return moonTropicalCoords(jd).lon;
  }

  function sunSiderealLon(jd) { return mod360(sunTropicalLongitude(jd) - lahiriAyanamsha(jd)); }
  function moonSiderealLon(jd) { return mod360(moonTropicalLongitude(jd) - lahiriAyanamsha(jd)); }

  // ---------- GMST & Equatorial Coords ----------
  function meanObliquity(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    return 23.43929111 - 0.013004167 * T;
  }
  function gmstDeg(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    return mod360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T);
  }
  function eclipticToEquatorial(lon, lat, eps) {
    const ra = Math.atan2(sind(lon) * cosd(eps) - tand(lat) * sind(eps), cosd(lon)) * RAD;
    const dec = Math.asin(Math.max(-1, Math.min(1, sind(lat) * cosd(eps) + cosd(lat) * sind(eps) * sind(lon)))) * RAD;
    return { ra: mod360(ra), dec };
  }

  function bodyAltitude(jd, lat, lon, bodyFn, parallaxDeg) {
    const coords = bodyFn(jd);
    const eps = meanObliquity(jd);
    const eq = eclipticToEquatorial(coords.lon, coords.lat || 0, eps);
    const lst = mod360(gmstDeg(jd) + lon);
    const ha = mod360(lst - eq.ra);
    const sinAlt = sind(lat) * sind(eq.dec) + cosd(lat) * cosd(eq.dec) * cosd(ha);
    return Math.asin(Math.max(-1, Math.min(1, sinAlt))) * RAD - (parallaxDeg || 0);
  }

  // ---------- Accurate Sunrise & Sunset (NOAA) ----------
  function computeSunriseSunset(year, month, day, lat, lon, tzOffset) {
    const jd0 = toJD(year, month, day, -tzOffset); // Local midnight in UT
    const altFn = (jd) => bodyAltitude(jd, lat, lon, (j) => ({ lon: sunTropicalLongitude(j), lat: 0 }), 0.833);

    // Search morning (04:00 to 09:00 local) and evening (16:00 to 21:00 local)
    let sunriseJD = null, sunsetJD = null;
    for (let h = 4; h < 10; h += 0.25) {
      const a1 = altFn(jd0 + h / 24);
      const a2 = altFn(jd0 + (h + 0.25) / 24);
      if (a1 < 0 && a2 >= 0) {
        let lo = jd0 + h / 24, hi = jd0 + (h + 0.25) / 24;
        for (let k = 0; k < 20; k++) {
          const mid = (lo + hi) / 2;
          if (altFn(mid) < 0) lo = mid; else hi = mid;
        }
        sunriseJD = (lo + hi) / 2;
        break;
      }
    }
    for (let h = 15; h < 22; h += 0.25) {
      const a1 = altFn(jd0 + h / 24);
      const a2 = altFn(jd0 + (h + 0.25) / 24);
      if (a1 >= 0 && a2 < 0) {
        let lo = jd0 + h / 24, hi = jd0 + (h + 0.25) / 24;
        for (let k = 0; k < 20; k++) {
          const mid = (lo + hi) / 2;
          if (altFn(mid) >= 0) lo = mid; else hi = mid;
        }
        sunsetJD = (lo + hi) / 2;
        break;
      }
    }
    return { sunriseJD, sunsetJD };
  }

  // ---------- Moonrise & Moonset ----------
  function computeMoonriseMoonset(year, month, day, lat, lon, tzOffset) {
    const jd0 = toJD(year, month, day, -tzOffset);
    // Standard lunar horizon correction (refraction + semi-diameter - parallax ≈ -0.125° => alt target ≈ -0.125°)
    // Note: topocentric parallax is ~0.95°, refraction ~0.56°, semidiameter ~0.27° => net ≈ +0.125° geometric center
    const altFn = (jd) => bodyAltitude(jd, lat, lon, moonTropicalCoords, -0.125);
    let moonriseJD = null, moonsetJD = null;
    const step = 0.25; // 15 min
    let prev = altFn(jd0);
    for (let h = step; h <= 24; h += step) {
      const j = jd0 + h / 24;
      const cur = altFn(j);
      if (prev < 0 && cur >= 0 && moonriseJD === null) {
        let lo = jd0 + (h - step) / 24, hi = j;
        for (let k = 0; k < 18; k++) {
          const mid = (lo + hi) / 2;
          if (altFn(mid) < 0) lo = mid; else hi = mid;
        }
        moonriseJD = (lo + hi) / 2;
      } else if (prev >= 0 && cur < 0 && moonsetJD === null) {
        let lo = jd0 + (h - step) / 24, hi = j;
        for (let k = 0; k < 18; k++) {
          const mid = (lo + hi) / 2;
          if (altFn(mid) >= 0) lo = mid; else hi = mid;
        }
        moonsetJD = (lo + hi) / 2;
      }
      prev = cur;
    }
    return { moonriseJD, moonsetJD };
  }

  // ---------- Root finding for Panchangam angular transitions ----------
  function findCrossing(angleFn, startJD, targetDeg, maxHours) {
    const maxH = maxHours || 36;
    const diff = (jd) => {
      let d = mod360(angleFn(jd) - targetDeg);
      if (d > 180) d -= 360;
      return d;
    };
    const step = 0.5 / 24; // 30 min scan
    let t1 = startJD;
    let v1 = diff(t1);
    const steps = Math.ceil(maxH / 0.5);
    for (let i = 1; i <= steps; i++) {
      const t2 = startJD + i * step;
      const v2 = diff(t2);
      if (v1 <= 0 && v2 > 0) {
        let lo = t1, hi = t2;
        for (let k = 0; k < 22; k++) {
          const mid = (lo + hi) / 2;
          if (diff(mid) <= 0) lo = mid; else hi = mid;
        }
        return (lo + hi) / 2;
      }
      t1 = t2; v1 = v2;
    }
    return null;
  }

  function findCrossingBackward(angleFn, startJD, targetDeg, maxHours) {
    const maxH = maxHours || 36;
    const diff = (jd) => {
      let d = mod360(angleFn(jd) - targetDeg);
      if (d > 180) d -= 360;
      return d;
    };
    const step = 0.5 / 24;
    let t2 = startJD;
    let v2 = diff(t2);
    const steps = Math.ceil(maxH / 0.5);
    for (let i = 1; i <= steps; i++) {
      const t1 = startJD - i * step;
      const v1 = diff(t1);
      if (v1 <= 0 && v2 > 0) {
        let lo = t1, hi = t2;
        for (let k = 0; k < 22; k++) {
          const mid = (lo + hi) / 2;
          if (diff(mid) <= 0) lo = mid; else hi = mid;
        }
        return (lo + hi) / 2;
      }
      t2 = t1; v2 = v1;
    }
    return null;
  }

  function tithiAngle(jd) { return mod360(moonTropicalLongitude(jd) - sunTropicalLongitude(jd)); }
  function yogaAngle(jd) { return mod360(moonSiderealLon(jd) + sunSiderealLon(jd)); }

  function getKaranaName(karanaIdx0) {
    // 0..59 half-tithis (each 6° of Moon-Sun)
    if (karanaIdx0 === 0) return { te: KARANA_FIXED_START.te, en: KARANA_FIXED_START.en };
    if (karanaIdx0 >= 57) {
      const fi = karanaIdx0 - 57;
      return { te: KARANA_FIXED_END.te[fi], en: KARANA_FIXED_END.en[fi] };
    }
    const ri = (karanaIdx0 - 1) % 7;
    return { te: KARANA_REPEAT.te[ri], en: KARANA_REPEAT.en[ri] };
  }

  // ---------- Telugu Amanta Masa & Samvatsaram ----------
  function findAmavasyaBefore(jd) {
    // Move backwards to find previous Sun-Moon conjunction (tithiAngle = 0)
    const curAngle = tithiAngle(jd);
    const approxDays = curAngle / 12.19;
    let est = jd - approxDays;
    for (let k = 0; k < 6; k++) {
      let d = tithiAngle(est);
      if (d > 180) d -= 360;
      est -= d / 12.19075;
    }
    return est;
  }

  function findAmavasyaAfter(jd) {
    const curAngle = tithiAngle(jd);
    const approxDays = (360 - curAngle) / 12.19;
    let est = jd + approxDays;
    for (let k = 0; k < 6; k++) {
      let d = tithiAngle(est);
      if (d > 180) d -= 360;
      est -= d / 12.19075;
    }
    return est;
  }

  function getTeluguMasaAndYear(jd, year) {
    const prevNm = findAmavasyaBefore(jd);
    const nextNm = findAmavasyaAfter(jd);
    const rashiStart = Math.floor(sunSiderealLon(prevNm) / 30);
    const rashiEnd = Math.floor(sunSiderealLon(nextNm) / 30);
    const isAdhika = rashiStart === rashiEnd;
    // Amanta month is named after the Sankranti that falls inside it;
    // Sun in Meena (11) at prevNm -> Chaitra (0); Mesha (0) -> Vaishakha (1); etc.
    const masaIdx = (rashiStart + 1) % 12;

    // Telugu Samvatsaram changes on Chaitra Shukla Pratipada (Ugadi)
    // In 2027: Ugadi is April 7, 2027 -> Sri Plavanga Nama Samvatsaram (index 40)
    // Before Ugadi 2027: Sri Parabhava (index 39).
    // General formula using Shalivahana Shaka:
    // Shaka year for a date after Ugadi = gregorianYear - 78; before Ugadi = gregorianYear - 79
    // Samvatsara index = (Shaka + 11) % 60 -> check 2027: 2027-78 = 1949; (1949+11)%60 = 1960%60 = 40 = Plavanga!
    // Check 2026: 2026-78 = 1948; (1948+11)%60 = 1959%60 = 39 = Parabhava!
    // Check 2025: 2025-78 = 1947; (1947+11)%60 = 1958%60 = 38 = Vishvavasu!
    // Exact check whether we are before or after Ugadi of this Gregorian year:
    const march1JD = toJD(year, 3, 1, 0);
    let shakaYear = year - 79;
    // If current month is Chaitra..Phalguna and this date is >= Chaitra Shukla 1 of `year`
    // Determine if we're in the new lunar year (after Ugadi of `year`):
    const dt = jdToDateObj(jd, 5.5);
    if (dt.month >= 5) {
      shakaYear = year - 78;
    } else if (dt.month === 3 || dt.month === 4) {
      // If prevNm happened in March or April after sun entered Pisces (rashiStart === 11 or 0)
      const prevDt = jdToDateObj(prevNm, 5.5);
      if (masaIdx >= 0 && masaIdx <= 2 && !(masaIdx === 11)) {
        // Check if prevNm is after Feb 25
        if (prevNm >= march1JD - 3 && rashiStart === 11) shakaYear = year - 78;
        else if (rashiStart >= 0 && rashiStart < 10 && prevDt.year === year) shakaYear = year - 78;
      }
    }
    const samIdx = ((shakaYear + 11) % 60 + 60) % 60;

    return {
      masaIdx,
      isAdhika,
      masaTe: (isAdhika ? 'అధిక ' : '') + MASA_NAMES_TE[masaIdx],
      masaEn: (isAdhika ? 'Adhika ' : '') + MASA_NAMES_EN[masaIdx],
      masaHi: (isAdhika ? 'अधिक ' : '') + MASA_NAMES_HI[masaIdx],
      shakaYear,
      samvatsaraIdx: samIdx,
      samvatsaraTe: SAMVATSARA_60_TE[samIdx],
      samvatsaraEn: SAMVATSARA_60_EN[samIdx]
    };
  }

  // ---------- Lagna (Ascendant) Calculation ----------
  function computeSiderealLagna(jd, lat, lon) {
    const eps = meanObliquity(jd);
    const lst = mod360(gmstDeg(jd) + lon);
    const y = cosd(lst);
    const x = -(sind(eps) * tand(lat) + cosd(eps) * sind(lst));
    const ascTrop = mod360(Math.atan2(y, x) * RAD);
    return mod360(ascTrop - lahiriAyanamsha(jd));
  }

  // ---------- Planetary Sidereal Longitudes (Keplerian J2000 for Kundali / Transits) ----------
  const PLANET_ELEMENTS = {
    mercury: { L0: 252.2509, dL: 149472.6746, e: 0.205631, w: 77.4561, dw: 0.159, a: 0.387098 },
    venus:   { L0: 181.9798, dL: 58517.8157,  e: 0.006772, w: 131.5637, dw: 0.003, a: 0.723332 },
    mars:    { L0: 355.4330, dL: 19140.2993,  e: 0.093401, w: 336.0602, dw: 0.443, a: 1.523679 },
    jupiter: { L0: 34.3515,  dL: 3034.9057,   e: 0.048498, w: 14.3312,  dw: 0.215, a: 5.202603 },
    saturn:  { L0: 50.0774,  dL: 1222.1138,   e: 0.055508, w: 93.0572,  dw: 0.566, a: 9.554909 }
  };

  function earthHelio(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const L = mod360(100.46646 + 36000.76983 * T);
    const M = mod360(357.52911 + 35999.05029 * T);
    const e = 0.01670863 - 0.00004204 * T;
    const E = M + (e * RAD) * sind(M) * (1 + e * cosd(M));
    const v = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E * DEG / 2), Math.sqrt(1 - e) * Math.cos(E * DEG / 2)) * RAD;
    const r = 1.000001018 * (1 - e * e) / (1 + e * cosd(v));
    const lon = mod360(L + (v - M));
    return { x: r * cosd(lon), y: r * sind(lon), r, lon };
  }

  function planetSiderealLon(jd, key) {
    const ayan = lahiriAyanamsha(jd);
    if (key === 'sun') return mod360(sunTropicalLongitude(jd) - ayan);
    if (key === 'moon') return mod360(moonTropicalLongitude(jd) - ayan);
    const T = (jd - 2451545.0) / 36525.0;
    if (key === 'rahu') return mod360(125.04452 - 1934.136261 * T - ayan);
    if (key === 'ketu') return mod360(125.04452 - 1934.136261 * T + 180 - ayan);

    const el = PLANET_ELEMENTS[key];
    const L = mod360(el.L0 + el.dL * T);
    const w = el.w + el.dw * T;
    const M = mod360(L - w);
    let E = M;
    for (let i = 0; i < 6; i++) {
      E = E - (E - el.e * RAD * sind(E) - M) / (1 - el.e * cosd(E));
    }
    const v = 2 * Math.atan2(Math.sqrt(1 + el.e) * Math.sin(E * DEG / 2), Math.sqrt(1 - el.e) * Math.cos(E * DEG / 2)) * RAD;
    const r = el.a * (1 - el.e * cosd(E));
    const lonH = mod360(v + w);
    const xp = r * cosd(lonH), yp = r * sind(lonH);
    const earth = earthHelio(jd);
    const geoLon = mod360(Math.atan2(yp - earth.y, xp - earth.x) * RAD);
    return mod360(geoLon - ayan);
  }

  function computePlanetaryPositions(year, month, day, hourLocal, minuteLocal, tzOffset) {
    const hourUT = hourLocal + minuteLocal / 60 - (tzOffset || 5.5);
    const jd = toJD(year, month, day, hourUT);
    const planets = [
      { key: 'sun', te: 'సూర్యుడు', en: 'Sun' },
      { key: 'moon', te: 'చంద్రుడు', en: 'Moon' },
      { key: 'mars', te: 'కుజుడు', en: 'Mars' },
      { key: 'mercury', te: 'బుధుడు', en: 'Mercury' },
      { key: 'jupiter', te: 'గురువు', en: 'Jupiter' },
      { key: 'venus', te: 'శుక్రుడు', en: 'Venus' },
      { key: 'saturn', te: 'శని', en: 'Saturn' },
      { key: 'rahu', te: 'రాహువు', en: 'Rahu (Mean)' },
      { key: 'ketu', te: 'కేతువు', en: 'Ketu (Mean)' }
    ];
    return {
      jd,
      ayanamsha: lahiriAyanamsha(jd),
      positions: planets.map((p) => {
        const lon = planetSiderealLon(jd, p.key);
        const rashiIdx = Math.floor(lon / 30);
        const degInSign = lon % 30;
        const nakFloat = lon / (360 / 27);
        const nakIdx = Math.floor(nakFloat);
        const pada = Math.floor((nakFloat - nakIdx) * 4) + 1;
        return {
          ...p,
          lon,
          rashiIdx,
          rashiTe: RASHI_NAMES_TE[rashiIdx],
          rashiEn: RASHI_NAMES_EN[rashiIdx],
          degText: `${Math.floor(degInSign)}°${String(Math.floor((degInSign % 1) * 60)).padStart(2, '0')}'`,
          nakIdx,
          nakTe: NAKSHATRA_NAMES_TE[nakIdx],
          nakEn: NAKSHATRA_NAMES_EN[nakIdx],
          pada
        };
      })
    };
  }

  // ---------- Full Daily Panchangam ----------
  function calculateDayPanchangam(year, month, day, location) {
    const loc = location || { name: 'Vizianagaram', lat: 18.1067, lon: 83.3956, tz: 5.5 };
    const tz = loc.tz || 5.5;
    const refYMD = { year, month, day };
    const dateObj = new Date(year, month - 1, day);
    const weekday = dateObj.getDay();

    const { sunriseJD, sunsetJD } = computeSunriseSunset(year, month, day, loc.lat, loc.lon, tz);
    const srJD = sunriseJD || toJD(year, month, day, 6 - tz);
    const ssJD = sunsetJD || toJD(year, month, day, 18 - tz);
    const nextSrJD = srJD + 1;

    const { moonriseJD, moonsetJD } = computeMoonriseMoonset(year, month, day, loc.lat, loc.lon, tz);

    // Tithi at sunrise
    const tAng = tithiAngle(srJD);
    const tithiIdx = Math.floor(tAng / 12); // 0..29
    const tithiEndJD = findCrossing(tithiAngle, srJD, (tithiIdx + 1) * 12, 36);
    const nextTithiIdx = (tithiIdx + 1) % 30;
    const pakshaTe = tithiIdx < 15 ? 'శుక్ల పక్షం' : 'కృష్ణ పక్షం';
    const pakshaEn = tithiIdx < 15 ? 'Shukla Paksha' : 'Krishna Paksha';
    const pakshaHi = tithiIdx < 15 ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष';

    // Nakshatra at sunrise
    const nLen = 360 / 27;
    const moonLonSr = moonSiderealLon(srJD);
    const nakIdx = Math.floor(moonLonSr / nLen);
    const nakStartJD = findCrossingBackward(moonSiderealLon, srJD, nakIdx * nLen, 36);
    const nakEndJD = findCrossing(moonSiderealLon, srJD, (nakIdx + 1) * nLen, 36);
    const nextNakIdx = (nakIdx + 1) % 27;
    const nakPada = Math.floor(((moonLonSr % nLen) / nLen) * 4) + 1;

    // Yoga at sunrise
    const yAng = yogaAngle(srJD);
    const yogaIdx = Math.floor(yAng / nLen);
    const yogaEndJD = findCrossing(yogaAngle, srJD, (yogaIdx + 1) * nLen, 36);

    // Karana at sunrise
    const karanaIdx0 = Math.floor(tAng / 6);
    const karanaEndJD = findCrossing(tithiAngle, srJD, (karanaIdx0 + 1) * 6, 20);
    const karana1 = getKaranaName(karanaIdx0);
    const karana2 = getKaranaName((karanaIdx0 + 1) % 60);

    // Moon Rashi & Sun Rashi
    const moonRashiIdx = Math.floor(moonLonSr / 30);
    const sunRashiIdx = Math.floor(sunSiderealLon(srJD) / 30);
    // Chandrashtamam: the Janma Rashi for which Moon is in the 8th house => (moonRashi + 5) % 12
    const chandrashtamaIdx = (moonRashiIdx + 5) % 12;

    // Lagna at sunrise
    const lagnaSrLon = computeSiderealLagna(srJD, loc.lat, loc.lon);
    const lagnaSrIdx = Math.floor(lagnaSrLon / 30);

    // Day length & 8-slot inauspicious periods
    const dayDur = ssJD - srJD;
    const nightDur = nextSrJD - ssJD;
    const slotLen = dayDur / 8;

    const rahuSlot = RAHU_SLOT[weekday] - 1;
    const yamaSlot = YAMA_SLOT[weekday] - 1;
    const gulikaSlot = GULIKA_SLOT[weekday] - 1;

    const rahu = { start: srJD + rahuSlot * slotLen, end: srJD + (rahuSlot + 1) * slotLen };
    const yama = { start: srJD + yamaSlot * slotLen, end: srJD + (yamaSlot + 1) * slotLen };
    const gulika = { start: srJD + gulikaSlot * slotLen, end: srJD + (gulikaSlot + 1) * slotLen };

    // 15 daytime Muhurtas
    const muhurtaDay = dayDur / 15;
    const muhurtaNight = nightDur / 15;

    // Abhijit Muhurtham = 8th muhurta (index 7); not recommended on Wednesdays
    const abhijit = {
      start: srJD + 7 * muhurtaDay,
      end: srJD + 8 * muhurtaDay,
      isWednesday: weekday === 3
    };

    // Durmuhurtham
    const durList = (DURMUHURTHA_DAY[weekday] || []).map((idx) => ({
      start: srJD + (idx - 1) * muhurtaDay,
      end: srJD + idx * muhurtaDay
    }));
    (DURMUHURTHA_NIGHT[weekday] || []).forEach((idx) => {
      durList.push({
        start: ssJD + (idx - 1) * muhurtaNight,
        end: ssJD + idx * muhurtaNight
      });
    });

    // Varjyam & Amrita Kalam (computed from actual Nakshatra span; 4 ghatis = 1/15 of nakshatra duration)
    let varjyam = null, amrita = null;
    if (nakStartJD && nakEndJD && nakEndJD > nakStartJD) {
      const nakSpan = nakEndJD - nakStartJD;
      const vStart = nakStartJD + (VARJYAM_START_GHATI[nakIdx] / 60) * nakSpan;
      const vEnd = vStart + (4 / 60) * nakSpan;
      const aStart = nakStartJD + (AMRITA_START_GHATI[nakIdx] / 60) * nakSpan;
      const aEnd = aStart + (4 / 60) * nakSpan;
      varjyam = { start: vStart, end: vEnd };
      amrita = { start: aStart, end: aEnd };
    }

    // Telugu Masa & Samvatsaram
    const masaInfo = getTeluguMasaAndYear(srJD, year);

    // Special Tithi flags
    const tithiNum = (tithiIdx % 15) + 1;
    const isPournami = tithiIdx === 14;
    const isAmavasya = tithiIdx === 29;
    const isEkadashi = tithiNum === 11;
    const isPradosham = tithiNum === 13;
    const isMasikShivaratri = tithiIdx === 28;
    const isSankashti = tithiIdx === 18;
    const isSankramanam = Math.floor(sunSiderealLon(srJD) / 30) !== Math.floor(sunSiderealLon(nextSrJD) / 30);

    // Paksha short Telugu date (e.g. చైత్ర శుద్ధ పాడ్యమి)
    const pakshaShortTe = tithiIdx < 15 ? 'శుద్ధ' : 'బహుళ';
    const teluguDateStr = `${masaInfo.masaTe} ${pakshaShortTe} ${TITHI_NAMES_TE[tithiIdx]}`;

    return {
      date: { year, month, day, weekday, iso: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}` },
      location: loc,
      weekdayTe: WEEKDAY_TE[weekday],
      weekdayEn: WEEKDAY_EN[weekday],
      weekdayHi: WEEKDAY_HI[weekday],
      teluguDateStr,
      ...masaInfo,
      pakshaTe, pakshaEn, pakshaHi,
      pakshaShortTe,
      tithi: {
        idx: tithiIdx,
        num: tithiNum,
        te: TITHI_NAMES_TE[tithiIdx],
        en: TITHI_NAMES_EN[tithiIdx],
        hi: TITHI_NAMES_HI[tithiIdx],
        endTime: tithiEndJD ? formatJDTime(tithiEndJD, tz, refYMD) : '—',
        nextTe: TITHI_NAMES_TE[nextTithiIdx],
        nextEn: TITHI_NAMES_EN[nextTithiIdx],
        endJD: tithiEndJD
      },
      nakshatra: {
        idx: nakIdx,
        pada: nakPada,
        te: NAKSHATRA_NAMES_TE[nakIdx],
        en: NAKSHATRA_NAMES_EN[nakIdx],
        hi: NAKSHATRA_NAMES_HI[nakIdx],
        endTime: nakEndJD ? formatJDTime(nakEndJD, tz, refYMD) : '—',
        nextTe: NAKSHATRA_NAMES_TE[nextNakIdx],
        nextEn: NAKSHATRA_NAMES_EN[nextNakIdx],
        endJD: nakEndJD
      },
      yoga: {
        idx: yogaIdx,
        te: YOGA_NAMES_TE[yogaIdx],
        en: YOGA_NAMES_EN[yogaIdx],
        endTime: yogaEndJD ? formatJDTime(yogaEndJD, tz, refYMD) : '—'
      },
      karana: {
        te: karana1.te,
        en: karana1.en,
        endTime: karanaEndJD ? formatJDTime(karanaEndJD, tz, refYMD) : '—',
        nextTe: karana2.te,
        nextEn: karana2.en
      },
      sunrise: sunriseJD ? formatJDTime(sunriseJD, tz) : '—',
      sunset: sunsetJD ? formatJDTime(sunsetJD, tz) : '—',
      moonrise: moonriseJD ? formatJDTime(moonriseJD, tz) : 'లేవు / None',
      moonset: moonsetJD ? formatJDTime(moonsetJD, tz) : 'లేవు / None',
      moonRashi: { idx: moonRashiIdx, te: RASHI_NAMES_TE[moonRashiIdx], en: RASHI_NAMES_EN[moonRashiIdx] },
      sunRashi: { idx: sunRashiIdx, te: RASHI_NAMES_TE[sunRashiIdx], en: RASHI_NAMES_EN[sunRashiIdx] },
      lagnaAtSunrise: { idx: lagnaSrIdx, te: RASHI_NAMES_TE[lagnaSrIdx], en: RASHI_NAMES_EN[lagnaSrIdx] },
      chandrashtamam: { idx: chandrashtamaIdx, te: RASHI_NAMES_TE[chandrashtamaIdx], en: RASHI_NAMES_EN[chandrashtamaIdx] },
      rahukalam: `${formatJDTime(rahu.start, tz)} – ${formatJDTime(rahu.end, tz)}`,
      yamagandam: `${formatJDTime(yama.start, tz)} – ${formatJDTime(yama.end, tz)}`,
      gulikakalam: `${formatJDTime(gulika.start, tz)} – ${formatJDTime(gulika.end, tz)}`,
      abhijit: `${formatJDTime(abhijit.start, tz)} – ${formatJDTime(abhijit.end, tz)}`,
      abhijitWednesdayNote: abhijit.isWednesday,
      durmuhurtham: durList.map((d) => `${formatJDTime(d.start, tz, refYMD)} – ${formatJDTime(d.end, tz, refYMD)}`),
      varjyam: varjyam ? `${formatJDTime(varjyam.start, tz, refYMD)} – ${formatJDTime(varjyam.end, tz, refYMD)}` : '—',
      amrita: amrita ? `${formatJDTime(amrita.start, tz, refYMD)} – ${formatJDTime(amrita.end, tz, refYMD)}` : '—',
      flags: {
        isPournami, isAmavasya, isEkadashi, isPradosham,
        isMasikShivaratri, isSankashti, isSankramanam
      },
      ayanamsha: lahiriAyanamsha(srJD),
      dayLengthHours: ((ssJD - srJD) * 24).toFixed(2)
    };
  }

  // ---------- Basic Ashtakoota (36-point) Compatibility Calculator ----------
  const NAK_TO_RASHI = [
    0, 0, 0, 1, 1, 1, 2, 3, 3,
    4, 4, 4, 5, 5, 6, 6, 7, 7,
    8, 8, 8, 9, 9, 10, 10, 11, 11
  ];
  const RASHI_VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3]; // 3=Brahmin..0=Shudra
  const RASHI_VASHYA = [0, 0, 1, 2, 3, 1, 1, 4, 1, 2, 1, 2];
  const NAK_GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0]; // 0=Deva,1=Manushya,2=Rakshasa
  const NAK_NADI = [0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2]; // 0=Adi,1=Madhya,2=Antya
  const NAK_YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
  const RASHI_LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4]; // 0=Sun,1=Moon,2=Mars,3=Merc,4=Jup,5=Ven,6=Sat
  const LORD_FRIEND = [
    [2, 1, 2, 1, 2, 0, 0], // Sun
    [2, 2, 1, 2, 1, 1, 1], // Moon
    [2, 2, 2, 0, 2, 1, 1], // Mars
    [2, 0, 1, 2, 1, 2, 1], // Merc
    [2, 2, 2, 0, 2, 0, 1], // Jup
    [0, 0, 1, 2, 1, 2, 2], // Ven
    [0, 0, 0, 2, 1, 2, 2]  // Sat
  ];

  function calculateCompatibility(brideNakIdx, groomNakIdx) {
    const bR = NAK_TO_RASHI[brideNakIdx];
    const gR = NAK_TO_RASHI[groomNakIdx];
    // 1. Varna (1)
    const varna = RASHI_VARNA[gR] >= RASHI_VARNA[bR] ? 1 : 0;
    // 2. Vashya (2)
    const vashya = RASHI_VASHYA[gR] === RASHI_VASHYA[bR] ? 2 : (Math.abs(RASHI_VASHYA[gR] - RASHI_VASHYA[bR]) === 1 ? 1 : 0.5);
    // 3. Tara (3)
    const t1 = ((groomNakIdx - brideNakIdx + 27) % 27) % 9;
    const t2 = ((brideNakIdx - groomNakIdx + 27) % 27) % 9;
    const badTara = [3, 5, 7];
    const tara = (!badTara.includes(t1) && !badTara.includes(t2)) ? 3 : (!badTara.includes(t1) || !badTara.includes(t2)) ? 1.5 : 0;
    // 4. Yoni (4)
    const yoni = NAK_YONI[brideNakIdx] === NAK_YONI[groomNakIdx] ? 4 : (Math.abs(NAK_YONI[brideNakIdx] - NAK_YONI[groomNakIdx]) % 3 === 0 ? 1 : 2);
    // 5. Graha Maitri (5)
    const fl = LORD_FRIEND[RASHI_LORD[bR]][RASHI_LORD[gR]] + LORD_FRIEND[RASHI_LORD[gR]][RASHI_LORD[bR]];
    const maitri = fl >= 4 ? 5 : fl === 3 ? 4 : fl === 2 ? 3 : fl === 1 ? 1 : 0;
    // 6. Gana (6)
    const g1 = NAK_GANA[brideNakIdx], g2 = NAK_GANA[groomNakIdx];
    const gana = g1 === g2 ? 6 : (g1 === 0 && g2 === 1) || (g1 === 1 && g2 === 0) ? 5 : (g1 === 0 && g2 === 2) || (g1 === 2 && g2 === 0) ? 1 : 0;
    // 7. Bhakoot (7)
    const dist = (gR - bR + 12) % 12;
    const badBhakoot = [1, 5, 7, 11]; // 2/12, 6/8
    const bhakoot = badBhakoot.includes(dist) ? 0 : 7;
    // 8. Nadi (8)
    const nadi = NAK_NADI[brideNakIdx] === NAK_NADI[groomNakIdx] ? 0 : 8;
    const total = varna + vashya + tara + yoni + maitri + gana + bhakoot + nadi;
    return {
      total,
      max: 36,
      brideRashi: RASHI_NAMES_TE[bR],
      groomRashi: RASHI_NAMES_TE[gR],
      kootas: [
        { name: 'వర్ణ (Varna)', score: varna, max: 1 },
        { name: 'వశ్య (Vashya)', score: vashya, max: 2 },
        { name: 'తార (Tara)', score: tara, max: 3 },
        { name: 'యోని (Yoni)', score: yoni, max: 4 },
        { name: 'గ్రహ మైత్రి (Maitri)', score: maitri, max: 5 },
        { name: 'గణ (Gana)', score: gana, max: 6 },
        { name: 'భకూట (Bhakoot)', score: bhakoot, max: 7 },
        { name: 'నాడి (Nadi)', score: nadi, max: 8 }
      ]
    };
  }

  global.PanchangEngine = {
    TITHI_NAMES_TE, TITHI_NAMES_EN, TITHI_NAMES_HI,
    NAKSHATRA_NAMES_TE, NAKSHATRA_NAMES_EN, NAKSHATRA_NAMES_HI,
    YOGA_NAMES_TE, YOGA_NAMES_EN,
    RASHI_NAMES_TE, RASHI_NAMES_EN, RASHI_NAMES_HI, RASHI_LORDS_TE,
    MASA_NAMES_TE, MASA_NAMES_EN, MASA_NAMES_HI,
    WEEKDAY_TE, WEEKDAY_EN, WEEKDAY_HI, WEEKDAY_SHORT_TE,
    SAMVATSARA_60_TE, SAMVATSARA_60_EN,
    calculateDayPanchangam,
    computePlanetaryPositions,
    computeSiderealLagna,
    calculateCompatibility,
    formatTime
  };
})(window);
