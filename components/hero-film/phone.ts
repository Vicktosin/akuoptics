/*
 * Phone mockup for the mobile hero, rebuilt from the real Aku Optics app at
 * phone size (dev.akuoptics.co.uk): the same top bar, page titles, buttons,
 * cards, status colours and mono labels. Four screens follow the typewriter
 * lines: busywork (Diary), paperwork (patient record), missed recalls (Recalls),
 * phone tag (Patient Queries). Patient details are sample data.
 * Plain HTML and CSS, loaded only on phones; everything moves with
 * transform and opacity, driven by the hero's clock.
 */

const I = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5M20 20v-4h-4"/>',
  left: '<path d="M14.5 6l-6 6 6 6"/>',
  right: '<path d="M9.5 6l6 6-6 6"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  users: '<circle cx="9" cy="9" r="3.5"/><path d="M3 19c.8-3.3 3.2-5 6-5s5.2 1.7 6 5M16 5.5a3.5 3.5 0 0 1 0 7M18 14.3c1.6.7 2.6 2.3 3 4.7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  book: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4M12 13v5M9.5 15.5h5"/>',
  steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
  glasses: '<circle cx="7" cy="14" r="3.5"/><circle cx="17" cy="14" r="3.5"/><path d="M10.5 14h3M3.5 14L5 7M20.5 14L19 7"/>',
  mail: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4 7l8 6 8-6"/>',
  sms: '<path d="M4 5h16v11H9l-5 4z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
};
const svg = (p: string, s = 18) =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

const topBar = (chip = '') =>
  `<div class="hfp-bar"><span class="hfp-sq">${svg(I.menu)}</span><span class="hfp-search">${
    chip ? `<span class="hfp-chip"><i>OT</i>Olivia Th…</span><span class="hfp-x">×</span>${svg(I.search, 16)}` : `${svg(I.search, 16)}Search patients, actio…`
  }</span><span class="hfp-sq">${svg(I.refresh)}</span><span class="hfp-me">AU</span></div>`;

const STATUS = [
  ['Booked', '#2f9e5c'],
  ['Confirmed', '#3b6fd4'],
  ['Arrived', '#d0402c'],
  ['Test ready', '#e57a1f'],
  ['Completed', '#8b55d6'],
];

// diary blocks: room column, start row (half-hours from 09:00), length, name, kind, status index
const APPTS: [number, number, number, string, string, number][] = [
  [0, 0, 1, 'Ruth Harris', 'Sight test', 4],
  [1, 0, 1, 'Daniel Cooper', 'CL check', 2],
  [0, 2, 1, 'Grace Turner', 'Collection', 1],
  [1, 3, 1, 'Emily Clarke', 'Child sight test', 0],
];

const diary =
  topBar() +
  '<div class="hfp-page">' +
  `<div class="hfp-dayhead"><span class="hfp-sq o">${svg(I.left)}</span><span class="hfp-sq o">${svg(I.right)}</span><span class="hfp-sq o">${svg(I.cal)}</span><div><h3>Today</h3><p><b class="hfp-n">4</b> appointments · Today</p></div></div>` +
  `<div class="hfp-btnrow"><span class="hfp-seg"><b>Day</b><span>Week</span><span>Month</span></span><span class="hfp-btn p hfp-bookbtn">${svg(I.plus, 16)} Book</span></div>` +
  `<div class="hfp-card hfp-legend"><span class="hfp-mono">Status</span>${STATUS.map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>` +
  '<div class="hfp-card hfp-grid"><div class="hfp-rooms"><span></span><span><i style="background:#3b6fd4"></i>Testroom 3<em>Optician</em></span><span><i style="background:#8b55d6"></i>Testroom 1<em>Optician</em></span></div>' +
  '<div class="hfp-slots">' +
  ['09:00', '', '10:00', '', '11:00', ''].map(t => `<div class="hfp-slot"><span>${t}</span></div>`).join('') +
  APPTS.map(
    ([r, s, l, n, k, st]) =>
      `<div class="hfp-appt" data-st="${st}" style="--c:${STATUS[st][1]};left:${r ? 'calc(50% + 26px)' : '56px'};top:${s * 46 + 3}px;height:${l * 46 - 6}px"><b>${n}</b><em>${k}</em></div>`,
  ).join('') +
  `<div class="hfp-appt hfp-new" style="--c:${STATUS[0][1]};left:56px;top:${4 * 46 + 3}px;height:40px"><b>Sophie Walker</b><em>New patient · sight test</em></div>` +
  '</div></div></div>';

const record =
  topBar('chip') +
  '<div class="hfp-page">' +
  '<div class="hfp-crumb">Patients › Olivia Thomas › <b>Overview</b></div>' +
  '<div class="hfp-card hfp-pt"><div class="hfp-pthead"><span class="hfp-av big">OT</span><div><h3>Olivia Thomas</h3><p><span class="hfp-mono">CX-58214</span><span class="hfp-pill ok">Active</span></p></div></div>' +
  `<div class="hfp-actions"><span class="hfp-btn o">${svg(I.edit, 16)} Edit patient</span><span class="hfp-btn o">${svg(I.book, 16)} Book appointment</span><span class="hfp-btn o hfp-exam">${svg(I.steth, 16)} Start eye exam</span><span class="hfp-btn p hfp-disp">${svg(I.glasses, 16)} Dispense</span></div>` +
  `<div class="hfp-links"><span>${svg(I.mail, 16)} Email</span><span>${svg(I.sms, 16)} SMS</span></div></div>` +
  '<div class="hfp-tabs2"><b>Overview</b><span>Clinical Record</span><span>Contact Lens</span></div>' +
  '<div class="hfp-card hfp-details"><h4>Patient details</h4><div class="hfp-dl">' +
  [
    ['Date of birth', '14/03/1988'],
    ['Age', '38'],
    ['Gender', 'female'],
    ['NHS number', '—'],
    ['Mobile 1', '07700 900412'],
    ['Last eye exam', '2 years ago'],
  ]
    .map(([k, v]) => `<div><span>${k}</span><b class="hfp-v">${v}</b></div>`)
    .join('') +
  '</div></div>' +
  `<div class="hfp-toast">${svg(I.check, 16)} Saved to Olivia’s record</div>` +
  '</div>';

const recalls =
  topBar() +
  '<div class="hfp-page">' +
  '<h2>Recalls</h2><p class="hfp-lead">Patient recall reminders, the messages they sent, and the intervals behind them.</p>' +
  `<span class="hfp-btn p">${svg(I.plus, 16)} New recall</span>` +
  '<div class="hfp-tabs2 u"><b>All Recalls</b><span>Reminders</span><span>Categories</span></div>' +
  '<div class="hfp-stats">' +
  [
    ['Due today', '3', 'due'],
    ['Overdue', '46', 'over'],
    ['Contacted (30 days)', '0', 'cont'],
    ['Booked (30 days)', '0', 'booked'],
  ]
    .map(([k, v, c]) => `<div class="hfp-card hfp-stat"><span class="hfp-mono">${k}</span><b data-k="${c}">${v}</b></div>`)
    .join('') +
  '</div>' +
  '<div class="hfp-card hfp-list"><div class="hfp-lh"><span>Patient</span><span>Type</span></div>' +
  [
    ['James Wilson', 'CX-30417', 'Eye examination'],
    ['Charlotte Evans', 'CX-22958', 'Contact lenses'],
    ['Harry Bennett', 'CX-41736', 'Eye examination'],
  ]
    .map(
      ([n, c, t]) =>
        `<div class="hfp-li"><span class="hfp-av">${n.split(' ').map(x => x[0]).join('')}</span><span class="hfp-who"><b>${n}</b><em class="hfp-mono">${c}</em></span><span class="hfp-type">${t}</span><span class="hfp-pill ok hfp-bk">Booked</span></div>`,
    )
    .join('') +
  '</div></div>';

const queries =
  topBar() +
  '<div class="hfp-page">' +
  '<h2>Patient Queries</h2><p class="hfp-lead">Questions from patients and external enquirers</p>' +
  `<span class="hfp-btn p">${svg(I.plus, 16)} New query</span>` +
  '<div class="hfp-tabs2 u"><b>All <i class="hfp-cnt">24</i></b><span>Open <i class="hfp-cnt hfp-open">3</i></span><span>Completed <i class="hfp-cnt hfp-done">21</i></span></div>' +
  '<div class="hfp-seg2"><b>Any source</b><span>Logged by staff</span><span>Website form</span></div>' +
  '<div class="hfp-card hfp-list hfp-q"><div class="hfp-lh"><span>Ref</span><span>Enquirer</span></div>' +
  '<div class="hfp-li hfp-qnew"><span class="hfp-mono hfp-ref">MH-0001256</span><span class="hfp-av">MH</span><span class="hfp-who"><b>Margaret Hughes</b><em>Can I move my eye test to next week?</em></span><span class="hfp-tag w">Website form</span></div>' +
  [
    ['MH-0001255', 'Ruth Harris', 'Are my new glasses ready?'],
    ['MH-0001254', 'Daniel Cooper', 'Contact lens reorder'],
    ['MH-0001253', 'Grace Turner', 'Repair for frame arm'],
  ]
    .map(
      ([r, n, q], i) =>
        `<div class="hfp-li hfp-qrow"><span class="hfp-mono hfp-ref">${r}</span><span class="hfp-av">${n.split(' ').map(x => x[0]).join('')}</span><span class="hfp-who"><b>${n}</b><em>${q}</em></span><span class="hfp-tag ${i === 0 ? 'hfp-flip' : 'done'}">${i === 0 ? 'Open' : 'Completed'}</span></div>`,
    )
    .join('') +
  '</div></div>';

const html =
  '<div class="hfp-shadow"></div><div class="hfp-tilt"><div class="hfp-rim"><i></i></div><div class="hfp-device"><div class="hfp-island"></div><div class="hfp-glass">' +
  '<div class="hfp-status"><b>10:24</b><span><i></i><i></i><i></i></span></div>' +
  [diary, record, recalls, queries].map(s => `<div class="hfp-scr"><div class="hfp-app">${s}</div></div>`).join('') +
  '</div></div>' +
  // the phone's body between front and back: two filler plates for the rounded
  // corners and the metal side rails, only shown while it spins
  '<div class="hfp-body"><i class="hfp-plate"></i><i class="hfp-plate"></i><i class="hfp-side"></i><i class="hfp-side"></i></div>' +
  // the back of the phone, seen while it spins in
  '<div class="hfp-back"><div class="hfp-cam"><i></i><i></i><i></i></div><img src="/aku/aku-icon-reversed.svg" alt="" width="392" height="328"></div>' +
  '</div>';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const out = (p: number) => 1 - Math.pow(1 - p, 3);
const back = (p: number) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
const seg = (t: number, t0: number, d: number, e = out) => e(clamp01((t - t0) / d));
const outQ = (p: number) => 1 - (1 - p) * (1 - p);

// Phone motion (hero clock, seconds). The buttons finish arriving at about 5.45s.
const SPIN_AT = 5.45, SPIN_LEN = 2.2; // the spin-in (slower, so the turns read clearly); the app screens start once it lands (ENTER in hero-film.tsx)
const LEAN_AT = 11, LEAN_EVERY = 12, LEAN_DEG = 8; // the occasional lean to the side

export function createPhone(box: HTMLElement) {
  box.innerHTML = html;
  const $$ = (s: string, r: ParentNode = box) => [...r.querySelectorAll<HTMLElement>(s)];
  const $ = (s: string, r: ParentNode = box) => r.querySelector<HTMLElement>(s)!;
  const tilt = $('.hfp-tilt'), shadow = $('.hfp-shadow'), rim = $('.hfp-rim i');
  const front = [$('.hfp-device'), $('.hfp-rim')], backFace = $('.hfp-back'), body = $('.hfp-body');
  const setO = (el: HTMLElement, v: string) => {
    if (el.style.opacity !== v) el.style.opacity = v;
  };
  const screens = $$('.hfp-scr');
  const [sD, sR, sC, sQ] = screens;
  const set = (el: HTMLElement, o: number, tf = '') => {
    el.style.opacity = String(o);
    el.style.transform = tf;
  };
  const text = (el: HTMLElement, v: string) => {
    if (el.textContent !== v) el.textContent = v;
  };
  // diary
  const appts = $$('.hfp-appt:not(.hfp-new)', sD), newAppt = $('.hfp-new', sD), bookBtn = $('.hfp-bookbtn', sD), dN = $('.hfp-n', sD);
  // record
  const ptCard = $('.hfp-pt', sR), vals = $$('.hfp-v', sR), exam = $('.hfp-exam', sR), toast = $('.hfp-toast', sR);
  // recalls
  const stats = $$('.hfp-stat', sC), statVal = (k: string) => $(`[data-k="${k}"]`, sC), rows = $$('.hfp-li', sC);
  // queries
  const qNew = $('.hfp-qnew', sQ), qRows = $$('.hfp-qrow', sQ), qFlip = $('.hfp-flip', sQ), qOpen = $('.hfp-open', sQ), qDone = $('.hfp-done', sQ);
  const press = (el: HTMLElement, t: number, at: number) => {
    const p = t > at && t < at + 0.35 ? Math.sin(((t - at) / 0.35) * Math.PI) : 0;
    el.style.transform = `scale(${1 - 0.08 * p})`;
    el.classList.toggle('hfp-pressed', p > 0.2);
  };

  /** T: hero clock. scr: which screen (0-3). since: seconds since it started. prev: the screen before it. */
  const apply = (T: number, scr: number, since: number, prev: number) => {
    // Entrance: as the buttons land, the phone rises while spinning fast from
    // its back, two and a half turns, and lands on its screen.
    const p = clamp01((T - SPIN_AT) / SPIN_LEN);
    const spin = -900 * (1 - outQ(p)); // starts gently, eases into the landing
    const rise = seg(T, SPIN_AT, SPIN_LEN, back);
    const landed = seg(T, SPIN_AT + SPIN_LEN, 0.6);
    // Then, every so often, a quick lean to the side and back upright.
    const w = T - LEAN_AT, lp = w >= 0 ? w % LEAN_EVERY : -1;
    let lean = 0;
    if (lp >= 0 && lp < 0.35) lean = -LEAN_DEG * out(lp / 0.35);
    else if (lp >= 0.35 && lp < 1.4) {
      const q = (lp - 0.35) / 1.05;
      lean = -LEAN_DEG * Math.exp(-4 * q) * Math.cos(q * Math.PI * 1.5);
    }
    const bob = 4 * Math.sin(T * 1.1) * landed;
    tilt.style.opacity = T >= SPIN_AT ? '1' : '0';
    tilt.style.transform = `translateY(${(1 - rise) * 260 + bob}px) scale(${0.86 + 0.14 * out(p)}) rotateZ(${lean}deg) rotateY(${spin}deg)`;
    // Show only the face turned towards the viewer. backface-visibility alone is
    // not enough on phones: the screen's own layers (status bar, app screens)
    // escape it and show through the back.
    const faceO = String(seg(T, SPIN_AT, 0.2));
    const facing = Math.cos((spin * Math.PI) / 180) >= 0;
    front.forEach(f => setO(f, facing ? faceO : '0'));
    setO(backFace, facing ? '0' : faceO);
    const spinning = p < 1 ? 'visible' : 'hidden';
    if (body.style.visibility !== spinning) body.style.visibility = spinning;
    shadow.style.opacity = String(out(p) * (0.85 + 0.15 * Math.sin(T * 1.1)));
    rim.style.transform = `rotate(${T * 40}deg)`;

    // screen change: the new screen slides in, the old one slides out
    const sw = seg(since, 0, 0.5);
    screens.forEach((s, i) => {
      const showing = i === scr || (i === prev && sw < 1);
      // the first screen is already on the phone as it lands; later ones slide in
      if (i === scr) set(s, 1, prev < 0 ? '' : `translateX(${(1 - sw) * 100}%)`);
      else if (i === prev) set(s, 1 - sw * 0.6, `translateX(${-sw * 35}%)`);
      s.style.visibility = showing ? 'visible' : 'hidden';
    });

    const t = since;
    if (scr === 0) {
      appts.forEach((a, i) => {
        const o = seg(t, 0.2 + i * 0.12, 0.4);
        set(a, o, `translateY(${(1 - o) * 14}px)`);
      });
      // a patient arrives: their block turns red (Arrived)
      appts[0].style.setProperty('--c', t > 2.0 ? '#d0402c' : '#e57a1f');
      press(bookBtn, t, 0.9);
      const n = seg(t, 1.25, 0.5, back);
      set(newAppt, clamp01(n * 2), `scale(${0.6 + 0.4 * n})`);
      text(dN, t > 1.3 ? '5' : '4');
    } else if (scr === 1) {
      const c = seg(t, 0.1, 0.5);
      set(ptCard, c, `translateY(${(1 - c) * 16}px)`);
      vals.forEach((v, i) => set(v, seg(t, 0.6 + i * 0.12, 0.3)));
      press(exam, t, 1.5);
      const ts = seg(t, 2.0, 0.45, back);
      set(toast, clamp01(ts * 2), `translateY(${(1 - ts) * 30}px)`);
    } else if (scr === 2) {
      stats.forEach((s, i) => {
        const o = seg(t, 0.15 + i * 0.08, 0.4);
        set(s, o, `translateY(${(1 - o) * 12}px)`);
      });
      const k = clamp01((t - 0.8) / 1.6);
      text(statVal('over'), String(Math.round(46 - 12 * k)));
      text(statVal('cont'), String(Math.round(28 * k)));
      text(statVal('booked'), String(Math.round(12 * clamp01((t - 1.1) / 1.6))));
      rows.forEach((r, i) => {
        const o = seg(t, 0.4 + i * 0.12, 0.4);
        set(r, o, `translateY(${(1 - o) * 12}px)`);
        const b = $('.hfp-bk', r), f = seg(t, 1.3 + i * 0.35, 0.35, back);
        set(b, clamp01(f * 2), `scale(${0.5 + 0.5 * f})`);
        $('.hfp-type', r).style.opacity = String(1 - clamp01(f * 2));
      });
    } else {
      const n = seg(t, 0.5, 0.5, back);
      set(qNew, clamp01(n * 2), `translateX(${(1 - n) * 110}%)`);
      qRows.forEach((r, i) => {
        const o = seg(t, 0.15 + i * 0.1, 0.35);
        set(r, o, `translateY(${(1 - o) * 10 + seg(t, 0.5, 0.5) * 0}px)`);
      });
      const done = t > 1.8;
      text(qFlip, done ? 'Completed' : 'Open');
      qFlip.classList.toggle('done', done);
      qFlip.style.transform = `scale(${1 + 0.15 * Math.max(0, Math.sin(clamp01((t - 1.8) / 0.35) * Math.PI))})`;
      text(qOpen, t > 0.6 ? (done ? '3' : '4') : '3');
      text(qDone, done ? '22' : '21');
    }
  };

  return {
    apply,
    destroy() {
      box.innerHTML = '';
    },
  };
}
