(function () {
  "use strict";

  const S = window.SITE, P = window.PROJECTS, F = window.FIELDS;
  // a project made of groups (comp cards) also gets a flat images list, used for covers and numbering
  // (a separate lead photo, if given, comes first and is the main photo)
  P.forEach((p) => { if (p.groups && !p.images) p.images = (p.lead ? [p.lead] : []).concat(p.groups.flatMap((g) => g.images)); });
  const $ = (s, r = document) => r.querySelector(s);
  const q = new URLSearchParams(location.search);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n, w = 2) => String(n).padStart(w, "0");
  const paras = (arr) => arr.map((p) => `<p>${p}</p>`).join("");
  const ratioNum = (r) => { const [a, b] = String(r || "3/2").split("/").map(Number); return a / b; };
  const field = (k) => F[k] || { en: k, ko: "" };
  // outside image of a project = its main photograph (data.js hero, 1-based), else the first
  const cover = (p) => p.images[Math.min(Math.max((p.hero || 1) - 1, 0), p.images.length - 1)];
  const projectUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

  function lum(hex) {
    const n = parseInt(String(hex).replace("#", ""), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  }

  // real photo when src is set, otherwise a toned placeholder of the same ratio
  // every jpg in images/ has an 800px copy in images/thumbs/; the browser picks the smaller one when it is enough
  function img(src, alt, sizes = "(max-width: 820px) 100vw, 620px") {
    const t = /^images\/.+\.jpe?g$/i.test(src) && !src.startsWith("images/thumbs/") ? "images/thumbs/" + src.slice(7) : "";
    const set = t ? ` srcset="${esc(t)} 800w, ${esc(src)} 1600w" sizes="${sizes}"` : "";
    return `<img src="${esc(src)}"${set} alt="${esc(alt)}" loading="lazy" decoding="async">`;
  }

  function media(im, label = "", sizes) {
    if (im.src) {
      return `<div class="media">${img(im.src, im.alt || im.caption || "", sizes)}</div>`;
    }
    const tone = im.tone || "#b9b6af";
    const ratio = im.ratio || "3/2";
    return `<div class="media ph${lum(tone) < 0.5 ? " ph-dark" : ""}" style="aspect-ratio:${ratio};--tone:${tone}" role="img" aria-label="${esc(im.caption || "placeholder")}"><span>${esc(label)}${label ? " · " : ""}${ratio.replace("/", ":")}</span></div>`;
  }

  function header(active) {
    const items = [["index.html", "Index"], ["work.html", "Work"], ["about.html", "About"]];
    const nav = items
      .map(([h, t]) => `<a href="${h}"${t === active ? ' class="is-active" aria-current="page"' : ""}>${t}</a>`)
      .join(`<span class="sep">,</span> `);
    return `<header class="site-header grid" id="top">
      <a class="brand" href="index.html">${esc(S.name)} <span class="mute">${esc(S.nameKr)}</span></a>
      <nav class="primary" aria-label="Primary">${nav}</nav>
      <a class="cta" href="mailto:${esc(S.email)}">→ Contact</a>
    </header>`;
  }

  function footer() {
    return `<footer class="site-footer grid">
      <span>© ${S.year} ${esc(S.name)} / ${esc(S.realName)}</span>
      <span class="links"><a href="mailto:${esc(S.email)}">E-mail</a><span class="sep">,</span> <a href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a></span>
      <a href="#top">Top ↑</a>
    </footer>`;
  }

  // address-bar style path: seoharu / work / intro — every step but the last is a link
  const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-").replace(/^-|-$/g, "");
  function crumbs(path) {
    const all = [["seoharu", "index.html"]].concat(path);
    return `<nav class="path" aria-label="현재 위치">` + all.map(([t, h], k) =>
      k === all.length - 1 ? `<span aria-current="page">${esc(t)}</span>` : `<a href="${h}">${esc(t)}</a>`
    ).join(`<span class="sep">/</span>`) + `</nav>`;
  }

  // path on top; optional controls (opts: [[label, html]]) in one line right under it
  function mast({ path = [], title, kr, meta = [], opts = [], desc, aside }) {
    const metaHtml = meta.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
    const optsHtml = opts.length ? `<div class="mast-opts">${opts.map(([k, v]) => `<span><span class="k">${k}</span>${v}</span>`).join("")}</div>` : "";
    pathBar = crumbs(path); // drawn by shell() as a sticky bar under the menu
    return `<section class="mast grid">
      <div class="mast-title">
        <h1 class="sr-only">${title}${kr ? ` ${kr}` : ""}</h1>
        ${optsHtml}
      </div>
      ${metaHtml ? `<dl class="mast-meta">${metaHtml}</dl>` : ""}
      ${desc && desc.length ? `<div class="mast-desc"><span class="label">Description</span>${paras(desc)}</div>` : ""}${aside || ""}
    </section>`;
  }

  // menu and path stay pinned to the top while scrolling (both sticky, path slides up under the menu)
  let pathBar = "";
  function shell(active, inner) {
    $("#app").innerHTML = header(active) + (pathBar ? `<div class="path-bar">${pathBar}</div>` : "") + `<main>${inner}</main>` + footer();
  }

  /* ---------------- Home ---------------- */
  function home() {
    $("#intro").innerHTML = paras(S.intro);

    const groups = [
      ["Work <span class=\"mute\">작업</span>", [["work.html", "Intro <span class=\"mute\">인트로</span>"]]
        .concat(Object.entries(F).map(([k, f]) => [`work.html?field=${k}`, `${f.en} <span class="mute">${f.ko}</span>`]))
        .concat([["work.html?view=list", "List <span class=\"mute\">목록</span>"]])],
      ["About <span class=\"mute\">소개</span>", [["about.html", "Profile"], [`mailto:${S.email}`, "E-mail"], [`tel:${S.phone}`, S.phone], [S.instagram, "Instagram"]]]
    ];
    $("#home-nav").innerHTML =
      groups.map(([h, links]) => `<div class="group"><div>${h}</div><ul>${links.map(([u, t]) => `<li><a href="${esc(u)}">${t}</a></li>`).join("")}</ul></div>`).join("") +
      `<div class="copy">© 2024–${S.year} ${esc(S.name)} / ${esc(S.realName)}<br>All rights reserved</div>`;

    $("#home-meta").innerHTML = `${esc(S.edition)}<br>${S.year} — ${esc(S.base)}`;

    // fixed photograph (SITE.homePhoto); falls back to a random featured one if unset
    const H = S.homePhoto;
    if (H && H.src) {
      $("#feature").innerHTML = `<a href="work.html">${media({ src: H.src, alt: H.caption || "" })}</a>` +
        (H.caption ? `<figcaption>${H.caption}</figcaption>` : "");
      return;
    }
    let pool = [];
    P.forEach((p) => p.images.forEach((im) => { if (im.featured) pool.push({ p, im }); }));
    if (!pool.length) pool = P.map((p) => ({ p, im: cover(p) }));
    const real = pool.filter((x) => x.im.src);   // prefer real photographs over placeholders
    if (real.length) pool = real;
    const { p, im } = pool[Math.floor(Math.random() * pool.length)];
    $("#feature").innerHTML = `<a href="${projectUrl(p)}">${media(im)}</a>
      <figcaption><span class="num">(${esc(p.id)})</span> ${esc(p.title)} <span class="mute">${esc(p.titleEn)}</span><br>
      <span class="mute">${esc(String(im.caption || "").replace(/[.。]\s*$/, ""))}, ${esc(p.location)}, ${p.year}</span></figcaption>`;
  }

  /* ---------------- Work ---------------- */
  function work() {
    const view = q.get("view") === "list" ? "list" : "grid";
    const f = F[q.get("field")] ? q.get("field") : "";
    const list = f ? P.filter((p) => p.field === f) : P;
    const url = (v, fk) => {
      const u = new URLSearchParams();
      if (v === "list") u.set("view", "list");
      if (fk) u.set("field", fk);
      const s = u.toString();
      return "work.html" + (s ? "?" + s : "");
    };
    const on = (b) => (b ? ' class="is-active"' : "");

    const viewOpts = `<span class="opts"><a href="${url("grid", f)}"${on(view === "grid")}>Grid</a>, <a href="${url("list", f)}"${on(view === "list")}>List</a></span>`;
    const fieldOpts = `<span class="opts">` +
      (view === "list" ? [] : [`<a href="${url(view, "")}"${on(!f)}>Intro</a>`])
        .concat(Object.entries(F).map(([k, v]) => `<a href="${url(view, k)}"${on(f === k)}>${v.en} (${P.filter((p) => p.field === k).length})</a>`))
        .join(", ") + `</span>`;

    // no field + grid = Intro: a short introduction to my photographs
    const intro = view === "grid" && !f;
    const AI = S.allIntro || { title: "Intro", titleKr: "인트로", photos: [], text: [] };

    const head = mast({
      path: [["work", "work.html"], [view === "list" ? (f ? `list / ${f}` : "list") : f || "intro", ""]],
      title: intro ? esc(AI.title) : f ? field(f).en : "Selected Work",
      kr: intro ? esc(AI.titleKr) : f ? field(f).ko : "작업",
      opts: [["View", viewOpts], ["Field", fieldOpts]]
    });

    let body;
    if (intro) {
      // same layout as a project page: photograph left, description right
      const src = (AI.photos || [])[0];
      const text = AI.text && AI.text.length ? `<div class="plate-text"><div class="label mute">Description</div>${paras(AI.text)}</div>` : "";
      body = `<section class="plates intro"><div class="plate-top">${src ? `<figure class="plate-hero">${media({ src })}</figure>` : ""}${text}</div></section>`;
    } else if (view === "grid") {
      // small covers at their own proportions, lots of air, three to a row, centred
      body = `<section class="work-grid">` + list.map((p) => {
        const fd = field(p.field);
        const im = cover(p);
        const pic = im.src ? img(im.src, p.title, "(max-width: 820px) 50vw, 320px") : media(im);
        return `<a class="work-item" href="${projectUrl(p)}" style="--r:${esc(im.ratio || "4/5")}">
          ${pic}
          <div class="cap"><span class="num">${esc(p.id)}</span><span><span class="t">${esc(p.title)}</span> <span class="mute">${esc(p.titleEn)}</span><br><span class="mute">${fd.en}, ${p.year}</span></span></div>
        </a>`;
      }).join("") + `</section>`;
    } else {
      body = `<section class="work-list">
        <div class="row head grid"><span>No.</span><span>제목</span><span>Title</span><span>Field</span><span>Location</span><span>Year</span></div>
        ${list.map((p) => `<a class="row grid" href="${projectUrl(p)}" data-id="${esc(p.id)}">
          <span class="num">${esc(p.id)}</span><span>${esc(p.title)}</span><span>${esc(p.titleEn)}</span>
          <span>${field(p.field).en}</span><span>${esc(p.location)}</span><span class="num">${p.year}</span></a>`).join("")}
      </section><div class="preview" id="preview" aria-hidden="true"></div>`;
    }

    shell("Work", head + body);

    if (view === "list") {
      const pv = $("#preview");
      document.querySelectorAll(".work-list a.row").forEach((row) => {
        row.addEventListener("mouseenter", () => {
          const p = P.find((x) => x.id === row.dataset.id);
          pv.innerHTML = media(cover(p));
          pv.classList.add("is-on");
        });
        row.addEventListener("mouseleave", () => pv.classList.remove("is-on"));
      });
    }
  }

  /* ---------------- Project ---------------- */
  function project() {
    let i = P.findIndex((p) => p.id === q.get("id"));
    if (i < 0) i = 0;
    const p = P[i], next = P[(i + 1) % P.length], fd = field(p.field);
    document.title = `${p.title} — ${S.name}`;

    // header keeps only the path; the description and details sit beside the large photograph
    const head = mast({
      path: [["work", "work.html"], [p.field, `work.html?field=${p.field}`], [slug(p.title), ""]],
      title: esc(p.title),
      kr: esc(p.titleEn),
      meta: []
    });
    const meta = [
      ["Field", `${fd.en} <span class="mute">${fd.ko}</span>`],
      // other credits first (data.js credits: [["Director", "Name"]]), then Photo — always me unless data.js says otherwise
      ...(p.credits || []).filter(([k]) => k !== "Photo").map(([k, v]) => [esc(k), esc(v)]),
      ["Photo", esc(((p.credits || []).find(([k]) => k === "Photo") || [, `${S.name} ${S.nameKr}`])[1])],
      ["Location", esc(p.location)],
      ["Date", esc(p.date || p.year)]
    ].filter(([, v]) => v).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");  // empty fields are left out

    const zoom = (n, inner) => `<button class="zoom" data-i="${n - 1}" aria-label="크게 보기 ${pad(n)}">${inner}</button>`;

    // one centred column, every photograph the same width (own height):
    // main photo (data.js: hero = photo number in images, default 1) → description + info → the rest, one under another.
    // Numbers follow the order shown: hero = 01.
    const h = Math.min(Math.max((p.hero || 1) - 1, 0), p.images.length - 1);
    const shown = [p.images[h]].concat(p.images.filter((_, k) => k !== h));
    // photos stand alone like the portrait pages; captions stay as alt text and in the lightbox
    const fig = (im, n) => `<figure>${zoom(n, media(im, pad(n)))}</figure>`;
    const text = `<div class="sheet-text">
        <div><div class="label mute">Description</div>${paras(p.desc || [])}</div>
        <dl class="plate-meta">${meta}</dl>
      </div>`;
    let plates, viewed = shown;
    if (p.groups) {
      // comp cards: one per model — first photo large on the left, the next four small on the right
      let n = 2;
      viewed = [shown[0]];
      const cards = p.groups.map((g) => `<div class="card">
          <div class="card-label mute">${esc(g.label || "")}</div>
          <div class="card-grid" style="aspect-ratio:calc(2 * ${esc(g.images[0].ratio || "2/3")})">${g.images.map((im, k) => {
            viewed.push(im);
            const pic = im.src ? img(im.src, im.caption || "", k === 0 ? "(max-width: 820px) 60vw, 400px" : "(max-width: 820px) 30vw, 200px") : media(im);
            return `<figure${k === 0 ? ' class="big"' : ""}>${zoom(n++, pic)}</figure>`;
          }).join("")}</div>
        </div>`).join("");
      plates = (shown.length ? fig(shown[0], 1) : "") + text + cards;
    } else {
      plates = shown.length ? fig(shown[0], 1) + text + shown.slice(1).map((im, k) => fig(im, k + 2)).join("") : text;
      // follow-up sets (data.js parts): a subtitle, then their photos in the same column; numbering carries on
      let n = shown.length;
      viewed = shown.slice();
      plates += (p.parts || []).map((pt) => `<div class="part-head">
          <h2>${esc(pt.title)} <span class="mute">${esc(pt.titleEn || "")}</span></h2>${pt.date ? `<span class="mute">${esc(pt.date)}</span>` : ""}
        </div>` + pt.images.map((im) => { viewed.push(im); return fig(im, ++n); }).join("")).join("");
    }
    plates = `<div class="sheet">${plates}</div>`;

    const prev = P[(i - 1 + P.length) % P.length];
    shell("Work", head + `<section class="plates">${plates}</section>
      <nav class="next" aria-label="Projects">
        <a class="prev" href="${projectUrl(prev)}"><span class="mute">Previous</span><span>← <span class="t">${esc(prev.title)}</span></span></a>
        <a class="nxt" href="${projectUrl(next)}"><span class="mute">Next</span><span><span class="t">${esc(next.title)}</span> →</span></a>
      </nav>`);

    lightbox(viewed.map((im) => ({ p, im })), ".plates .zoom");
  }

  // press-style credit line: place, date — © name
  function credit(p, im) {
    return `${esc(im.place || p.location)}, ${esc(im.date || p.date || p.year)} — © ${esc(S.name)}`;
  }

  /* ---------------- Lightbox ---------------- */
  // items: [{ p: project, im: image }], sel: buttons with data-i that open the viewer
  function lightbox(items, sel) {
    const imgs = items.map((x) => x.im);
    const lb = document.createElement("div");
    lb.className = "lb";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML = `
      <div class="lb-top grid">
        <span class="lb-count num"></span>
        <span class="lb-title"></span>
        <button class="lb-close" type="button">Close ✕</button>
      </div>
      <div class="lb-stage">
        <div class="lb-img"></div>
        <button class="lb-prev" type="button" aria-label="이전 사진"></button>
        <button class="lb-next" type="button" aria-label="다음 사진"></button>
      </div>
      <div class="lb-cap grid"></div>`;
    document.body.appendChild(lb);

    const stage = $(".lb-stage", lb), box = $(".lb-img", lb);
    let cur = 0, lastFocus = null;

    function fit() {
      const im = imgs[cur];
      const el = box.firstElementChild;
      if (!el || im.src) return;
      const W = stage.clientWidth, H = stage.clientHeight, r = ratioNum(im.ratio);
      const w = Math.min(W, H * r);
      el.style.width = w + "px";
    }
    function show(k) {
      cur = (k + imgs.length) % imgs.length;
      const im = imgs[cur], p = items[cur].p;
      $(".lb-title", lb).innerHTML = `${esc(p.title)} <span class="mute">${esc(p.titleEn)}</span>`;
      box.innerHTML = media(im, pad(cur + 1), "100vw");
      $(".lb-count", lb).textContent = `${pad(cur + 1)} / ${pad(imgs.length)}`;
      $(".lb-cap", lb).innerHTML = `<span>${esc(im.caption)}</span><span class="mute">${esc(im.captionEn || "")}</span><span></span>`;
      fit();
    }
    function open(k) {
      lastFocus = document.activeElement;
      lb.hidden = false;
      document.documentElement.style.overflow = "hidden";
      show(k);
      $(".lb-close", lb).focus();
    }
    function close() {
      lb.hidden = true;
      document.documentElement.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }

    document.querySelectorAll(sel).forEach((btn) =>
      btn.addEventListener("click", () => open(Number(btn.dataset.i))));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(cur - 1));
    $(".lb-next", lb).addEventListener("click", () => show(cur + 1));
    window.addEventListener("resize", () => { if (!lb.hidden) fit(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1);
      else if (e.key === "ArrowRight") show(cur + 1);
      else if (e.key === "Tab") { // keep focus inside the viewer
        const f = [...lb.querySelectorAll("button")];
        const idx = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    let x0 = null;
    stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------------- About ---------------- */
  function about() {
    const head = mast({
      path: [["about", ""]],
      title: "About",
      kr: `${esc(S.realNameKr)} · ${esc(S.nameKr)}`,
      meta: [
        ["Name", `${esc(S.realNameKr)} ${esc(S.realName)}<br><span class="mute">${esc(S.name)}</span>`],
        ["Based in", esc(S.base)],
        ["Phone", `<a href="tel:${esc(S.phone)}">${esc(S.phone)}</a>`],
        ["E-mail", `<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`],
        ["Instagram", `<a href="${esc(S.instagram)}" target="_blank" rel="noopener">${esc(S.instagramHandle)}</a>`]
      ],
      aside: S.photo ? `<figure class="portrait">${media({ src: S.photo, alt: `${S.realNameKr} 프로필 사진` })}</figure>` : ""
    });

    shell("About", head);
  }

  const pages = { home, work, project, about };
  (pages[document.body.dataset.page] || (() => {}))();
})();
