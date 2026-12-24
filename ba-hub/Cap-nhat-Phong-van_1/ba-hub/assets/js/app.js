/* BA Hub – ứng dụng một trang, đọc bài học từ content/manifest.json */
(() => {
  "use strict";

  const CHECK_EVERY_MS = 90 * 1000; // tự kiểm tra bài mới mỗi 90 giây
  const TYPE_LABEL = { "ly-thuyet": "Lý thuyết", "thuc-hanh": "Thực hành" };
  const STAGES = [
    { n: 1, name: "Cơ bản", desc: "Vai trò BA, BABOK, Agile/Scrum, thu thập và viết yêu cầu, BPMN, use case, tài liệu BRD/SRS, tool nền tảng." },
    { n: 2, name: "Trung cấp", desc: "AS-IS/TO-BE, gap analysis, ưu tiên hóa, UML activity/sequence, ERD, API và Postman, UAT và test case." },
    { n: 3, name: "Nâng cao", desc: "Phân tích dữ liệu và BI, tích hợp hệ thống, kiến trúc giải pháp, quản lý thay đổi, đo lường giá trị." },
    { n: 4, name: "Chuyên gia", desc: "Enterprise analysis, business architecture, product thinking, dẫn dắt nhóm BA và chứng chỉ quốc tế." },
  ];

  const state = { manifest: null, sources: [], srcMap: {}, cache: new Map(), mermaidReady: null };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const app = $("#app");

  /* ---------- tiện ích ---------- */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fold = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const slug = (s) => fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* bộ nhớ trình duyệt không khả dụng */ } },
  };
  const done = new Set(store.get("bahub:done", []));
  const saveDone = () => store.set("bahub:done", [...done]);
  async function getText(url) {
    const r = await fetch(url + (url.includes("?") ? "&" : "?") + "t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    return r.text();
  }
  const getJSON = async (url) => JSON.parse(await getText(url));
  const stripFront = (t) => t.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
  const lessons = () => (state.manifest ? state.manifest.lessons : []);
  const codeKey = (s) => fold(s).replace(/[^a-z0-9]/g, ""); // "LT-14", "lt 14", "lt14" -> "lt14"
  const byCode = (q) => { const k = codeKey(q); return k ? lessons().find((l) => codeKey(l.id) === k) : null; };
  const codeLabel = (id) => String(id).toUpperCase();
  const interviews = () => (state.manifest && state.manifest.interviews) || [];
  const pvById = (id) => interviews().find((x) => x.id === id);
  const pvByCode = (q) => { const k = codeKey(q); return k ? interviews().find((x) => codeKey(x.id) === k) : null; };
  const byId = (id) => lessons().find((l) => l.id === id);
  const uniq = (arr) => [...new Set(arr)];
  function toast(msg, action) {
    const t = $("#toast");
    t.innerHTML = `<span>${esc(msg)}</span>`;
    if (action) {
      const b = document.createElement("button");
      b.textContent = action.label;
      b.onclick = () => { t.hidden = true; action.run(); };
      t.appendChild(b);
    }
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => (t.hidden = true), action ? 12000 : 3500);
  }
  const ICON_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.24 4.24-1.41 1.41-4.24-4.24A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"/></svg>';

  /* ---------- dữ liệu ---------- */
  async function loadData() {
    const [m, s] = await Promise.all([getJSON("content/manifest.json"), getJSON("content/sources.json")]);
    state.manifest = m;
    state.sources = s.sources || [];
    state.srcMap = Object.fromEntries(state.sources.map((x) => [x.code, x]));
    $("#buildInfo").textContent = `${m.count} bài · cập nhật ${new Date(m.generatedAt).toLocaleString("vi-VN")}`;
  }
  async function checkForUpdates() {
    try {
      const m = await getJSON("content/manifest.json");
      if (!state.manifest || m.generatedAt === state.manifest.generatedAt) return;
      const oldIds = new Set(lessons().map((l) => l.id));
      const added = m.lessons.filter((l) => !oldIds.has(l.id));
      const changed = m.lessons.filter((l) => { const o = byId(l.id); return o && o.updated !== l.updated; });
      state.manifest = m;
      state.cache.clear();
      $("#buildInfo").textContent = `${m.count} bài · cập nhật ${new Date(m.generatedAt).toLocaleString("vi-VN")}`;
      const route = parseRoute();
      if (route.path !== "soan-bai" && route.path !== "phong-van") render(); // không làm gián đoạn lúc đang soạn bài hay luyện phỏng vấn
      if (added.length) toast(`Có ${added.length} bài mới: ${added[0].title}${added.length > 1 ? "…" : ""}`, { label: "Xem", run: () => (location.hash = `#/bai/${added[0].id}`) });
      else if (changed.length) toast(`Đã cập nhật ${changed.length} bài học.`);
    } catch { /* mất mạng tạm thời, bỏ qua */ }
  }

  /* ---------- markdown ---------- */
  function mdToHtml(md) {
    const html = window.DOMPurify.sanitize(window.marked.parse(md, { gfm: true, breaks: false }), { ADD_ATTR: ["target"] });
    // đổi [[MÃ]] thành nhãn nguồn, bỏ qua chữ nằm trong code
    const tpl = document.createElement("template");
    tpl.innerHTML = html;
    const walker = document.createTreeWalker(tpl.content, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (walker.nextNode()) { const n = walker.currentNode; if (/\[\[[^\]]+\]\]/.test(n.nodeValue) && !n.parentElement?.closest("code, pre")) hits.push(n); }
    hits.forEach((n) => {
      const frag = document.createDocumentFragment();
      n.nodeValue.split(/(\[\[[A-Za-z0-9—\-]+\]\])/).forEach((part) => {
        const m = part.match(/^\[\[(.+)\]\]$/);
        if (!m) { if (part) frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement("span"); s.className = "srcref"; s.title = state.srcMap[m[1]]?.name || m[1]; s.textContent = m[1];
        frag.appendChild(s);
      });
      n.replaceWith(frag);
    });
    return tpl.innerHTML;
  }
  function enhance(root, lessonId) {
    // tiêu đề có id để làm mục lục
    const seen = {};
    $$("h2, h3", root).forEach((h) => { let id = slug(h.textContent) || "muc"; if (seen[id]) id += "-" + ++seen[id]; else seen[id] = 1; h.id = id; });
    // khung ghi chú: > [!NOTE] / [!TIP] / [!WARNING] / [!SOURCE]
    const kinds = { NOTE: ["Ghi nhớ", ""], TIP: ["Mẹo", ""], WARNING: ["Lưu ý", "callout--warn"], SOURCE: ["Nguồn gốc", "callout--src"], EXAMPLE: ["Ví dụ", ""] };
    $$("blockquote", root).forEach((bq) => {
      const p = bq.querySelector("p"); if (!p) return;
      const m = p.innerHTML.match(/^\s*\[!(NOTE|TIP|WARNING|SOURCE|EXAMPLE)\]\s*(<br>)?/);
      if (!m) return;
      const [title, cls] = kinds[m[1]];
      p.innerHTML = p.innerHTML.slice(m[0].length);
      bq.classList.add("callout"); if (cls) bq.classList.add(cls);
      const t = document.createElement("span"); t.className = "callout__title"; t.textContent = title;
      bq.prepend(t);
    });
    // liên kết ngoài mở tab mới
    $$("a[href^='http']", root).forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
    // checklist bài tập: lưu trạng thái
    const key = lessonId ? `bahub:tasks:${lessonId}` : null;
    const saved = key ? store.get(key, {}) : {};
    $$("li > input[type=checkbox]", root).forEach((cb, i) => {
      cb.disabled = !key; cb.closest("li").classList.add("task");
      if (key) { cb.checked = !!saved[i]; cb.addEventListener("change", () => { saved[i] = cb.checked; store.set(key, saved); }); }
    });
    // sơ đồ mermaid
    const blocks = $$("pre > code.language-mermaid", root);
    if (blocks.length) {
      const nodes = blocks.map((code) => { const d = document.createElement("div"); d.className = "mermaid"; d.dataset.state = "loading"; d.textContent = code.textContent; code.parentElement.replaceWith(d); return d; });
      renderMermaid(nodes);
    }
  }
  function loadMermaid() {
    if (!state.mermaidReady) {
      state.mermaidReady = new Promise((ok, fail) => {
        const s = document.createElement("script"); s.src = "assets/vendor/mermaid.min.js"; s.async = true;
        s.onload = () => {
          window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "base", fontFamily: "Be Vietnam Pro, Arial, sans-serif",
            themeVariables: { primaryColor: "#e3f1df", primaryBorderColor: "#108a00", primaryTextColor: "#001e00", lineColor: "#2f3d2c", secondaryColor: "#fff7e6", tertiaryColor: "#f7faf6", fontSize: "15px" } });
          ok(window.mermaid);
        };
        s.onerror = fail; document.head.appendChild(s);
      });
    }
    return state.mermaidReady;
  }
  async function renderMermaid(nodes) {
    try { const m = await loadMermaid(); nodes.forEach((n) => delete n.dataset.state); await m.run({ nodes }); }
    catch (e) { nodes.forEach((n) => { n.textContent = "Không vẽ được sơ đồ: " + (e.message || e); }); }
  }

  /* ---------- router ---------- */
  function parseRoute() {
    const h = location.hash.replace(/^#\/?/, "");
    const [p, qs] = h.split("?");
    const parts = p.split("/").filter(Boolean);
    return { path: parts[0] || "", arg: parts[1] ? decodeURIComponent(parts[1]) : "", sub: parts[2] || "", q: new URLSearchParams(qs || "") };
  }
  function setNav(key) { $$(".mainnav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === key)); }
  async function render() {
    const r = parseRoute();
    $(".mainnav").classList.remove("open");
    try {
      if (!state.manifest) await loadData();
      switch (r.path) {
        case "": setNav(""); viewHome(); break;
        case "bai-hoc": setNav(r.q.get("type") || ""); viewList(r.q); break;
        case "bai": await viewLesson(r.arg); break;
        case "lo-trinh": setNav("lo-trinh"); viewRoadmap(); break;
        case "nguon": setNav("nguon"); viewSources(); break;
        case "soan-bai": setNav(""); viewEditor(); break;
        case "huong-dan": setNav(""); await viewGuide(); break;
        case "phong-van": setNav("phong-van");
          if (!r.arg) viewInterviewHome(r.q);
          else if (r.sub === "luyen") await viewPractice(r.arg, r.q);
          else await viewInterviewSet(r.arg, r.q);
          break;
        default: app.innerHTML = `<div class="wrap empty"><h2>Không tìm thấy trang</h2><a class="btn" href="#/">Về trang chủ</a></div>`;
      }
    } catch (e) {
      app.innerHTML = `<div class="wrap page"><h1>Chưa tải được dữ liệu</h1><div class="notice">${esc(e.message)}</div>
        <p class="lead">Nếu bạn đang mở file trực tiếp trên máy (đường dẫn bắt đầu bằng <code>file://</code>), trình duyệt sẽ chặn việc đọc bài học. Hãy chạy một máy chủ nhỏ trong thư mục web, ví dụ <code>python -m http.server 8000</code>, rồi mở <code>http://localhost:8000</code>. Xem thêm ở README.</p></div>`;
    }
  }

  /* ---------- thẻ bài học ---------- */
  const typeBadge = (t) => `<span class="badge ${t === "ly-thuyet" ? "badge--lt" : "badge--th"}">${TYPE_LABEL[t]}</span>`;
  const srcChips = (arr) => arr.map((c) => `<span class="chip chip--src" title="${esc(state.srcMap[c]?.name || "")}">${esc(c)}</span>`).join("");
  const toolChips = (arr) => arr.map((t) => `<span class="chip chip--tool">${esc(t)}</span>`).join("");
  function lessonCard(l) {
    return `<a class="lcard" href="#/bai/${esc(l.id)}">
      <div class="lcard__top">${typeBadge(l.type)}<span class="code">${esc(codeLabel(l.id))}</span><span>Giai đoạn ${l.stage} · ${esc(l.level)} · ${esc(l.duration)}</span><span>· ${esc(l.topic)}</span></div>
      <div class="lcard__title">${esc(l.title)}</div>
      <p class="lcard__sum">${esc(l.summary)}</p>
      <div class="chips">${l.tags.filter((t) => !l.tools.some((x) => x.toLowerCase() === t.toLowerCase())).slice(0, 5).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}${toolChips(l.tools)}</div>
      <div class="lcard__foot"><span>Nguồn:</span><span class="chips">${srcChips(l.sources)}</span>${done.has(l.id) ? '<span class="done-mark">✓ Đã học</span>' : ""}<span style="margin-left:auto">Cập nhật ${esc(l.updated)}</span></div>
    </a>`;
  }

  /* ---------- trang chủ ---------- */
  function viewHome() {
    const all = lessons();
    const lt = all.filter((l) => l.type === "ly-thuyet"), th = all.filter((l) => l.type === "thuc-hanh");
    const topics = {};
    all.forEach((l) => { (topics[l.topic] ||= []).push(l); });
    const cats = Object.entries(topics).sort((a, b) => b[1].length - a[1].length).slice(0, 8);
    const tools = uniq(all.flatMap((l) => l.tools));
    const latest = [...all].sort((a, b) => b.updated.localeCompare(a.updated) || a.order - b.order).slice(0, 4);
    const s1 = all.filter((l) => l.stage === 1), s1done = s1.filter((l) => done.has(l.id)).length;
    app.innerHTML = `
    <section class="hero"><div class="wrap hero__grid">
      <div>
        <h1>Học <em>Business Analyst</em> từ nguồn chuẩn, bằng tiếng Việt.</h1>
        <p class="lead">Mỗi bài được viết lại từ BABOK, Scrum Guide, ISO, OMG và tài liệu chính thức của tool. Học lý thuyết, xem cấu trúc tài liệu chuẩn, rồi tự tay làm trên tool thật.</p>
        <form class="bigsearch" id="bigSearch">
          <div class="bigsearch__tabs" role="tablist">
            <button type="button" class="on" data-type="">Tất cả</button>
            <button type="button" data-type="ly-thuyet">Lý thuyết</button>
            <button type="button" data-type="thuc-hanh">Thực hành</button>
          </div>
          <div class="bigsearch__row"><input name="q" placeholder="Bạn muốn học gì? Ví dụ: viết SRS, vẽ BPMN trên draw.io" aria-label="Tìm bài học" /><button class="btn" type="submit">Tìm</button></div>
        </form>
        <div class="hero__stats"><div><b>${lt.length}</b>bài lý thuyết</div><div><b>${th.length}</b>bài thực hành</div><div><b>${tools.length}</b>công cụ</div><div><b>${s1done}/${s1.length}</b>bạn đã học (GĐ 1)</div></div>
      </div>
      <div class="hero__art" aria-hidden="true">
        <div class="art-blob"></div>
        <div class="art-card art-card--a"><span class="badge badge--lt">Lý thuyết</span><h5>Cấu trúc SRS theo ISO/IEC/IEEE 29148</h5><div class="mini">Giai đoạn 1 · 50 phút</div></div>
        <div class="art-card art-card--b"><span class="badge badge--th">Thực hành</span><h5>Vẽ quy trình mở tài khoản eKYC</h5><div class="flowmini"><i class="ev"></i><i class="ar"></i><i class="tk">Nhập CCCD</i><i class="ar"></i><i class="gw"></i><i class="ar"></i><i class="ev end"></i></div></div>
        <div class="art-card art-card--c"><span class="badge badge--lt">User story</span><h5 style="font-weight:500">Là <b>khách hàng</b>, tôi muốn <b>mở tài khoản online</b> để <b>không phải ra quầy</b>.</h5><div class="chips"><span class="chip chip--src">BABOK</span><span class="chip chip--tool">Jira</span></div></div>
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section__head"><div><h2>Học theo chủ đề</h2><p>Chọn một mảng để xem toàn bộ bài lý thuyết và thực hành liên quan.</p></div><a class="btn btn--ghost btn--sm" href="#/bai-hoc">Xem tất cả bài</a></div>
      <div class="catgrid">${cats.map(([name, ls]) => `<a class="cat" href="#/bai-hoc?topic=${encodeURIComponent(name)}"><h3>${esc(name)}</h3><div class="cat__meta"><span class="star">★ ${ls.filter((l) => done.has(l.id)).length}/${ls.length}</span><span>${ls.filter((l) => l.type === "ly-thuyet").length} lý thuyết · ${ls.filter((l) => l.type === "thuc-hanh").length} thực hành</span></div></a>`).join("")}</div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="banner">
        <div class="banner__text">
          <div class="eyebrow">Thực hành</div>
          <h2>Biết lý thuyết rồi, giờ vẽ và viết trên tool thật.</h2>
          <p>Từng bước thao tác trên draw.io, Lucidchart, Jira, Confluence, Balsamiq, Figma, SQL và Power BI, kèm bài tập theo tình huống ngân hàng.</p>
          <div class="banner__list">${th.slice(0, 6).map((l) => `<a href="#/bai/${esc(l.id)}">${esc(l.title)} →</a>`).join("")}</div>
          <a class="btn btn--light" href="#/bai-hoc?type=thuc-hanh">Xem bài thực hành</a>
        </div>
        <div class="banner__art"><div class="tool-tiles">${tools.slice(0, 8).map((t) => `<div class="tool-tile"><b>${esc(t)}</b><span>${all.filter((l) => l.tools.includes(t)).length} bài</span></div>`).join("")}</div></div>
      </div>
    </div></section>

    ${interviews().length ? `<section class="section"><div class="wrap">
      <div class="section__head"><div><h2>Luyện phỏng vấn BA</h2><p>Câu hỏi thật hay gặp, chia theo chủ đề. Tự trả lời trước, rồi mới xem gợi ý.</p></div><a class="btn btn--ghost btn--sm" href="#/phong-van">Xem tất cả bộ câu hỏi</a></div>
      <div class="pvgrid">${interviews().slice(0, 4).map(pvCard).join("")}</div>
    </div></section>` : ""}

    <section class="section section--soft"><div class="wrap">
      <div class="section__head"><div><h2>Lộ trình 4 giai đoạn</h2><p>Học tuần tự từ nền tảng đến chuyên sâu. Tiến độ lưu ngay trên trình duyệt của bạn.</p></div><a class="btn btn--ghost btn--sm" href="#/lo-trinh">Xem lộ trình</a></div>
      <div class="stages">${STAGES.map((s) => stageCard(s)).join("")}</div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section__head"><div><h2>Mới cập nhật</h2><p>Bài mới thêm vào kho sẽ tự hiện ở đây.</p></div></div>
      <div>${latest.map(lessonCard).join("")}</div>
    </div></section>`;

    let type = "";
    $$("#bigSearch .bigsearch__tabs button").forEach((b) => b.onclick = () => { type = b.dataset.type; $$("#bigSearch .bigsearch__tabs button").forEach((x) => x.classList.toggle("on", x === b)); });
    $("#bigSearch").onsubmit = (e) => { e.preventDefault(); const q = e.target.q.value.trim(); const p = new URLSearchParams(); if (type) p.set("type", type); if (q) p.set("q", q); location.hash = "#/bai-hoc?" + p; };
  }
  function stageCard(s) {
    const ls = lessons().filter((l) => l.stage === s.n), d = ls.filter((l) => done.has(l.id)).length;
    const pct = ls.length ? Math.round((d / ls.length) * 100) : 0;
    const active = ls.length && d < ls.length;
    return `<a class="stage ${active ? "stage--on" : ""} ${ls.length ? "" : "stage--empty"}" href="#/bai-hoc?stage=${s.n}" data-stage="${s.n}" data-count="${ls.length}"
      aria-label="Giai đoạn ${s.n}: ${s.name}, ${ls.length ? ls.length + " bài" : "sắp có bài"}"><div class="stage__n">Giai đoạn ${s.n}</div><h3>${s.name}</h3><p>${s.desc}</p>
      <div class="progress"><i style="width:${pct}%"></i></div><div class="stage__foot">${ls.length ? `${d}/${ls.length} bài · ${pct}% <span class="stage__go">Xem bài →</span>` : "Sắp có bài"}</div></a>`;
  }

  /* ---------- danh sách + bộ lọc ---------- */
  function viewList(q) {
    const all = lessons();
    const f = { type: q.get("type") || "", stage: q.getAll("stage"), topic: q.getAll("topic"), tool: q.getAll("tool"), src: q.getAll("src"), q: q.get("q") || "", sort: q.get("sort") || "lo-trinh" };
    const words = fold(f.q).split(/\s+/).filter(Boolean);
    const exact = byCode(f.q);
    const match = (l, skip) =>
      (skip === "type" || !f.type || l.type === f.type) &&
      (skip === "stage" || !f.stage.length || f.stage.includes(String(l.stage))) &&
      (skip === "topic" || !f.topic.length || f.topic.includes(l.topic)) &&
      (skip === "tool" || !f.tool.length || l.tools.some((t) => f.tool.includes(t))) &&
      (skip === "src" || !f.src.length || l.sources.some((s) => f.src.includes(s))) &&
      (!words.length || (exact ? l.id === exact.id : words.every((w) => fold([l.id, codeKey(l.id), l.title, l.summary, l.topic, ...l.tags, ...l.tools, ...l.sources].join(" ")).includes(w))));
    let list = all.filter((l) => match(l));
    if (f.sort === "moi") list.sort((a, b) => b.updated.localeCompare(a.updated));
    else if (f.sort === "az") list.sort((a, b) => a.title.localeCompare(b.title, "vi"));
    const count = (key, val, fn) => all.filter((l) => match(l, key) && fn(l, val)).length;
    const group = (title, key, values, fn, multi = true) => values.length ? `<div class="fgroup"><h4>${title}</h4>${values.map(([val, label]) => {
      const on = multi ? f[key].includes(String(val)) : f[key] === val;
      return `<label><input type="${multi ? "checkbox" : "radio"}" name="${key}" value="${esc(val)}" ${on ? "checked" : ""}/> ${esc(label)}<span class="count">${val === "" ? all.filter((l) => match(l, key)).length : count(key, val, fn)}</span></label>`;
    }).join("")}</div>` : "";
    const heading = f.type ? TYPE_LABEL[f.type] : f.topic.length === 1 ? f.topic[0] : f.stage.length === 1 ? `Giai đoạn ${f.stage[0]} · ${STAGES[Number(f.stage[0]) - 1]?.name || ""}` : exact ? `Kết quả cho mã ${codeLabel(exact.id)}` : "Tất cả bài học";
    app.innerHTML = `<div class="wrap listpage"><div class="listpage__grid">
      <aside class="filters" id="filters"><h3>Bộ lọc</h3>
        ${group("Loại bài", "type", [["", "Tất cả"], ["ly-thuyet", "Lý thuyết"], ["thuc-hanh", "Thực hành"]], (l, v) => l.type === v, false)}
        ${group("Giai đoạn", "stage", uniq(all.map((l) => l.stage)).sort().map((n) => [String(n), `Giai đoạn ${n} · ${STAGES[n - 1]?.name || ""}`]), (l, v) => String(l.stage) === v)}
        ${group("Chủ đề", "topic", uniq(all.map((l) => l.topic)).sort((a, b) => a.localeCompare(b, "vi")).map((t) => [t, t]), (l, v) => l.topic === v)}
        ${group("Công cụ", "tool", uniq(all.flatMap((l) => l.tools)).sort().map((t) => [t, t]), (l, v) => l.tools.includes(v))}
        ${group("Nguồn", "src", uniq(all.flatMap((l) => l.sources)).sort().map((s) => [s, s]), (l, v) => l.sources.includes(v))}
        <div class="fgroup"><a href="#/bai-hoc">Xóa bộ lọc</a></div>
      </aside>
      <section>
        <div class="listhead"><h1>${esc(heading)}</h1><button class="btn btn--ghost btn--sm filter-toggle" id="ftoggle">Bộ lọc</button></div>
        <form class="listsearch" id="lsearch">${ICON_SEARCH}<input name="q" value="${esc(f.q)}" placeholder="Tìm theo tên, chủ đề hoặc mã bài (ví dụ LT-14) trong ${all.length} bài" aria-label="Tìm bài học"/></form>
        <div class="listmeta"><span>${list.length} bài phù hợp</span><label>Sắp xếp <select id="sort"><option value="lo-trinh">Theo lộ trình</option><option value="moi">Mới cập nhật</option><option value="az">Tên A–Z</option></select></label></div>
        ${list.length ? list.map(lessonCard).join("") : `<div class="empty">Không có bài nào khớp. Thử bỏ bớt bộ lọc hoặc đổi từ khóa.</div>`}
      </section></div></div>`;
    $("#sort").value = f.sort;
    const go = () => {
      const p = new URLSearchParams();
      const t = $("input[name=type]:checked", app); if (t && t.value) p.set("type", t.value);
      ["stage", "topic", "tool", "src"].forEach((k) => $$(`input[name=${k}]:checked`, app).forEach((i) => p.append(k, i.value)));
      const qq = $("#lsearch input").value.trim(); if (qq) p.set("q", qq);
      if ($("#sort").value !== "lo-trinh") p.set("sort", $("#sort").value);
      location.hash = "#/bai-hoc" + (p.toString() ? "?" + p : "");
    };
    $$(".filters input", app).forEach((i) => (i.onchange = go));
    $("#sort").onchange = go;
    $("#lsearch").onsubmit = (e) => { e.preventDefault(); go(); };
    $("#ftoggle").onclick = () => $("#filters").classList.toggle("open");
  }

  /* ---------- trang bài học ---------- */
  async function viewLesson(id) {
    const l = byId(id);
    if (!l) { app.innerHTML = `<div class="wrap empty"><h2>Không tìm thấy bài “${esc(id)}”</h2><a class="btn" href="#/bai-hoc">Xem danh sách bài</a></div>`; return; }
    setNav(l.type);
    app.innerHTML = `<div class="wrap loading">Đang mở bài…</div>`;
    let md = state.cache.get(l.file);
    if (!md) { md = stripFront(await getText(l.file)); state.cache.set(l.file, md); }
    const seq = lessons().filter((x) => x.type === l.type);
    const i = seq.findIndex((x) => x.id === l.id), prev = seq[i - 1], next = seq[i + 1];
    const srcItems = l.sources.map((c) => { const s = state.srcMap[c]; return `<li><span class="chip chip--src">${esc(c)}</span><span>${s ? (s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name)) : esc(c)}</span></li>`; }).join("");
    app.innerHTML = `<article class="wrap lesson">
      <div class="crumbs"><a href="#/">Trang chủ</a> / <a href="#/bai-hoc?type=${l.type}">${TYPE_LABEL[l.type]}</a> / <a href="#/bai-hoc?topic=${encodeURIComponent(l.topic)}">${esc(l.topic)}</a></div>
      <div class="lesson__grid">
        <div>
          <header class="lesson__head">${typeBadge(l.type)} <span class="chip code-chip" title="Mã bài, dùng để tìm nhanh">${esc(codeLabel(l.id))}</span> <a class="chip" href="#/bai-hoc?stage=${l.stage}">Giai đoạn ${l.stage}</a> <span class="chip">${esc(l.duration)}</span>
            <h1>${esc(l.title)}</h1><p class="sum">${esc(l.summary)}</p></header>
          <div class="prose" id="prose">${mdToHtml(md)}</div>
          <nav class="pager">${prev ? `<a href="#/bai/${esc(prev.id)}"><small>← Bài trước</small>${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="next" href="#/bai/${esc(next.id)}"><small>Bài tiếp →</small>${esc(next.title)}</a>` : ""}</nav>
        </div>
        <aside class="side">
          <div class="panel"><button class="btn" id="doneBtn" style="width:100%"></button></div>
          <div class="panel"><h4>Thông tin bài</h4><dl>
            <dt>Mã bài</dt><dd>${esc(codeLabel(l.id))}</dd><dt>Loại</dt><dd>${TYPE_LABEL[l.type]}</dd><dt>Giai đoạn</dt><dd>${l.stage} · ${STAGES[l.stage - 1]?.name || ""}</dd>
            <dt>Chủ đề</dt><dd>${esc(l.topic)}</dd><dt>Thời lượng</dt><dd>${esc(l.duration)}</dd>
            ${l.tools.length ? `<dt>Công cụ</dt><dd>${esc(l.tools.join(", "))}</dd>` : ""}<dt>Cập nhật</dt><dd>${esc(l.updated)}</dd></dl></div>
          <div class="panel"><h4>Nguồn đối chiếu</h4><ul class="srclist">${srcItems}</ul></div>
          ${(() => { const rel = interviews().filter((x) => x.related.includes(l.id)); return rel.length ? `<div class="panel"><h4>Câu hỏi phỏng vấn liên quan</h4><ul class="srclist">${rel.map((x) => `<li><span class="chip code-chip">${esc(codeLabel(x.id))}</span><a href="#/phong-van/${esc(x.id)}">${esc(x.title)}</a></li>`).join("")}</ul></div>` : ""; })()}
          <div class="panel toc-panel"><h4>Trong bài này</h4><ul class="toc" id="toc"></ul></div>
        </aside>
      </div></article>`;
    const prose = $("#prose");
    enhance(prose, l.id);
    $("#toc").innerHTML = $$("h2", prose).map((h) => `<li><a href="#/bai/${esc(l.id)}" data-target="${h.id}">${esc(h.textContent)}</a></li>`).join("");
    $$("#toc a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); document.getElementById(a.dataset.target)?.scrollIntoView(); }));
    const btn = $("#doneBtn");
    const paint = () => { const d = done.has(l.id); btn.textContent = d ? "✓ Đã học xong" : "Đánh dấu đã học"; btn.classList.toggle("btn--ghost", d); };
    btn.onclick = () => { done.has(l.id) ? done.delete(l.id) : done.add(l.id); saveDone(); paint(); };
    paint();
    window.scrollTo(0, 0);
  }

  /* ---------- lộ trình ---------- */
  function viewRoadmap() {
    app.innerHTML = `<div class="wrap page"><h1>Lộ trình học BA</h1>
      <p class="lead">Bốn giai đoạn, học tuần tự. Mỗi giai đoạn có bài lý thuyết đi kèm bài thực hành. Bấm “Đánh dấu đã học” ở cuối mỗi bài để thanh tiến độ cập nhật.</p>
      <div class="stages" style="margin:24px 0 36px">${STAGES.map(stageCard).join("")}</div>
      ${STAGES.map((s) => {
        const ls = lessons().filter((l) => l.stage === s.n);
        if (!ls.length) return "";
        const part = (t) => ls.filter((l) => l.type === t);
        return `<h2 style="margin-top:28px">Giai đoạn ${s.n} · ${s.name}</h2>
          <h3 style="color:var(--muted);font-size:16px;margin:18px 0 4px">Lý thuyết</h3>${part("ly-thuyet").map(lessonCard).join("")}
          <h3 style="color:var(--muted);font-size:16px;margin:28px 0 4px">Thực hành</h3>${part("thuc-hanh").map(lessonCard).join("")}`;
      }).join("")}</div>`;
  }

  /* ---------- nguồn ---------- */
  function viewSources() {
    const used = {}; lessons().forEach((l) => l.sources.forEach((c) => (used[c] = (used[c] || 0) + 1)));
    app.innerHTML = `<div class="wrap page"><h1>Bảng nguồn chuẩn</h1>
      <p class="lead">Mọi bài học đều ghi ký hiệu nguồn. Nội dung được diễn giải lại bằng tiếng Việt, không chép nguyên văn. Khi cần trích dẫn chính thức (luận văn, tài liệu dự án), hãy đọc bản gốc ở cột liên kết.</p>
      <table class="srctable"><thead><tr><th>Ký hiệu</th><th>Nguồn</th><th>Số bài dùng</th></tr></thead><tbody>
      ${state.sources.map((s) => `<tr><td><span class="chip chip--src">${esc(s.code)}</span></td><td>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name)}${s.added ? '<span class="new">BỔ SUNG</span>' : ""}</td><td>${used[s.code] ? `<a href="#/bai-hoc?src=${encodeURIComponent(s.code)}">${used[s.code]} bài</a>` : "—"}</td></tr>`).join("")}
      </tbody></table>
      <p class="lead" style="margin-top:18px;font-size:15px">Các dòng có nhãn <b>BỔ SUNG</b> được thêm vào bảng gốc vì có bài dùng tới. Sửa bảng này trong file <code>content/sources.json</code>.</p></div>`;
  }

  /* ---------- soạn bài ---------- */
  const TEMPLATE = `## Mục tiêu bài học\n\nSau bài này bạn sẽ:\n\n- ...\n\n## Nội dung chính\n\nViết nội dung ở đây. Gắn nguồn ngay cạnh ý chính, ví dụ [[BABOK]].\n\n> [!NOTE]\n> Ý quan trọng cần nhớ.\n\n## Ví dụ\n\n\`\`\`mermaid\nflowchart LR\n  A([Bắt đầu]) --> B[Bước 1] --> C([Kết thúc])\n\`\`\`\n\n## Bài tập\n\n- [ ] Bài tập 1\n- [ ] Bài tập 2\n\n## Nguồn tham khảo\n\n- Tên tài liệu gốc, chương/mục cụ thể.\n`;
  function viewEditor() {
    const d = store.get("bahub:draft", null) || { id: "", title: "", type: "ly-thuyet", stage: 1, order: 99, topic: "", level: "Cơ bản", duration: "30 phút", tools: "", sources: ["BABOK"], tags: "", summary: "", body: TEMPLATE };
    app.innerHTML = `<div class="wrap page"><h1>Soạn bài mới</h1>
      <p class="lead">Điền thông tin, viết nội dung bằng Markdown, xem trước bên phải. Xong thì tải file <code>.md</code> và đưa vào thư mục <code>content/lessons/</code> trên GitHub. Web sẽ tự nhận bài mới. Bản nháp được lưu trên trình duyệt này. <a href="#/huong-dan">Xem hướng dẫn chi tiết</a>.</p>
      <div class="editor"><form class="form" id="ed">
        <div class="row"><label>Mã bài (id)<input name="id" required placeholder="lt-14 hoặc th-09" value="${esc(d.id)}"/></label><label>Loại bài<select name="type"><option value="ly-thuyet">Lý thuyết</option><option value="thuc-hanh">Thực hành</option></select></label></div>
        <label>Tiêu đề<input name="title" required value="${esc(d.title)}"/></label>
        <div class="row"><label>Giai đoạn<select name="stage">${STAGES.map((s) => `<option value="${s.n}">${s.n} · ${s.name}</option>`).join("")}</select></label><label>Thứ tự trong giai đoạn<input name="order" type="number" value="${esc(d.order)}"/></label></div>
        <div class="row"><label>Chủ đề<input name="topic" list="topics" value="${esc(d.topic)}"/></label><label>Thời lượng<input name="duration" value="${esc(d.duration)}"/></label></div>
        <datalist id="topics">${uniq(lessons().map((l) => l.topic)).map((t) => `<option value="${esc(t)}">`).join("")}</datalist>
        <div class="row"><label>Công cụ <span class="hint">cách nhau bằng dấu phẩy</span><input name="tools" value="${esc(d.tools)}"/></label><label>Thẻ (tags)<input name="tags" value="${esc(d.tags)}"/></label></div>
        <label>Tóm tắt một câu<input name="summary" required value="${esc(d.summary)}"/></label>
        <fieldset style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px"><legend style="font-size:14px;font-weight:600;padding:0 6px">Nguồn</legend>
          <div class="chips">${state.sources.map((s) => `<label style="font-weight:400;display:flex;gap:6px;align-items:center"><input type="checkbox" name="sources" value="${esc(s.code)}" ${d.sources.includes(s.code) ? "checked" : ""}/>${esc(s.code)}</label>`).join("")}</div></fieldset>
        <label>Nội dung (Markdown)<textarea name="body" spellcheck="false">${esc(d.body)}</textarea></label>
        <div class="actions"><button class="btn" type="button" id="dl">Tải file .md</button><button class="btn btn--ghost" type="button" id="cp">Sao chép</button><button class="btn btn--ghost" type="button" id="rs">Xóa nháp</button></div>
        <p class="hint" id="pathHint"></p>
      </form>
      <div class="preview prose" id="pv"></div></div></div>`;
    const form = $("#ed");
    form.type.value = d.type; form.stage.value = d.stage;
    const read = () => ({ id: form.id.value.trim(), title: form.title.value.trim(), type: form.type.value, stage: Number(form.stage.value), order: Number(form.order.value) || 99, topic: form.topic.value.trim(), level: STAGES[Number(form.stage.value) - 1].name, duration: form.duration.value.trim(), tools: form.tools.value, sources: $$("input[name=sources]:checked", form).map((i) => i.value), tags: form.tags.value, summary: form.summary.value.trim(), body: form.body.value });
    const list = (s) => s.split(",").map((x) => x.trim()).filter(Boolean);
    const q = (s) => /[:#,\[\]"]/.test(s) ? JSON.stringify(s) : s;
    const toMd = (x) => `---\nid: ${x.id}\ntitle: ${q(x.title)}\ntype: ${x.type}\nstage: ${x.stage}\norder: ${x.order}\ntopic: ${q(x.topic || "Khác")}\nlevel: ${x.level}\nduration: ${x.duration}\ntools: [${list(x.tools).map(q).join(", ")}]\nsources: [${x.sources.map(q).join(", ")}]\ntags: [${list(x.tags).map(q).join(", ")}]\nsummary: ${q(x.summary)}\n---\n\n${x.body.trim()}\n`;
    let t;
    const update = () => {
      const x = read(); store.set("bahub:draft", x);
      $("#pathHint").innerHTML = `Lưu file vào: <code>content/lessons/${x.type}/${esc(x.id || "ma-bai")}.md</code>`;
      clearTimeout(t); t = setTimeout(() => { const pv = $("#pv"); pv.innerHTML = `<h1 style="margin-top:0">${esc(x.title || "Tiêu đề bài")}</h1><p><em>${esc(x.summary)}</em></p>` + mdToHtml(x.body); enhance(pv, null); }, 250);
    };
    form.oninput = update; update();
    $("#dl").onclick = () => {
      const x = read();
      if (!x.id || !x.title || !x.summary || !x.sources.length) { toast("Cần điền mã bài, tiêu đề, tóm tắt và chọn ít nhất một nguồn."); return; }
      if (byId(x.id)) { toast(`Mã “${x.id}” đã có bài dùng. Hãy đổi mã khác.`); return; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([toMd(x)], { type: "text/markdown;charset=utf-8" })); a.download = `${x.id}.md`; a.click(); URL.revokeObjectURL(a.href);
    };
    $("#cp").onclick = async () => { try { await navigator.clipboard.writeText(toMd(read())); toast("Đã sao chép nội dung file."); } catch { toast("Trình duyệt không cho sao chép, hãy dùng nút Tải file."); } };
    $("#rs").onclick = () => { store.set("bahub:draft", null); viewEditor(); };
  }

  /* ---------- phỏng vấn ---------- */
  const RATE = { chua: "Chưa ổn", tam: "Tạm được", vung: "Đã vững" };
  const pvRatings = (id) => store.get(`bahub:pv:${id}`, {});
  const setRating = (id, key, val) => { const r = pvRatings(id); if (val) r[key] = val; else delete r[key]; store.set(`bahub:pv:${id}`, r); };
  const kindBadge = (k) => `<span class="pvkind pvkind--${slug(k)}">${esc(k)}</span>`;

  async function loadSet(set) {
    let md = state.cache.get(set.file);
    if (!md) { md = stripFront(await getText(set.file)); state.cache.set(set.file, md); }
    const parts = md.split(/^### /m);
    const questions = parts.slice(1).map((chunk) => {
      const nl = chunk.indexOf("\n");
      let title = (nl < 0 ? chunk : chunk.slice(0, nl)).trim();
      const m = title.match(/^\[([^\]]+)\]\s*(.*)$/);
      const kind = m ? m[1] : "Khác";
      if (m) title = m[2];
      return { title, kind, body: nl < 0 ? "" : chunk.slice(nl + 1), key: slug(title).slice(0, 80) };
    });
    return { intro: parts[0], questions };
  }

  function pvCard(x) {
    const r = pvRatings(x.id), vung = Object.values(r).filter((v) => v === "vung").length;
    const pct = x.count ? Math.round((vung / x.count) * 100) : 0;
    return `<a class="pvcard" href="#/phong-van/${esc(x.id)}">
      <div class="lcard__top"><span class="code">${esc(codeLabel(x.id))}</span><span>${esc(x.topic)} · ${esc(x.level)}</span></div>
      <h3>${esc(x.title)}</h3>
      <p>${esc(x.summary)}</p>
      <div class="chips">${Object.entries(x.kinds).map(([k, n]) => `${kindBadge(k)}<span class="pvcount">${n}</span>`).join("")}</div>
      <div class="progress" style="margin-top:14px"><i style="width:${pct}%"></i></div>
      <div class="stage__foot">${vung}/${x.count} câu đã vững <span class="stage__go">Luyện →</span></div>
    </a>`;
  }

  function viewInterviewHome(q) {
    const all = interviews(), topic = q.get("topic") || "";
    const topics = uniq(all.map((x) => x.topic));
    const list = topic ? all.filter((x) => x.topic === topic) : all;
    const total = all.reduce((a, x) => a + x.count, 0);
    const vung = all.reduce((a, x) => a + Object.values(pvRatings(x.id)).filter((v) => v === "vung").length, 0);
    app.innerHTML = `<div class="wrap page">
      <div class="pvhead"><div><h1>Luyện phỏng vấn BA</h1>
        <p class="lead">${total} câu hỏi chia thành ${all.length} bộ theo chủ đề. Mỗi câu có: người phỏng vấn muốn biết gì, ý chính nên nêu, câu trả lời mẫu, lỗi nên tránh và bài cần ôn lại.</p></div>
        <div class="pvstat"><b>${vung}/${total}</b><span>câu bạn đã vững</span><a class="btn" href="#/phong-van/tat-ca/luyen">Luyện ngẫu nhiên 10 câu</a></div></div>
      <div class="notice" style="background:var(--green-50);border-color:var(--green-100);color:var(--ink-2)"><b>Cách luyện hiệu quả:</b> đọc câu hỏi, tự nói câu trả lời thành tiếng trong 1–2 phút (có thể ghi nháp), rồi mới mở gợi ý để so sánh. Tự chấm <b>Chưa ổn / Tạm được / Đã vững</b>; lần sau chỉ luyện lại những câu chưa vững. Câu trả lời mẫu là gợi ý cách tổ chức ý: hãy thay bằng ví dụ thật của chính bạn.</div>
      <div class="chips" style="margin:18px 0 22px"><a class="chip ${topic ? "" : "chip--on"}" href="#/phong-van">Tất cả chủ đề</a>${topics.map((t) => `<a class="chip ${t === topic ? "chip--on" : ""}" href="#/phong-van?topic=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}</div>
      ${list.length ? `<div class="pvgrid">${list.map(pvCard).join("")}</div>` : `<div class="empty">Chưa có bộ câu hỏi nào.</div>`}
    </div>`;
  }

  function questionHtml(set, qn, i, ratings) {
    const cur = ratings[qn.key] || "";
    return `<article class="pvq" data-key="${esc(qn.key)}" data-kind="${esc(qn.kind)}" data-rate="${cur}">
      <div class="pvq__head"><span class="pvq__n">${i + 1}</span>${kindBadge(qn.kind)}<h3>${esc(qn.title)}</h3>${cur ? `<span class="pvrate pvrate--${cur}">${RATE[cur]}</span>` : ""}</div>
      <details class="pvnote"><summary>Ghi nháp câu trả lời của bạn</summary><textarea data-note="${esc(qn.key)}" placeholder="Viết vài ý chính trước khi xem gợi ý…"></textarea></details>
      <div class="pvq__actions"><button class="btn btn--sm" data-act="show">Xem gợi ý</button>
        <span class="pvq__rate">Tự chấm: ${Object.entries(RATE).map(([k, v]) => `<button class="chip ${cur === k ? "chip--on" : ""}" data-act="rate" data-val="${k}">${v}</button>`).join("")}</span></div>
      <div class="pvq__ans prose" hidden>${mdToHtml(qn.body)}</div>
    </article>`;
  }

  function wireQuestions(root, set) {
    $$("textarea[data-note]", root).forEach((t) => {
      const k = `bahub:pvnote:${set.id}:${t.dataset.note}`; t.value = store.get(k, "");
      if (t.value) t.closest("details").open = true;
      t.addEventListener("input", () => store.set(k, t.value));
    });
    $$(".pvq", root).forEach((card) => {
      const ans = $(".pvq__ans", card);
      if (!ans.dataset.enhanced) { enhance(ans, null); ans.dataset.enhanced = "1"; }
      card.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-act]"); if (!b) return;
        if (b.dataset.act === "show") { ans.hidden = !ans.hidden; b.textContent = ans.hidden ? "Xem gợi ý" : "Ẩn gợi ý"; }
        if (b.dataset.act === "rate") {
          const val = card.dataset.rate === b.dataset.val ? "" : b.dataset.val;
          setRating(set.id, card.dataset.key, val); card.dataset.rate = val;
          $$("button[data-act=rate]", card).forEach((x) => x.classList.toggle("chip--on", x.dataset.val === val));
          const old = $(".pvrate", card); if (old) old.remove();
          if (val) $(".pvq__head", card).insertAdjacentHTML("beforeend", `<span class="pvrate pvrate--${val}">${RATE[val]}</span>`);
          card.dispatchEvent(new CustomEvent("rated", { bubbles: true, detail: val }));
        }
      });
    });
  }

  async function viewInterviewSet(id, q) {
    const set = pvById(id);
    if (!set) { app.innerHTML = `<div class="wrap empty"><h2>Không tìm thấy bộ câu hỏi “${esc(id)}”</h2><a class="btn" href="#/phong-van">Về trang Phỏng vấn</a></div>`; return; }
    app.innerHTML = `<div class="wrap loading">Đang mở bộ câu hỏi…</div>`;
    const data = await loadSet(set);
    const kind = q.get("loai") || "", only = q.get("chi") || "";
    const ratings = pvRatings(set.id);
    const shown = data.questions.map((qn, i) => [qn, i]).filter(([qn]) => (!kind || qn.kind === kind) && (!only || ratings[qn.key] !== "vung"));
    const vung = data.questions.filter((qn) => ratings[qn.key] === "vung").length;
    const kinds = uniq(data.questions.map((qn) => qn.kind));
    const link = (k, o) => { const p = new URLSearchParams(); if (k) p.set("loai", k); if (o) p.set("chi", o); return `#/phong-van/${set.id}${p.toString() ? "?" + p : ""}`; };
    const related = set.related.map(byId).filter(Boolean);
    app.innerHTML = `<div class="wrap lesson">
      <div class="crumbs"><a href="#/">Trang chủ</a> / <a href="#/phong-van">Phỏng vấn</a> / <a href="#/phong-van?topic=${encodeURIComponent(set.topic)}">${esc(set.topic)}</a></div>
      <div class="lesson__grid"><div>
        <header class="lesson__head"><span class="chip code-chip">${esc(codeLabel(set.id))}</span> <span class="chip">${esc(set.level)}</span> <span class="chip">${set.count} câu</span>
          <h1>${esc(set.title)}</h1><p class="sum">${esc(set.summary)}</p></header>
        <div class="prose pvintro" id="pvintro">${mdToHtml(data.intro)}</div>
        <div class="pvbar">
          <div class="chips"><a class="chip ${kind ? "" : "chip--on"}" href="${link("", only)}">Tất cả loại</a>${kinds.map((k) => `<a class="chip ${k === kind ? "chip--on" : ""}" href="${link(k, only)}">${esc(k)}</a>`).join("")}</div>
          <div class="chips"><a class="chip ${only ? "" : "chip--on"}" href="${link(kind, "")}">Mọi câu</a><a class="chip ${only ? "chip--on" : ""}" href="${link(kind, "chua-vung")}">Chỉ câu chưa vững</a>
            <button class="chip" id="openAll">Mở hết gợi ý</button></div>
        </div>
        <div id="pvlist">${shown.length ? shown.map(([qn, i]) => questionHtml(set, qn, i, ratings)).join("") : `<div class="empty">Bạn đã vững hết các câu trong bộ lọc này. 🎉</div>`}</div>
      </div>
      <aside class="side">
        <div class="panel"><a class="btn" style="width:100%" href="#/phong-van/${esc(set.id)}/luyen">Luyện từng câu (có hẹn giờ)</a>
          <div class="progress" style="margin-top:16px"><i style="width:${set.count ? Math.round((vung / set.count) * 100) : 0}%"></i></div>
          <div class="stage__foot" id="pvprog">${vung}/${set.count} câu đã vững</div>
          <button class="chip" id="resetSet" style="margin-top:10px">Xóa kết quả tự chấm</button></div>
        <div class="panel"><h4>Thông tin bộ câu hỏi</h4><dl>
          <dt>Mã</dt><dd>${esc(codeLabel(set.id))}</dd><dt>Chủ đề</dt><dd>${esc(set.topic)}</dd><dt>Mức</dt><dd>${esc(set.level)}</dd>
          <dt>Loại câu</dt><dd>${Object.entries(set.kinds).map(([k, n]) => `${esc(k)}: ${n}`).join(", ")}</dd><dt>Cập nhật</dt><dd>${esc(set.updated)}</dd></dl></div>
        ${related.length ? `<div class="panel"><h4>Bài nên ôn trước</h4><ul class="srclist">${related.map((l) => `<li><span class="chip code-chip">${esc(codeLabel(l.id))}</span><a href="#/bai/${esc(l.id)}">${esc(l.title)}</a></li>`).join("")}</ul></div>` : ""}
        <div class="panel"><h4>Nguồn đối chiếu</h4><div class="chips">${srcChips(set.sources)}</div></div>
      </aside></div></div>`;
    enhance($("#pvintro"), null);
    wireQuestions($("#pvlist"), set);
    $("#pvlist").addEventListener("rated", () => {
      const r = pvRatings(set.id), v = data.questions.filter((qn) => r[qn.key] === "vung").length;
      $("#pvprog").textContent = `${v}/${set.count} câu đã vững`;
      $(".side .progress > i").style.width = `${set.count ? Math.round((v / set.count) * 100) : 0}%`;
    });
    $("#openAll").onclick = (e) => { const open = e.target.textContent.startsWith("Mở"); $$(".pvq__ans").forEach((a) => (a.hidden = !open)); $$("button[data-act=show]").forEach((b) => (b.textContent = open ? "Ẩn gợi ý" : "Xem gợi ý")); e.target.textContent = open ? "Thu gọn gợi ý" : "Mở hết gợi ý"; };
    $("#resetSet").onclick = () => { if (confirm("Xóa toàn bộ kết quả tự chấm của bộ câu hỏi này?")) { store.set(`bahub:pv:${set.id}`, {}); render(); } };
  }

  async function viewPractice(id, q) {
    const sets = id === "tat-ca" ? interviews() : [pvById(id)].filter(Boolean);
    if (!sets.length) { app.innerHTML = `<div class="wrap empty"><h2>Không tìm thấy bộ câu hỏi</h2><a class="btn" href="#/phong-van">Về trang Phỏng vấn</a></div>`; return; }
    app.innerHTML = `<div class="wrap loading">Đang chuẩn bị câu hỏi…</div>`;
    const pool = [];
    for (const set of sets) { const d = await loadSet(set); d.questions.forEach((qn) => pool.push({ set, qn })); }
    const notVung = (x) => pvRatings(x.set.id)[x.qn.key] !== "vung";
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let queue = q.get("thu-tu") ? pool.slice() : shuffle(pool.slice());
    if (q.get("chi") === "chua-vung") queue = queue.filter(notVung);
    if (id === "tat-ca") queue = [...queue.filter(notVung), ...queue.filter((x) => !notVung(x))].slice(0, 10);
    const results = []; let idx = 0, timer = null, left = 120;
    const title = id === "tat-ca" ? "Luyện ngẫu nhiên" : sets[0].title;
    const back = id === "tat-ca" ? "#/phong-van" : `#/phong-van/${sets[0].id}`;
    const stopTimer = () => { clearInterval(timer); timer = null; };
    const show = () => {
      stopTimer();
      if (idx >= queue.length) return summary();
      const { set, qn } = queue[idx];
      app.innerHTML = `<div class="wrap page pvprac">
        <div class="crumbs"><a href="#/phong-van">Phỏng vấn</a> / <a href="${back}">${esc(title)}</a> / Luyện tập</div>
        <div class="pvprac__top"><span>Câu ${idx + 1}/${queue.length}</span><span class="chip code-chip">${esc(codeLabel(set.id))}</span>
          <div class="progress" style="flex:1"><i style="width:${Math.round((idx / queue.length) * 100)}%"></i></div>
          <span class="pvtimer" id="pvtimer">2:00</span><button class="chip" id="tbtn">Bắt đầu hẹn giờ</button></div>
        <div id="pvone"></div>
        <div class="actions" style="margin-top:18px"><button class="btn btn--ghost" id="skip">Bỏ qua →</button><a class="btn btn--ghost" href="${back}">Dừng luyện</a></div>
      </div>`;
      $("#pvone").innerHTML = questionHtml(set, qn, idx, pvRatings(set.id));
      wireQuestions($("#pvone"), set);
      const card = $("#pvone .pvq"); $(".pvnote", card).open = true;
      card.addEventListener("rated", (e) => { if (e.detail) { results.push(e.detail); idx++; setTimeout(show, 350); } });
      $("#skip").onclick = () => { results.push("bo"); idx++; show(); };
      left = 120; const tEl = $("#pvtimer");
      $("#tbtn").onclick = (e) => {
        if (timer) { stopTimer(); e.target.textContent = "Tiếp tục hẹn giờ"; return; }
        e.target.textContent = "Tạm dừng";
        timer = setInterval(() => { left--; tEl.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Hết giờ"; tEl.classList.toggle("pvtimer--late", left <= 20); if (left <= 0) stopTimer(); }, 1000);
      };
      window.scrollTo(0, 0);
    };
    const summary = () => {
      const c = (k) => results.filter((x) => x === k).length;
      app.innerHTML = `<div class="wrap page pvprac" style="text-align:center"><h1>Xong ${queue.length} câu</h1>
        <p class="lead" style="margin:10px auto 24px">Đã vững: <b>${c("vung")}</b> · Tạm được: <b>${c("tam")}</b> · Chưa ổn: <b>${c("chua")}</b> · Bỏ qua: <b>${c("bo")}</b></p>
        <div class="actions" style="justify-content:center">${id === "tat-ca" ? `<a class="btn" href="#/phong-van/tat-ca/luyen?r=${Date.now()}">Luyện 10 câu khác</a>` : `<a class="btn" href="#/phong-van/${sets[0].id}/luyen?chi=chua-vung&r=${Date.now()}">Luyện lại câu chưa vững</a>`}<a class="btn btn--ghost" href="${back}">Xem lại cả bộ</a></div></div>`;
    };
    if (!queue.length) { app.innerHTML = `<div class="wrap empty"><h2>Bạn đã vững hết các câu này 🎉</h2><a class="btn" href="${back}">Quay lại</a></div>`; return; }
    show();
  }

  /* ---------- hướng dẫn ---------- */
  async function viewGuide() {
    let md;
    try { md = stripFront(await getText("content/HUONG-DAN.md")); } catch { md = "Chưa có file content/HUONG-DAN.md."; }
    app.innerHTML = `<div class="wrap page"><div class="lesson__grid"><div class="prose" id="prose">${mdToHtml(md)}</div><aside class="side"><div class="panel"><h4>Bắt đầu nhanh</h4><p style="margin:0 0 12px;font-size:14px">Soạn bài bằng biểu mẫu có xem trước, rồi tải file về.</p><a class="btn" href="#/soan-bai" style="width:100%">Mở trang soạn bài</a></div></aside></div></div>`;
    enhance($("#prose"), null);
  }

  /* ---------- khởi động ---------- */
  $("#topSearch").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = e.target.q.value.trim();
    const hit = state.manifest && byCode(q);
    if (hit) { e.target.q.value = ""; location.hash = `#/bai/${hit.id}`; return; }
    const pv = state.manifest && pvByCode(q);
    if (pv) { e.target.q.value = ""; location.hash = `#/phong-van/${pv.id}`; return; }
    location.hash = "#/bai-hoc" + (q ? "?q=" + encodeURIComponent(q) : "");
  });
  $("#menuBtn").addEventListener("click", () => { const n = $(".mainnav"); n.classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", n.classList.contains("open")); });
  let lastPath = parseRoute().path;
  window.addEventListener("hashchange", async () => {
    const path = parseRoute().path;
    await render();
    if (path !== lastPath || path !== "bai-hoc") window.scrollTo(0, 0); // giữ vị trí khi chỉ đổi bộ lọc
    lastPath = path;
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a.stage--empty");
    if (!a) return;
    e.preventDefault();
    toast(`Giai đoạn ${a.dataset.stage} đang được soạn, chưa có bài.`);
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkForUpdates(); });
  setInterval(checkForUpdates, CHECK_EVERY_MS);
  render();
})();
