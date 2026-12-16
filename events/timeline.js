/* =========================================================
   Talks & events timeline: filters, a winding road between the cards, photo cross-fades and a lightbox.
   Data: window.EVENTS (events/data.js). Used by the portfolio's #/talks view (see main.js):

     const destroy = Timeline.mount(element);   // renders into element
     destroy();                                  // removes listeners when the view closes
   ========================================================= */
(function () {
  const TYPES = {
    speaking: { label: "Speaking", badge: "Speaker" },
    hosting: { label: "Hosting & MC", badge: "Host / MC" },
    attending: { label: "Attending", badge: "Attended" },
  };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const IMG_ICON =
    '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>';
  const SVGNS = "http://www.w3.org/2000/svg";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 900px)");
  const esc = (s = "") =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // Newest first; events in the same month keep their order in data.js
  function events() {
    return (window.EVENTS || [])
      .filter((e) => TYPES[e.type] && /^\d{4}-\d{2}/.test(e.date || ""))
      .map((e, i) => {
        const [y, m, d] = e.date.split("-").map(Number);
        return { ...e, i, y, when: `${d ? d + " " : ""}${MONTHS[m - 1]} ${y}`, images: e.images || [], links: e.links || [] };
      })
      .sort((a, b) => b.date.localeCompare(a.date) || a.i - b.i);
  }

  /* ---------- Markup ---------- */
  function shotsHTML(e) {
    if (!e.images.length) return "";
    const many = e.images.length > 1;
    return `<button class="shots" type="button" data-gallery="${e.i}" aria-label="View ${many ? e.images.length + " photos" : "photo"} from ${esc(e.title)}">
      ${e.images.map((im, k) => `<img class="${k ? "" : "on"}" src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" decoding="async" style="--pos:${esc(im.pos || "center")}">`).join("")}
      ${many ? `<span class="dots">${e.images.map((_, k) => `<i class="${k ? "" : "on"}"></i>`).join("")}</span><span class="count">${IMG_ICON}${e.images.length}</span>` : ""}
      <span class="zoom" aria-hidden="true">⤢</span>
    </button>`;
  }
  function itemHTML(e) {
    return `<li class="item ${e.type}" data-type="${e.type}">
      <article class="card-e">
        ${shotsHTML(e)}
        <div class="card-body">
          <div class="card-top">
            <span class="tbadge ${e.type}"><i></i>${esc(e.role || TYPES[e.type].badge)}</span>
            <time datetime="${esc(e.date)}">${esc(e.when)}</time>
          </div>
          <h3>${esc(e.title)}</h3>
          <div class="where">${e.event ? `<span>${esc(e.event)}</span>` : ""}${e.place ? `<span>${esc(e.place)}</span>` : ""}</div>
          ${e.text ? `<p>${esc(e.text)}</p>` : ""}
          ${e.points?.length ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${e.links.length ? `<div class="card-links">${e.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : ""}
        </div>
      </article>
    </li>`;
  }

  /* ---------- Lightbox (one per page, created on first use) ---------- */
  let lb = null;
  function lightbox() {
    if (lb) return lb;
    const el = document.createElement("div");
    el.className = "lb";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Photo viewer");
    el.innerHTML = `<button class="lb-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <button class="lb-nav lb-prev" type="button" aria-label="Previous photo">←</button>
      <figure class="lb-fig"><img alt="" /><figcaption><b></b><span></span><small></small></figcaption></figure>
      <button class="lb-nav lb-next" type="button" aria-label="Next photo">→</button>`;
    document.body.appendChild(el);
    const img = el.querySelector("img");
    const [title, sub, count] = ["b", "span", "small"].map((t) => el.querySelector("figcaption " + t));
    let ev = null, at = 0, back = null, sx = null;
    const show = (k) => {
      at = (k + ev.images.length) % ev.images.length;
      const im = ev.images[at];
      img.src = im.src;
      img.alt = im.alt || "";
      img.style.animation = "none";
      void img.offsetWidth; // replay the entrance
      img.style.animation = "";
      title.textContent = ev.title;
      sub.textContent = [im.alt, ev.when].filter(Boolean).join(" · ");
      count.textContent = ev.images.length > 1 ? `${at + 1} / ${ev.images.length}` : "";
      el.querySelectorAll(".lb-nav").forEach((b) => (b.disabled = ev.images.length < 2));
    };
    const close = () => {
      el.hidden = true;
      document.body.classList.remove("lb-open");
      back?.focus();
    };
    el.querySelector(".lb-close").addEventListener("click", close);
    el.querySelector(".lb-prev").addEventListener("click", () => show(at - 1));
    el.querySelector(".lb-next").addEventListener("click", () => show(at + 1));
    el.addEventListener("click", (e) => e.target === el && close());
    addEventListener("keydown", (e) => {
      if (el.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(at - 1);
      else if (e.key === "ArrowRight") show(at + 1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = [...el.querySelectorAll("button:not([disabled])")];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    // Swipe between photos on touch screens
    el.addEventListener("pointerdown", (e) => (sx = e.pointerType === "touch" ? e.clientX : null));
    el.addEventListener("pointerup", (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
      sx = null;
    });
    lb = {
      open(event, start, from) {
        ev = event;
        back = from;
        el.hidden = false;
        document.body.classList.add("lb-open");
        show(start);
        el.querySelector(".lb-close").focus();
      },
      close() {
        if (!el.hidden) close();
      },
    };
    return lb;
  }

  /* ---------- Mount ---------- */
  function mount(host) {
    const EVENTS = events();
    const $ = (s) => host.querySelector(s);
    const $$ = (s) => [...host.querySelectorAll(s)];
    const count = (t) => EVENTS.filter((e) => e.type === t).length;
    const cleanups = [];
    const on = (target, type, fn, opts) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };

    const FILTERS = [{ key: "all", label: "All", n: EVENTS.length }].concat(
      Object.entries(TYPES)
        .map(([key, t]) => ({ key, label: t.label, n: count(key) }))
        .filter((f) => f.n > 0),
    );
    const byYear = new Map();
    EVENTS.forEach((e) => (byYear.get(e.y) || byYear.set(e.y, []).get(e.y)).push(e));

    host.classList.add("tl");
    host.innerHTML = `
      <div class="tl-head">
        <div class="tl-filters" role="group" aria-label="Filter events">
          <span class="tl-filter-pill" aria-hidden="true"></span>
          ${FILTERS.map((f, k) => `<button type="button" data-filter="${f.key}" aria-pressed="${k === 0}">${esc(f.label)}<sup>${String(f.n).padStart(2, "0")}</sup></button>`).join("")}
        </div>
      </div>
      <div class="tl-years">${
        [...byYear.entries()]
          .map(
            ([y, list]) => `<section class="year" data-year="${y}" aria-label="${y}">
              <span class="year-ghost" aria-hidden="true">${y}</span>
              <div class="year-label"><span>${y}</span></div>
              <ul class="items">${list.map(itemHTML).join("")}</ul>
            </section>`,
          )
          .join("") || `<p class="tl-empty">// no events yet: add them in events/data.js</p>`
      }</div>`;

    /* Filters: a dark pill slides under the active one */
    const filters = $(".tl-filters");
    const pill = $(".tl-filter-pill");
    const movePill = () => {
      const b = filters.querySelector('button[aria-pressed="true"]');
      if (!b) return;
      pill.style.width = b.offsetWidth + "px";
      pill.style.transform = `translateX(${b.offsetLeft}px)`;
    };
    on(filters, "click", (e) => {
      const b = e.target.closest("button[data-filter]");
      if (!b || b.getAttribute("aria-pressed") === "true") return;
      filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      movePill();
      applyFilter(b.dataset.filter);
    });

    /* Alternate cards left/right along the road, counting only the visible ones */
    const layoutSides = () => {
      let k = 0;
      $$(".item:not(.hide)").forEach((li) => {
        li.classList.toggle("left", k % 2 === 0);
        li.classList.toggle("right", k % 2 === 1);
        k++;
      });
    };
    function applyFilter(type) {
      $$(".item").forEach((li) => {
        const show = type === "all" || li.dataset.type === type;
        li.classList.toggle("hide", !show);
        if (show && !reduceMotion.matches) li.classList.remove("in"); // replay the entrance
      });
      $$(".year").forEach((y) => (y.hidden = !y.querySelector(".item:not(.hide)")));
      layoutSides();
      requestAnimationFrame(() => {
        $$(".item:not(.hide)").forEach((li) => (io.unobserve(li), io.observe(li)));
        relayout();
      });
    }
    layoutSides();

    /* Reveals */
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          const delay = el.classList.contains("item") && en.boundingClientRect.top > innerHeight * 0.5 ? 120 : 0;
          setTimeout(() => {
            el.classList.add("in");
            if (el.classList.contains("item")) onScroll(); // pop its pin on the road too
          }, delay);
          io.unobserve(el);
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    $$(".item, .year").forEach((el) => (reduceMotion.matches ? el.classList.add("in") : io.observe(el)));
    cleanups.push(() => io.disconnect());

    /* The road: one SVG over the whole timeline, winding down the gap between the cards and bending in
       to touch each one. It fills in up to the point on screen you've scrolled to, where a marker sits. */
    const years = $(".tl-years");
    const road = document.createElementNS(SVGNS, "svg");
    const clipId = "tlDone" + Math.random().toString(36).slice(2, 7);
    road.setAttribute("class", "road");
    road.setAttribute("aria-hidden", "true");
    road.innerHTML = `<defs><clipPath id="${clipId}"><rect x="-50" y="0" width="0" height="0"/></clipPath></defs>
      <path class="road-edge"/><path class="road-base"/><path class="road-lane"/>
      <g clip-path="url(#${clipId})"><path class="road-fill"/><path class="road-lane road-lane-done"/></g>
      <g class="road-pins"></g>
      <g class="road-car"><circle class="car-ring" r="16"/><circle class="car-dot" r="7"/></g>`;
    years.prepend(road);
    const rPaths = [...road.querySelectorAll("path")];
    const rFill = road.querySelector(".road-fill");
    const rClip = road.querySelector("clipPath rect");
    const rPins = road.querySelector(".road-pins");
    const rCar = road.querySelector(".road-car");
    let roadLen = 0, roadLUT = [], pins = [];

    function buildRoad() {
      road.style.height = "0px"; // so an old, taller road doesn't hold the measured height open
      const W = years.clientWidth, H = years.scrollHeight;
      road.setAttribute("viewBox", `0 0 ${W} ${H}`);
      road.style.height = H + "px";
      const base = years.getBoundingClientRect();
      // One stop per card (measured on the <li>: the card itself is shifted while it animates in)
      const stops = $$(".item:not(.hide)").map((li) => {
        const r = li.getBoundingClientRect();
        const left = li.classList.contains("left");
        const y = r.top - base.top + Math.min(90, r.height / 2);
        const x = narrow.matches ? (left ? 16 : 34) : W * (left ? 0.41 : 0.59);
        const edge = narrow.matches || !left ? r.left - base.left : r.right - base.left;
        return { x, y, edge, li };
      });
      if (!stops.length || !W) {
        rPaths.forEach((p) => p.setAttribute("d", ""));
        rPins.innerHTML = "";
        roadLen = 0;
        return;
      }
      const startX = narrow.matches ? 25 : W / 2;
      let d = `M${startX},0`, prev = { x: startX, y: 0 };
      // Vertical-tangent cubic curves between stops give smooth S-bends
      [...stops, { x: startX, y: Math.min(stops.at(-1).y + 120, H) }].forEach((p) => {
        const dy = p.y - prev.y;
        d += ` C${prev.x},${prev.y + dy * 0.55} ${p.x},${p.y - dy * 0.55} ${p.x},${p.y}`;
        prev = p;
      });
      rPaths.forEach((p) => p.setAttribute("d", d));
      roadLen = rFill.getTotalLength();
      rClip.setAttribute("width", W + 100);
      // y -> distance-along-road lookup (the path only ever goes down, so y is monotonic)
      roadLUT = [];
      for (let i = 0; i <= 240; i++) {
        const l = (roadLen * i) / 240;
        roadLUT.push([rFill.getPointAtLength(l).y, l]);
      }
      // A pin where the road meets each card, with a short dashed spur across to it
      rPins.innerHTML = stops
        .map((s) => `<g class="pin ${s.li.dataset.type}${s.li.classList.contains("in") ? " in" : ""}"><line x1="${s.x}" y1="${s.y}" x2="${s.edge}" y2="${s.y}"/><circle cx="${s.x}" cy="${s.y}" r="8"/></g>`)
        .join("");
      pins = stops.map((s, k) => [s.li, rPins.children[k]]);
    }
    const lenAtY = (y) => {
      if (!roadLUT.length || y <= roadLUT[0][0]) return 0;
      for (let i = 1; i < roadLUT.length; i++)
        if (roadLUT[i][0] >= y) {
          const [y0, l0] = roadLUT[i - 1], [y1, l1] = roadLUT[i];
          return l0 + ((y - y0) / (y1 - y0 || 1)) * (l1 - l0);
        }
      return roadLen;
    };

    let sraf = 0;
    function onScroll() {
      if (sraf || !host.isConnected) return;
      sraf = requestAnimationFrame(() => {
        sraf = 0;
        if (roadLen) {
          // Travelled up to 60% down the screen
          const l = reduceMotion.matches ? roadLen : lenAtY(innerHeight * 0.6 - years.getBoundingClientRect().top);
          const pt = rFill.getPointAtLength(Math.max(0.01, l));
          rClip.setAttribute("height", Math.max(0, pt.y));
          rCar.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
          rCar.classList.toggle("parked", l <= 0.5 || l >= roadLen - 0.5);
          pins.forEach(([li, g]) => g.classList.toggle("in", li.classList.contains("in")));
        }
        if (reduceMotion.matches) return;
        $$(".year-ghost").forEach((g) => {
          g.style.transform = `translateY(${(g.parentElement.getBoundingClientRect().top * -0.18).toFixed(1)}px)`;
        });
        $$(".shots").forEach((s) => {
          const b = s.getBoundingClientRect();
          if (b.bottom < 0 || b.top > innerHeight) return;
          s.style.setProperty("--par", (((b.top + b.height / 2 - innerHeight / 2) / innerHeight) * -10).toFixed(1) + "px");
        });
      });
    }
    const relayout = () => {
      buildRoad();
      movePill();
      onScroll();
    };
    on(window, "scroll", onScroll, { passive: true });
    on(window, "resize", relayout);
    on(window, "load", relayout);
    document.fonts?.ready.then(() => host.isConnected && relayout());
    const ro = new ResizeObserver(relayout);
    ro.observe(years);
    cleanups.push(() => ro.disconnect());
    relayout();

    /* Cards with several photos cross-fade every few seconds while on screen */
    const visibleShots = new Set();
    const shotIO = new IntersectionObserver((entries) =>
      entries.forEach((en) => (en.isIntersecting ? visibleShots.add(en.target) : visibleShots.delete(en.target))),
    );
    $$(".shots").forEach((s) => s.querySelectorAll("img").length > 1 && shotIO.observe(s));
    cleanups.push(() => shotIO.disconnect());
    if (!reduceMotion.matches) {
      const timer = setInterval(() => {
        visibleShots.forEach((s) => {
          if (s.matches(":hover")) return;
          const imgs = [...s.querySelectorAll("img")], dots = [...s.querySelectorAll(".dots i")];
          const cur = imgs.findIndex((im) => im.classList.contains("on"));
          const next = (cur + 1) % imgs.length;
          imgs[cur].classList.remove("on");
          imgs[next].classList.add("on");
          dots.forEach((d, k) => d.classList.toggle("on", k === next));
        });
      }, 3200);
      cleanups.push(() => clearInterval(timer));
    }

    /* Cards tilt toward the pointer, with a soft spotlight under it */
    on(host, "pointermove", (e) => {
      const el = e.target.closest?.(".card-e");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", x + "px");
      el.style.setProperty("--my", y + "px");
      if (e.pointerType !== "mouse" || reduceMotion.matches) return;
      el.style.setProperty("--ry", ((x / r.width - 0.5) * 4).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((0.5 - y / r.height) * 4).toFixed(2) + "deg");
    });
    on(host, "pointerout", (e) => {
      const el = e.target.closest?.(".card-e");
      if (el && !el.contains(e.relatedTarget)) {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      }
    });

    /* Photos open in the lightbox */
    on(host, "click", (e) => {
      const g = e.target.closest("[data-gallery]");
      if (!g) return;
      const ev = EVENTS.find((x) => x.i === +g.dataset.gallery);
      const at = [...g.querySelectorAll("img")].findIndex((im) => im.classList.contains("on"));
      if (ev) lightbox().open(ev, Math.max(0, at), g);
    });

    return () => {
      cleanups.forEach((fn) => fn());
      lb?.close();
    };
  }

  window.Timeline = { mount, events, TYPES };
})();
