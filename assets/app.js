/* ===== أدوات صغيرة ===== */
const S = window.SITE;
const AR = "٠١٢٣٤٥٦٧٨٩";
const ar = n => String(n).replace(/[0-9]/g, d => AR[+d]);
const MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const fmtDate = iso => { const d = new Date(iso + "T00:00:00"); return ar(d.getDate()) + " " + MONTHS[d.getMonth()] + " " + ar(d.getFullYear()); };
const qs = new URLSearchParams(location.search);
const grade = id => S.grades.find(g => g.id === id) || { name: "" };
const program = id => (S.programs || []).find(p => p.id === id) || { name: "" };
const section = id => S.sections.find(s => s.id === id) || { name: "" };
const TYPE = { pdf: "PDF", pptx: "بوربوينت", mp4: "فيديو", docx: "Word", xlsx: "Excel", zip: "ملف مضغوط", png: "صورة" };
const ext = l => l.pages ? ar(l.pages) + " صفحة" : l.slides ? ar(l.slides) + " سلايد" : l.duration ? l.duration : TYPE[l.type] || "";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const IC = {
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
  pptx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>',
  mp4: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>',
  notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 8h5M8 12h7M8 16h5"/></svg>',
  files: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  exams: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M9 12l2 2 4-4"/></svg>',
  answers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h6M8 11h6M8 15h4"/><path d="M18 16l2 2 3-3" transform="translate(-2 -2)"/></svg>',
  videos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 11L12 15.5 16.5 11"/><path d="M5 19h14"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9.5 20v-6h5v6"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h11a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M10.5 17.5h3"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="#e8cd7c" stroke-width="1.6" stroke-linejoin="round"><path d="M13.5 2.5L5 13.5h5.5L9.5 21.5 18.5 10h-5.5z"/></svg>'
};

const lessonHref = l => "lesson.html?id=" + encodeURIComponent(l.id);
const rowHTML = l => `
  <a class="row" href="${lessonHref(l)}">
    <span class="ic">${IC[l.type] || IC.notes}</span>
    <span class="bd">
      <span class="t">${esc(l.title)}</span>
      <span class="m"><span class="badge b-${l.section}">${section(l.section).name}</span><span class="mt">${esc(grade(l.grade).name)}</span></span>
      <span class="u">${esc(l.unit)} · ${ext(l)}</span>
    </span>
  </a>`;

const byDate = (a, b) => a.date < b.date ? 1 : -1;

/* ===== الرئيسية ===== */
function renderHome() {
    document.getElementById("gradeList").innerHTML = S.grades.map(g => `
    <a class="gcard" href="grade.html?g=${g.id}">
      <span class="gnum">${ar(S.grades.indexOf(g) + 1)}</span>
      <span>
        <span class="t">${esc(g.name)}</span>
        <span class="m">${esc(g.note)}</span>
      </span>
      <span class="go">${IC.arrow}</span>
    </a>`).join("");

  document.getElementById("tiles").innerHTML = S.sections.map(s => `
    <a class="tile s-${s.id}" href="search.html?s=${s.id}">
      <span class="ic">${IC[s.id]}</span>
      <span class="lb">${s.name}</span>
    </a>`).join("");

  const latest = document.getElementById("latest");
  if (latest) latest.innerHTML = S.lessons.length
    ? S.lessons.slice().sort(byDate).slice(0, 5).map(rowHTML).join("")
    : `<div class="empty">مفيش ملفات مضافة لسه.<br><b>أول المذكرات هتنزل هنا قريب إن شاء الله.</b></div>`;
}

/* ===== صفحة الصف ===== */
function renderGrade() {
  const gid = qs.get("g") || "g3";
  const pid = qs.get("p") || "";
  const g = grade(gid);
  const pr = program(pid);
  const active = qs.get("s") || "all";
  document.title = g.name + (pr.name ? " — " + pr.name : "") + " — " + S.brand;
  document.getElementById("gtitle").textContent = g.name;
  document.getElementById("gsub").textContent = pr.name || g.note;

  const chipsEl = document.getElementById("chips");
  const unitsEl = document.getElementById("units");

  /* من غير تخصص: نعرض التخصصات الأول */
  if (!pid) {
    chipsEl.innerHTML = "";
    unitsEl.innerHTML = `
      <section class="sect">
        <div class="sect-head"><h2>اختار التخصص</h2></div>
        <div class="grades">${(S.programs || []).map((p, i) => {
          const n = S.lessons.filter(l => l.grade === gid && l.program === p.id).length;
          return `<a class="gcard" href="grade.html?g=${gid}&p=${p.id}">
            <span class="gnum">${ar(i + 1)}</span>
            <span>
              <span class="t">${esc(p.name)}</span>
              <span class="m">${esc(p.note || "")}${p.note ? " · " : ""}${n ? ar(n) + " ملف" : "هيتضاف قريب"}</span>
            </span>
            <span class="go">${IC.arrow}</span>
          </a>`;
        }).join("")}</div>
      </section>`;
    return;
  }

  const list = S.lessons.filter(l => l.grade === gid && l.program === pid);

  const tabs = `<div class="progtabs">` + (S.programs || []).map(p => {
    const n = S.lessons.filter(l => l.grade === gid && l.program === p.id).length;
    const href = `grade.html?g=${gid}&p=${p.id}` + (active !== "all" ? "&s=" + active : "");
    return `<a class="pt${p.id === pid ? " on" : ""}" href="${href}">${esc(p.name)}${n ? "" : `<span class="soon">قريبًا</span>`}</a>`;
  }).join("") + `<a class="pt all" href="grade.html?g=${gid}">كل التخصصات</a></div>`;

  const chips = [{ id: "all", name: "الكل" }]
    .concat(S.sections.map(s => ({ id: s.id, name: s.name })));
  chipsEl.innerHTML = chips.map(c => `
    <a class="chip ${c.id === active ? "on" : ""}" href="grade.html?g=${gid}&p=${pid}${c.id === "all" ? "" : "&s=" + c.id}">
      ${c.name}
    </a>`).join("");

  const shown = active === "all" ? list : list.filter(l => l.section === active);
  const units = [...new Set(shown.map(l => l.unit))];
  unitsEl.innerHTML = tabs + (units.map(u => {
    const items = shown.filter(l => l.unit === u).sort(byDate);
    return `<section class="unit">
      <div class="unit-h"><span class="u">${esc(u)}</span><span class="n">${ar(items.length)}</span><span class="rule"></span></div>
      <div class="rows">${items.map(rowHTML).join("")}</div>
    </section>`;
  }).join("") || `<div class="empty">مفيش ملفات في التخصص ده لسه.<br><b>هتتضاف قريب إن شاء الله.</b></div>`);
}

/* مشغل فيديو الوحدة: على صفحة الفيديو نفسه، وعلى صفحة ملف الوحدة */
function playerHTML(l) {
  const v = l.type === "mp4" ? l : S.lessons.find(x => x.type === "mp4" && x.grade === l.grade && x.unit === l.unit && x.file);
  if (!v || !v.file) return "";
  return `
    <div class="vid">
      <div class="vid-h">${IC.mp4}<span>فيديو شرح الوحدة</span>${v.duration ? `<span class="vid-t">${v.duration}</span>` : ""}</div>
      <video controls preload="metadata" playsinline src="${v.file}"></video>
      ${l.type === "mp4" ? "" : `<a class="vid-link" href="${lessonHref(v)}">صفحة الفيديو</a>`}
    </div>`;
}

/* ===== صفحة الدرس ===== */
function renderLesson() {
  const l = S.lessons.find(x => x.id === qs.get("id"));
  if (!l) {
    document.getElementById("sheet").innerHTML = `<div class="empty">الملف ده لسه مش متاح.<br><b>الملفات هتتضاف قريب إن شاء الله.</b></div>`;
    const rel0 = document.getElementById("related"); if (rel0) rel0.parentElement.style.display = "none";
    return;
  }
  document.title = l.title + " — " + S.brand;
  document.getElementById("crumbs").innerHTML = `
    <a href="index.html">الرئيسية</a><span class="sep">/</span>
    <a href="grade.html?g=${l.grade}">${esc(grade(l.grade).name)}</a><span class="sep">/</span>
    <a href="grade.html?g=${l.grade}&p=${l.program}">${esc(program(l.program).name)}</a><span class="sep">/</span>
    <span>${esc(l.unit)}</span>`;
  document.getElementById("sheet").innerHTML = `
    <div class="tags">
      <span class="badge b-${l.section}">${section(l.section).name}</span>
      <span class="badge b-${l.section}">${TYPE[l.type] || "ملف"}</span>
    </div>
    <h1>${esc(l.title)}</h1>
    <p class="lead">${esc(l.desc)}</p>
    <dl class="meta">
      <div><dt>الصف</dt><dd>${esc(grade(l.grade).name)}</dd></div>
      <div><dt>الوحدة</dt><dd>${esc(l.unit)}</dd></div>
      <div><dt>${l.slides ? "عدد السلايدات" : l.duration ? "المدة" : "عدد الصفحات"}</dt><dd>${l.slides ? ar(l.slides) : l.duration ? l.duration : ar(l.pages)}</dd></div>
      <div><dt>الحجم</dt><dd>${esc(l.size || "—")}</dd></div>
      <div><dt>تاريخ الإضافة</dt><dd>${fmtDate(l.date)}</dd></div>
      <div><dt>الصيغة</dt><dd>${TYPE[l.type] || "—"}</dd></div>
    </dl>
    <div class="actions">
      ${l.file
        ? `<a class="btn btn-primary" href="${l.file}" download>${IC.download} ${l.type === "mp4" ? "تحميل الفيديو" : "تحميل الملف"}</a>
           <a class="btn btn-ghost" href="${l.file}" target="_blank" rel="noopener">${IC.open} فتح في تاب جديد</a>`
        : `<span class="btn btn-ghost" aria-disabled="true">الملف هيتضاف قريب</span>`}
    </div>
    ${playerHTML(l)}
    <div class="credit"><span class="stamp">إعداد ${esc(S.teacher)}</span><span>— ${esc(S.brand)}</span></div>`;

  const rel = S.lessons.filter(x => x.id !== l.id && (x.unit === l.unit || x.section === l.section)).slice(0, 4);
  document.getElementById("related").innerHTML = rel.map(rowHTML).join("");
}

/* ===== البحث ===== */
const norm = s => String(s).toLowerCase()
  .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[ًٌٍَُِّْـ]/g, "").trim();

function renderSearch() {
  const q = (qs.get("q") || "").trim();
  const sFilter = qs.get("s") || "all";
  const gFilter = qs.get("g") || "all";
  const pFilter = qs.get("p") || "all";
  const box = document.getElementById("q");
  box.value = q;

  let hits = S.lessons.filter(l => {
    if (sFilter !== "all" && l.section !== sFilter) return false;
    if (gFilter !== "all" && l.grade !== gFilter) return false;
    if (pFilter !== "all" && l.program !== pFilter) return false;
    if (!q) return true;
    const hay = norm([l.title, l.desc, l.unit, grade(l.grade).name, section(l.section).name, (l.tags || []).join(" ")].join(" "));
    return norm(q).split(/\s+/).every(w => hay.includes(w));
  }).sort(byDate);

  const chips = [{ id: "all", name: "الكل" }].concat(S.sections.map(s => ({ id: s.id, name: s.name })));
    document.getElementById("schips").innerHTML = chips.map(c => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (qs.get("g")) p.set("g", qs.get("g"));
    if (qs.get("p")) p.set("p", qs.get("p"));
    if (c.id !== "all") p.set("s", c.id);
    return `<a class="chip ${c.id === sFilter ? "on" : ""}" href="search.html?${p.toString()}">${c.name}</a>`;
  }).join("");

  document.getElementById("scount").textContent = !S.lessons.length
    ? "مفيش ملفات في الموقع لسه"
    : q ? ar(hits.length) + " نتيجة عن «" + q + "»" : ar(hits.length) + " ملف في الموقع";

  const MAP = { "ا": "[اأإآ]", "ه": "[هة]", "ي": "[يى]", "و": "[وؤ]", "ى": "[ىي]" };
  const hl = t => {
    if (!q) return esc(t);
    let out = esc(t);
    norm(q).split(/\s+/).filter(Boolean).forEach(w => {
      const pat = [...w].map(ch => MAP[ch] || ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("");
      out = out.replace(new RegExp("(" + pat + ")", "gi"), "<mark>$1</mark>");
    });
    return out;
  };
  document.getElementById("sres").innerHTML = !S.lessons.length
    ? `<div class="empty">مفيش ملفات في الموقع لسه.<br><b>هتتضاف قريب إن شاء الله.</b></div>`
    : hits.length ? hits.map(l => `
    <a class="row" href="${lessonHref(l)}">
      <span class="ic">${IC[l.type] || IC.notes}</span>
      <span class="bd">
        <span class="t">${hl(l.title)}</span>
        <span class="m"><span class="badge b-${l.section}">${section(l.section).name}</span>
          <span>${esc(grade(l.grade).name)}</span><span class="dot"></span><span>${esc(program(l.program).name)}</span><span class="dot"></span><span>${hl(l.unit)}</span><span class="dot"></span><span>${ext(l)}</span></span>
      </span>
    </a>`).join("")
    : `<div class="empty">مفيش نتيجة لـ «${esc(q)}».<br><b>جرّب كلمة أقصر</b> زي «إضاءة» أو «امتحان».</div>`;
}

/* ===== تشغيل ===== */
const page = document.body.dataset.page;
document.querySelectorAll(".tabbar a").forEach(a => { if (a.dataset.tab === page) a.classList.add("on"); });
if (page === "home") renderHome();
if (page === "grade") renderGrade();
if (page === "lesson") renderLesson();
if (page === "search") renderSearch();
