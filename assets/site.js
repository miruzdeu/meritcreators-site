/* ===== EDIT HERE ===== */
const CALENDLY_URL = "https://calendly.com/meritcreators/intro";
const EMAIL = "hello@meritcreators.com";
const WHATSAPP = "821065324411";
/* ===================== */

(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const enc = encodeURIComponent;

/* ---------- Header timeline: fills as you move through each chapter ---------- */
const links = $$(".chapters a");
if (links.length) {
  const parts = links.map(a => ({ a, el: $(a.getAttribute("href")) })).filter(p => p.el);
  let queued = false;
  const draw = () => {
    queued = false;
    const line = innerHeight * .4;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    let now = parts[0];
    const tops = parts.map(p => p.el.getBoundingClientRect().top);
    parts.forEach((p, i) => {
      const start = i ? tops[i] : tops[i] + Math.min(0, line - tops[i]);
      const end = i + 1 < parts.length ? tops[i + 1] : p.el.getBoundingClientRect().bottom;
      let f = i ? (line - start) / (end - start) : scrollY / Math.max(1, end + scrollY - line);
      f = atEnd ? 1 : Math.min(1, Math.max(0, f));
      p.a.style.setProperty("--p", f.toFixed(4));
      if (i && tops[i] <= line) now = p;
    });
    parts.forEach(p => p === now ? p.a.setAttribute("aria-current", "true") : p.a.removeAttribute("aria-current"));
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  addEventListener("load", ask);
  draw();
}

/* ---------- The visitor's tool name, used in every scene ---------- */
const DEFAULT = "Your tool";
let tool = DEFAULT;
const setTool = name => {
  tool = name.trim() || DEFAULT;
  $$("[data-tool]").forEach(e => { e.textContent = tool; });
  fitName();
};
/* Measure the name at a known size, then scale it to fill 84% of the monitor */
const fitName = () => $$(".scr-b").forEach(e => {
  e.style.setProperty("--fit", 10);
  const share = $("b", e).offsetWidth / e.offsetWidth;
  if (share) e.style.setProperty("--fit", Math.min(30, 8.4 / share).toFixed(2));
});

/* ---------- Hero player ---------- */
const player = $("#player");
let play = () => {}, seek = () => {};
if (player) {
  const LENGTH = 21000, AD = [.3, .72];
  const LINES = [
    [0, () => "Today I'm building an app in one afternoon."],
    [.15, () => "I'll show you every step."],
    [.3, () => "But first, this video is sponsored by " + (tool === DEFAULT ? "you" : tool) + "."],
    [.45, () => "Here's how I use it on this project."],
    [.59, () => "The link is in the description."],
    [.72, () => "Okay, back to the build."],
    [.86, () => "Next up, the login screen."]
  ];
  const cap = $(".caption span", player), segs = $$(".track i", player), range = $("input", player), btn = $("button", player);
  const cuts = [0, AD[0], AD[1], 1];
  let t = .19, on = false, visible = true, last = 0, said = "";
  const paint = () => {
    const live = t >= AD[0] && t < AD[1];
    player.classList.toggle("live", live);
    segs.forEach((s, i) => s.style.setProperty("--p", Math.min(1, Math.max(0, (t - cuts[i]) / (cuts[i + 1] - cuts[i]))).toFixed(4)));
    const line = LINES.filter(l => t >= l[0]).pop()[1]();
    if (line !== said) { said = line; cap.textContent = line; }
    range.value = Math.round(t * 100);
    range.setAttribute("aria-valuetext", live ? "Sponsor segment" : t < AD[0] ? "Intro" : "Tutorial");
  };
  const tick = now => {
    if (!on || !visible) { last = 0; return; }
    if (last) t = (t + Math.min(100, now - last) / LENGTH) % 1;
    last = now; paint(); requestAnimationFrame(tick);
  };
  play = v => {
    const was = on; on = v;
    player.classList.toggle("paused", !v);
    btn.setAttribute("aria-label", v ? "Pause the example video" : "Play the example video");
    if (v && !was) { last = 0; requestAnimationFrame(tick); }
  };
  seek = v => { t = v; paint(); };
  btn.addEventListener("click", () => play(!on));
  range.addEventListener("input", () => seek(Math.min(.999, range.value / 100)));
  new IntersectionObserver(([e]) => { const v = visible; visible = e.isIntersecting; if (visible && !v && on) { last = 0; requestAnimationFrame(tick); } }).observe(player);
  if (calm) { seek(.36); play(false); } else { paint(); play(true); }

  const form = $("#try"), input = $("#toolname");
  const show = () => { setTool(input.value); if (t < AD[0] || t > .43) seek(.31); else paint(); };
  input.addEventListener("input", show);
  form.addEventListener("submit", e => {
    e.preventDefault(); show(); seek(.31); if (!calm) play(true);
    if (innerWidth <= 860) player.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
  });
}
setTool("");
document.fonts.ready.then(fitName);

/* ---------- The match ---------- */
const cloud = $("#cloud");
if (cloud) {
  const items = $$("li", cloud), tally = $("#tally");
  const pick = r => {
    let n = 0;
    items.forEach(li => { const f = li.dataset.for.split(" ").includes(r.value); li.classList.toggle("fit", f); n += f; });
    tally.innerHTML = "<b></b> Bigger type means a bigger audience. Yellow means the right one. These are example channel types.";
    $("b", tally).textContent = r.dataset.say + " fits " + n + " of these " + items.length + ".";
  };
  $$("input[name=kind]").forEach(r => { r.addEventListener("change", () => pick(r)); if (r.checked) pick(r); });
}

/* ---------- Shortlist and draft approval ---------- */
const list = $("#shortlist");
if (list) {
  const rows = $$(".who", list), sum = $("#sum");
  const count = () => {
    const y = $$(".yes[aria-pressed=true]", list).length, n = $$(".no[aria-pressed=true]", list).length;
    sum.textContent = y + n === 0 ? "Try it: say yes or no to each one." : y + (y === 1 ? " creator" : " creators") + " approved. " + (y + n < rows.length ? rows.length - y - n + " left to decide." : y ? "We take it from here." : "We go back and find better ones.");
  };
  rows.forEach(r => $$("button", r).forEach(b => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    $$("button", r).forEach(x => x.setAttribute("aria-pressed", x === b && on));
    r.classList.toggle("passed", b.classList.contains("no") && on);
    count();
  })));
}
const key = $("#key");
if (key) key.addEventListener("click", () => {
  const on = key.getAttribute("aria-pressed") !== "true";
  key.setAttribute("aria-pressed", on);
  $("#keysay").textContent = on ? "Approved. Now it can go live." : "Press to approve the draft";
});

/* ---------- Messages: open a ready-written draft, nothing is sent from here ---------- */
const openTab = url => { const w = open(url, "_blank"); if (w) { try { w.opener = null; } catch (x) {} } else location.href = url; };
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isAndroid = /Android/i.test(navigator.userAgent);
const mailto = m => "mailto:" + EMAIL + "?subject=" + enc(m.subject) + "&body=" + enc(m.body);
const wa = m => openTab("https://wa.me/" + WHATSAPP + "?text=" + enc(m.body));
const gmail = m => {
  if (isIOS) {
    const t = Date.now();
    location.href = "googlegmail:///co?to=" + enc(EMAIL) + "&subject=" + enc(m.subject) + "&body=" + enc(m.body);
    setTimeout(() => { if (!document.hidden && Date.now() - t < 2500) location.href = mailto(m); }, 1200);
  } else if (isAndroid) location.href = mailto(m);
  else openTab("https://mail.google.com/mail/?view=cm&fs=1&to=" + enc(EMAIL) + "&su=" + enc(m.subject) + "&body=" + enc(m.body));
};

const form = $("#form");
if (form) {
  const creator = form.dataset.kind === "creator";
  const el = id => $("#" + id), v = id => el(id).value.trim(), err = $("#err");
  const need = creator ? [["name", "your name"], ["email", "your email"], ["channel", "your YouTube channel"]] : [["name", "your name"], ["email", "your email"], ["company", "your company"]];
  const rows = creator ? [["Name", "name"], ["Email", "email"], ["Channel", "channel"], ["Average views", "views"]] : [["Name", "name"], ["Email", "email"], ["Company", "company"], ["Website", "site"], ["Budget", "budget"]];
  $$("input,select,textarea", form).forEach(x => x.addEventListener("input", () => x.removeAttribute("aria-invalid")));
  const build = () => {
    const bad = need.filter(([id]) => !v(id));
    if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) bad.push(["email", "a complete email address"]);
    need.forEach(([id]) => bad.some(b => b[0] === id) ? el(id).setAttribute("aria-invalid", "true") : el(id).removeAttribute("aria-invalid"));
    if (bad.length) { err.textContent = "Add " + bad.map(b => b[1]).join(", ") + " to continue."; el(bad[0][0]).focus(); return null; }
    err.textContent = "";
    const lines = rows.filter(([, id]) => v(id)).map(([k, id]) => k + ": " + v(id)).join("\n");
    return {
      subject: creator ? "Creator application: " + v("name") : "Campaign inquiry: " + v("company"),
      body: "Hi Merit Creators,\n\n" + (creator ? "I'm a YouTube creator interested in AI tool sponsorships." : "I'd like to talk about a YouTube creator campaign.") + "\n\n" + lines + (v("note") ? "\n\n" + v("note") : "") + "\n\nThanks,\n" + v("name")
    };
  };
  form.addEventListener("submit", e => { e.preventDefault(); const m = build(); if (m) gmail(m); });
  $("#viaWa").addEventListener("click", () => { const m = build(); if (m) wa(m); });
  $("#viaMail").addEventListener("click", e => { const m = build(); if (!m) { e.preventDefault(); return; } e.currentTarget.href = mailto(m); });
}

/* ---------- Booking: calendar or message ---------- */
const tabs = $$("[role=tab]");
const choose = (tab, focus) => {
  tabs.forEach(t => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; $("#" + t.getAttribute("aria-controls")).hidden = !on; });
  if (focus) tab.focus();
  const company = $("#company");
  if (company && !company.value && tool !== DEFAULT) company.value = tool;
};
if (tabs.length) {
  $(".tabs").hidden = false;
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => choose(t));
    t.addEventListener("keydown", e => { if (/^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); choose(tabs[(i + 1) % 2], true); } });
  });
  const byHash = () => { if (/^#(contact|form)$/.test(location.hash)) { choose(tabs[1]); $("#book").scrollIntoView(); } };
  choose(tabs[0]); byHash(); addEventListener("hashchange", byHash);
}
const cal = $("#cal");
if (cal && CALENDLY_URL) {
  /* Loads only when the visitor gets near it. If it is blocked, the direct links underneath stay usable. */
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js"; s.async = true;
    s.onload = () => {
      const d = document.createElement("div"); d.className = "calendly-inline-widget"; cal.append(d);
      window.Calendly.initInlineWidget({ url: CALENDLY_URL + "?hide_gdpr_banner=1&primary_color=000000", parentElement: d });
    };
    document.body.append(s);
  }, { rootMargin: "1200px" });
  io.observe(cal);
}
})();
