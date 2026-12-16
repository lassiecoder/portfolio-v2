// /connect — link-in-bio page. Theme toggle and inspector cursor mirror main.js so the page
// behaves like the rest of the portfolio; the rest is this page's own motion.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

$("#year").textContent = new Date().getFullYear();

/* ---------- Toast ---------- */
const toastEl = $("#toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

/* ---------- Top bar gets glass once the page scrolls ---------- */
const topBar = $(".c-top");
const onScroll = () => topBar.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Name: split into letters for a staggered drop-in ---------- */
if (!reduceMotion.matches) {
  let c = 0;
  $$("[data-split]").forEach((el) => {
    const text = el.textContent;
    el.textContent = "";
    for (const ch of text) {
      const s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--c", c++);
      s.textContent = ch;
      el.appendChild(s);
    }
  });
}

/* ---------- Typewriter role line ---------- */
const typer = $("#typer");
const ROLES = [
  "SDE2 · Mobile & Web",
  "Senior Mobile Developer",
  "Senior Frontend Engineer",
  "Author · AI + Gemini e-book",
  "Tech Speaker · Tech Content Writer",
  "Open source contributor",
];
if (!reduceMotion.matches) {
  let r = 0,
    i = ROLES[0].length,
    deleting = true;
  const tick = () => {
    if (deleting) {
      i--;
      if (i <= 0) {
        deleting = false;
        r = (r + 1) % ROLES.length;
      }
    } else {
      i++;
    }
    typer.textContent = ROLES[r].slice(0, Math.max(i, 0));
    let wait = deleting ? 32 : 60;
    if (!deleting && i >= ROLES[r].length) {
      deleting = true;
      wait = 2200;
    }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2600);
}

/* ---------- Live Bangalore clock ---------- */
const clock = $("#clock");
const fmt = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});
const setClock = () =>
  (clock.textContent = fmt.format(new Date()).toUpperCase());
setClock();
setInterval(setClock, 15000);

/* ---------- Background: light up the dot grid under the pointer ---------- */
const grid = $(".bg-grid");
let gx = 0,
  gy = 0,
  graf = 0;
addEventListener(
  "pointermove",
  (e) => {
    gx = e.clientX;
    gy = e.clientY;
    if (!graf)
      graf = requestAnimationFrame(() => {
        graf = 0;
        grid.style.setProperty("--px", gx + "px");
        grid.style.setProperty("--py", gy + "px");
      });
  },
  { passive: true },
);

/* ---------- Cards: tilt, spotlight and click ripple ---------- */
$$(".c-feat, .lk").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left,
      y = e.clientY - r.top;
    el.style.setProperty("--mx", x + "px");
    el.style.setProperty("--my", y + "px");
    if (e.pointerType !== "mouse" || reduceMotion.matches) return;
    const tilt = el.classList.contains("lk") ? 3 : 5; // wide rows tilt less
    el.style.setProperty(
      "--ry",
      ((x / r.width - 0.5) * tilt).toFixed(2) + "deg",
    );
    el.style.setProperty(
      "--rx",
      ((0.5 - y / r.height) * tilt).toFixed(2) + "deg",
    );
  });
  el.addEventListener("pointerleave", () => {
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  });
  el.addEventListener("pointerdown", (e) => {
    if (reduceMotion.matches) return;
    const r = el.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.left = e.clientX - r.left + "px";
    dot.style.top = e.clientY - r.top + "px";
    el.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  });
});

/* ---------- Copy email ---------- */
const copyBtn = $("#copyEmail");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.classList.add("copied");
    toast("Email copied ✓");
    setTimeout(() => copyBtn.classList.remove("copied"), 1800);
  } catch {
    location.href = "mailto:" + email;
  }
});

/* ---------- Share ---------- */
$("#shareBtn").addEventListener("click", async () => {
  const data = { title: document.title, url: location.origin + "/connect" };
  if (navigator.share) {
    try {
      await navigator.share(data);
    } catch {}
    return;
  }
  try {
    await navigator.clipboard.writeText(data.url);
    toast("Link copied ✓");
  } catch {
    toast(data.url);
  }
});

/* ---------- Theme toggle (same circular reveal as the portfolio) ---------- */
const themeBtn = $("#themeToggle");
const themeMeta = $('meta[name="theme-color"]');
function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeBtn.setAttribute("aria-pressed", dark);
  themeBtn.setAttribute(
    "aria-label",
    dark ? "Switch to light theme" : "Switch to dark theme",
  );
  themeMeta.setAttribute("content", dark ? "#0b0b0c" : "#ffffff");
}
let currentTheme = root.dataset.theme === "dark" ? "dark" : "light";
setTheme(currentTheme);
themeBtn.addEventListener("click", () => {
  const next = (currentTheme = currentTheme === "dark" ? "light" : "dark");
  try {
    localStorage.setItem("theme", next);
  } catch {}
  if (reduceMotion.matches) return setTheme(next);
  if (!document.startViewTransition) {
    root.classList.add("theme-fade");
    setTheme(next);
    setTimeout(() => root.classList.remove("theme-fade"), 550);
    return;
  }
  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2,
    y = r.top + r.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  document
    .startViewTransition(() => setTheme(next))
    .ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 750,
          easing: "cubic-bezier(.22, 1, .36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {}
  if (!saved) setTheme((currentTheme = e.matches ? "dark" : "light"));
});

/* ---------- Inspector cursor (as on the portfolio) ---------- */
const insp = $(".insp");
if (finePointer.matches) {
  const cross = $(".insp-cross", insp),
    box = $(".insp-box", insp),
    label = $(".insp-label", insp);
  const resolve = (el) => el?.closest?.("a, button") || null;
  const PAD = 6;
  let target = null,
    raf = 0,
    px = -1,
    py = -1,
    inside = false;
  const hitTest = () =>
    inside && px >= 0 ? resolve(document.elementFromPoint(px, py)) : null;
  const setTarget = (el) => {
    if (el === target) return;
    target = el;
    insp.classList.toggle("has-target", !!el);
    if (el && !raf) raf = requestAnimationFrame(place);
  };
  function place() {
    raf = 0;
    if (!target) return;
    let r = target.isConnected ? target.getBoundingClientRect() : null;
    if (!r || px < r.left || px > r.right || py < r.top || py > r.bottom) {
      const next = hitTest();
      setTarget(next);
      if (!next) return;
      r = next.getBoundingClientRect();
    }
    box.style.left = r.left - PAD + "px";
    box.style.top = r.top - PAD + "px";
    box.style.width = r.width + PAD * 2 + "px";
    box.style.height = r.height + PAD * 2 + "px";
    label.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
    const below = r.bottom + PAD + 24 < innerHeight;
    label.style.left =
      Math.max(
        6,
        Math.min(
          r.right + PAD - label.offsetWidth,
          innerWidth - label.offsetWidth - 6,
        ),
      ) + "px";
    label.style.top =
      (below ? r.bottom + PAD + 6 : r.top - PAD - 6 - label.offsetHeight) +
      "px";
    raf = requestAnimationFrame(place);
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("insp-on");
      px = e.clientX;
      py = e.clientY;
      inside = true;
      cross.style.opacity = 1;
      cross.style.translate = `${px}px ${py}px`;
    },
    { passive: true },
  );
  addEventListener(
    "pointerover",
    (e) => e.pointerType === "mouse" && setTarget(resolve(e.target)),
  );
  addEventListener("scroll", () => setTarget(hitTest()), { passive: true });
  const hide = () => {
    inside = false;
    setTarget(null);
    cross.style.opacity = 0;
  };
  root.addEventListener("pointerleave", hide);
  addEventListener("blur", hide);
  addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    insp.classList.add("is-down");
    const ring = document.createElement("span");
    ring.className = "insp-ping";
    document.body.appendChild(ring);
    const at = (s) => `translate(${e.clientX}px, ${e.clientY}px) scale(${s})`;
    ring.animate(
      [
        { transform: at(0.15), opacity: 1 },
        { transform: at(1), opacity: 0 },
      ],
      {
        duration: reduceMotion.matches ? 200 : 520,
        easing: "cubic-bezier(.2,.7,.3,1)",
      },
    ).onfinish = () => ring.remove();
  });
  addEventListener("pointerup", () => insp.classList.remove("is-down"));
  addEventListener(
    "touchstart",
    () => {
      root.classList.remove("insp-on");
      setTarget(null);
    },
    { passive: true },
  );
}
