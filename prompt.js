/* "Prompt" tab: pick topics and content types, then copy, download or send just that part of the knowledge base to an
   AI chatbot. Data: prompt/pieces.json (built by tools/build-prompt.js), one .md per piece in prompt/, and the full
   file prompt.md. Exposes window.renderPrompt(). */
(function () {
"use strict";
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const SITE = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(location.origin) ? "https://formal-methods.vercel.app/" : new URL(".", location.href).href;
const fmt = (n) => n.toLocaleString("en-GB");
const tok = (n) => Math.max(1, Math.round(n / 3600)) + "k tokens";

const TYPES = [
  { id: "exp", name: "Explanations", tip: "Lesson points, machine walkthroughs, coursework and animation guides" },
  { id: "qa", name: "Practice Q&A", tip: "Practice questions with worked answers" },
  { id: "gl", name: "Glossary", tip: "Symbols and words with their Atelier B spelling" },
  { id: "guide", name: "Study guide", tip: "The Lectures 3–5 study guide (comes with L3, L4 or L5)" },
  { id: "src", name: "Slide text", tip: "The raw text of the slides, notes, tutorials and coursework brief" }
];
const ALL_TYPES = TYPES.map((t) => t.id);

/* Free-plan sizes, in characters. paste: fine to paste in one message. max: still workable as an attached file.
   These are estimates; the services change their limits often. */
const BOTS = [
  { name: "ChatGPT", url: (q) => "https://chatgpt.com/?q=" + q, paste: 40000, max: 600000 },
  { name: "Claude", url: (q) => "https://claude.ai/new?q=" + q, paste: 300000, max: 600000 },
  { name: "Gemini", url: () => "https://gemini.google.com/app", paste: 2000000, max: 3000000, noLink: true },
  { name: "Perplexity", url: (q) => "https://www.perplexity.ai/search?q=" + q, paste: 40000, max: 300000 },
  { name: "Copilot", url: (q) => "https://copilot.microsoft.com/?q=" + q, paste: 10000, max: 100000 },
  { name: "Grok", url: (q) => "https://grok.com/?q=" + q, paste: 100000, max: 400000 }
];
const URL_MAX = 7500;   /* longest encoded prompt we put in a link; addresses much longer than this get cut */

const PRESETS = [
  { id: "all", name: "Everything", types: ALL_TYPES, exam: false, topics: null },
  { id: "lite", name: "Lite (no slide text)", types: ["exp", "qa", "gl"], exam: false, topics: null },
  { id: "exam", name: "Exam pack", types: ["exp", "qa"], exam: true, topics: ["L1", "L2", "L3", "L4", "L5", "L7", "L8"] },
  { id: "cw", name: "Coursework only", types: ALL_TYPES, exam: false, topics: ["CW", "ANIM", "CODE"] },
  { id: "none", name: "Clear", types: null, exam: null, topics: [] }
];

let D = null, loading = null;
const load = () => loading || (loading = fetch("prompt/pieces.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => (D = j)));

/* ── Selection: which sub-items (topic:sub), which types, full or exam-only lessons. Saved on this device. ── */
const KEY = "fmr:prompt:sel";
let sel = null;
const key = (t, s) => t + ":" + s;
function allSubs(topicIds) { const o = []; for (const t of D.topics) if (!topicIds || topicIds.includes(t.id)) for (const s of t.subs) o.push(key(t.id, s.id)); return o; }
function loadSel() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.subs)) return { subs: new Set(s.subs), types: new Set(s.types), exam: !!s.exam }; } catch (e) { /* storage unavailable */ }
  return { subs: new Set(allSubs()), types: new Set(["exp", "qa", "gl"]), exam: false };
}
function saveSel() { try { localStorage.setItem(KEY, JSON.stringify({ subs: [...sel.subs], types: [...sel.types], exam: sel.exam })); } catch (e) { /* storage unavailable */ } }

const topicOn = (t) => t.subs.some((s) => sel.subs.has(key(t.id, s.id)));
const pieceText = (p) => (sel.exam && p.exam ? p.exam : p.md);
const pieceFile = (p) => p.id + (sel.exam && p.exam ? "-exam" : "") + ".md";
/* The pieces a selection includes, grouped by topic, in type order. The shared study guide comes once. */
function chosen(s = sel, types = s.types) {
  const groups = [], seen = new Set();
  for (const t of D.topics) {
    const on = t.subs.some((x) => s.subs.has(key(t.id, x.id)));
    if (!on) continue;
    const ps = [];
    for (const ty of TYPES) for (const p of D.pieces) {
      if (p.topic !== t.id || p.type !== ty.id || !types.has(p.type)) continue;
      if (p.sub ? !s.subs.has(key(t.id, p.sub)) : false) continue;
      if (p.shared) { if (seen.has(p.shared)) continue; seen.add(p.shared); }
      ps.push(p);
    }
    if (ps.length) groups.push({ t, ps });
  }
  return groups;
}
function assemble(question) {
  const g = chosen();
  if (!g.length) return "";
  let s = D.preamble + "\n**Topics in this selection:** " + g.map((x) => x.t.name).join("; ") + "." +
    (sel.exam ? " Lessons show only their exam-tagged points." : "") + "\n";
  for (const { t, ps } of g) s += "\n---\n\n## " + t.name + "\n\n" + ps.map(pieceText).join("\n");
  if (question) s += "\n---\n\nMy question: " + question + "\n";
  return s;
}
function fileName() {
  const g = chosen(); const full = D.topics.every((t) => t.subs.every((s) => sel.subs.has(key(t.id, s.id))));
  let n = "FM-" + (full ? "all" : g.map(({ t }) => t.id + (t.subs.length > 1 && !t.subs.every((s) => sel.subs.has(key(t.id, s.id))) ? "part" : "")).join("-"));
  if (sel.types.size < ALL_TYPES.length) n += "-" + [...sel.types].join("-");
  if (sel.exam) n += "-exam";
  return n.slice(0, 80) + ".md";
}

/* Short prompt for a link: the chatbot reads the piece files itself. Falls back to naming the topics. */
function linkPrompt(question) {
  const g = chosen();
  const head = HEAD + "If you can't open a link, tell me and I'll paste the text.\n\n";
  const tail = question ? `\n\nMy question: ${question}` : `\n\nReply "Ready" when you've read it.`;
  const urls = g.flatMap(({ ps }) => ps.map((p) => SITE + "prompt/" + pieceFile(p)));
  const a = head + "Read these files, which hold the topics I picked (" + g.map((x) => x.t.name).join("; ") + "):\n" + urls.join("\n") + tail;
  /* Chatbots open only a handful of links per message, so a long list points at the whole file instead. */
  if (urls.length <= MAX_LINKS && encodeURIComponent(a).length <= URL_MAX) return a;
  return head + "Read " + SITE + "prompt.md (my whole course as one file) but focus on these topics: " + g.map((x) => x.t.name).join("; ") + "." + tail;
}
const HEAD = "You are my tutor for the University of Westminster module 6SENG005W Formal Methods (B-Method, Atelier B, ProB). " +
  "Answer from my course material first, using its B ASCII notation and citing slides like (L3-12). ";
const MAX_LINKS = 10;
/* The selection without the long instructions block, short enough to travel inside a link when the selection is small. */
function inlinePrompt(question) {
  const g = chosen(); if (!g.length) return "";
  let s = HEAD + "Here is the material for the topics I picked.\n";
  for (const { t, ps } of g) s += "\n## " + t.name + "\n\n" + ps.map(pieceText).join("\n");
  return s + (question ? `\n---\nMy question: ${question}` : `\n---\nReply "Ready" when you've read it.`);
}

async function copy(s) {
  try { await navigator.clipboard.writeText(s); return true; }
  catch (e) {
    const ta = document.createElement("textarea"); ta.value = s; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e2) { /* blocked */ }
    ta.remove(); return ok;
  }
}
function flash(msg) {
  const el = $("pr-status"); el.textContent = msg; el.hidden = false;
  clearTimeout(flash.t); flash.t = setTimeout(() => (el.hidden = true), 9000);
}

/* ── Small Markdown renderer for these files: headings, lists, tables, code, quotes, bold, inline code, links ── */
const slug = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-");
const inline = (s) => s.split(/(`[^`]*`)/).map((p) => {
  if (/^`[^`]*`$/.test(p) && p.length > 1) return "<code>" + esc(p.slice(1, -1)) + "</code>";
  return esc(p)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s).,:;]|$)/g, "$1<i>$2</i>")
    .replace(/(^|[\s(])_\(([^)]*)\)_/g, '$1<span class="pr-src">($2)</span>')
    .replace(/(https?:\/\/[^\s)<]+[^\s)<.,;:])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
}).join("");
function render(mdText, openParts) {
  const L = mdText.split("\n"), html = [];
  let i = 0, list = [], openPart = false;
  const flushList = () => { if (list.length) { html.push("<ul>" + list.map((x) => `<li>${inline(x.t)}${x.sub.length ? "<ul>" + x.sub.map((s) => `<li>${inline(s)}</li>`).join("") + "</ul>" : ""}</li>`).join("") + "</ul>"); list = []; } };
  while (i < L.length) {
    const l = L[i];
    if (/^```/.test(l)) {
      flushList(); const buf = []; i++;
      while (i < L.length && !/^```/.test(L[i])) buf.push(L[i++]);
      html.push("<pre><code>" + esc(buf.join("\n")) + "</code></pre>"); i++; continue;
    }
    let m;
    if ((m = l.match(/^(#{1,6}) (.*)$/))) {
      flushList(); const n = m[1].length, t = m[2];
      if (n === 1) { i++; continue; }
      if (n === 2) {
        if (openPart) html.push("</div></details>");
        html.push(`<details class="pr-part" id="pr-${slug(t)}"${openParts ? " open" : ""}><summary><h2>${inline(t)}</h2></summary><div class="pr-body">`);
        openPart = true;
      } else html.push(`<h${n}>${inline(t)}</h${n}>`);
      i++; continue;
    }
    if (/^\|/.test(l)) {
      flushList(); const rows = [];
      while (i < L.length && /^\|/.test(L[i])) rows.push(L[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => inline(c.trim().replace(/\\\|/g, "|")));
      const body = rows.filter((r, k) => k !== 1 || !/^\|[\s-|]+\|$/.test(r));
      html.push('<div class="pr-tbl"><table><thead><tr>' + cells(body[0]).map((c) => `<th>${c}</th>`).join("") + "</tr></thead><tbody>" +
        body.slice(1).map((r) => "<tr>" + cells(r).map((c) => `<td>${c}</td>`).join("") + "</tr>").join("") + "</tbody></table></div>");
      continue;
    }
    if ((m = l.match(/^(\s*)(?:- |\d+\. )(.*)$/))) {
      if (m[1].length >= 2 && list.length) list[list.length - 1].sub.push(m[2]); else list.push({ t: m[2], sub: [] });
      i++; continue;
    }
    flushList();
    if (/^---\s*$/.test(l) || !l.trim()) { i++; continue; }
    if (/^> /.test(l)) { html.push("<blockquote>" + inline(l.slice(2)) + "</blockquote>"); i++; continue; }
    const buf = [l]; i++;
    while (i < L.length && L[i].trim() && !/^(#{1,6} |```|\||\s*- |\d+\. |> )/.test(L[i])) buf.push(L[i++]);
    html.push("<p>" + buf.map(inline).join("<br>") + "</p>");
  }
  flushList(); if (openPart) html.push("</div></details>");
  return html.join("\n");
}

/* ── Picker ── */
function paintPicker() {
  $("pr-presets").innerHTML = PRESETS.map((p) => `<button class="btn sm" data-preset="${p.id}">${esc(p.name)}</button>`).join("");
  $("pr-types").innerHTML = TYPES.map((t) => `<button class="btn sm pr-chip" data-type="${t.id}" title="${esc(t.tip)}" aria-pressed="false">${esc(t.name)}</button>`).join("") +
    `<span class="pr-sep" aria-hidden="true"></span><button class="btn sm pr-chip" id="pr-exam" aria-pressed="false" title="Lessons keep only the points tagged Exam">Exam points only</button>`;
  $("pr-topics").innerHTML = D.topics.map((t) => {
    const many = t.subs.length > 1;
    return `<div class="pr-topic" data-topic="${t.id}">
      <div class="pr-trow">
        <label><input type="checkbox" data-t="${t.id}"> <span>${esc(t.name)}</span></label>
        <span class="pr-n" data-tn="${t.id}"></span>
        ${many ? `<button class="pr-more" type="button" aria-expanded="false" aria-label="Show the parts of ${esc(t.name)}">${t.subs.length} parts ▾</button>` : ""}
      </div>
      ${many ? `<div class="pr-subs" hidden>${t.subs.map((s) => `<label><input type="checkbox" data-s="${key(t.id, s.id)}"> <span>${esc(s.name)}</span> <span class="pr-n" data-sn="${key(t.id, s.id)}"></span></label>`).join("")}</div>` : ""}
    </div>`;
  }).join("");

  $("pr-presets").onclick = (e) => {
    const b = e.target.closest("[data-preset]"); if (!b) return;
    const p = PRESETS.find((x) => x.id === b.dataset.preset);
    if (p.topics) sel.subs = new Set(allSubs(p.topics.length ? p.topics : [])); else sel.subs = new Set(allSubs());
    if (p.types) sel.types = new Set(p.types);
    if (p.exam !== null) sel.exam = p.exam;
    changed();
  };
  $("pr-types").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "pr-exam") sel.exam = !sel.exam;
    else { const t = b.dataset.type; sel.types.has(t) ? sel.types.delete(t) : sel.types.add(t); }
    changed();
  };
  $("pr-topics").onchange = (e) => {
    const c = e.target; if (c.type !== "checkbox") return;
    if (c.dataset.t) { for (const s of D.topics.find((x) => x.id === c.dataset.t).subs) c.checked ? sel.subs.add(key(c.dataset.t, s.id)) : sel.subs.delete(key(c.dataset.t, s.id)); }
    else if (c.dataset.s) c.checked ? sel.subs.add(c.dataset.s) : sel.subs.delete(c.dataset.s);
    changed();
  };
  $("pr-topics").onclick = (e) => {
    const b = e.target.closest(".pr-more"); if (!b) return;
    const box = b.closest(".pr-topic").querySelector(".pr-subs"), open = box.hidden;
    box.hidden = !open; b.setAttribute("aria-expanded", String(open)); b.textContent = b.textContent.replace(/[▾▴]/, open ? "▴" : "▾");
  };
}
function paintState() {
  for (const b of $("pr-types").querySelectorAll("[data-type]")) b.setAttribute("aria-pressed", String(sel.types.has(b.dataset.type)));
  $("pr-exam").setAttribute("aria-pressed", String(sel.exam));
  for (const t of D.topics) {
    const on = t.subs.filter((s) => sel.subs.has(key(t.id, s.id))).length;
    const c = $("pr-topics").querySelector(`[data-t="${t.id}"]`);
    c.checked = on === t.subs.length; c.indeterminate = on > 0 && on < t.subs.length;
    const one = { subs: new Set(t.subs.map((s) => key(t.id, s.id))) };
    const n = chosen(one, sel.types).reduce((a, g) => a + g.ps.reduce((b, p) => b + pieceText(p).length, 0), 0);
    $("pr-topics").querySelector(`[data-tn="${t.id}"]`).textContent = n ? fmt(n) : "—";
    for (const s of t.subs) {
      const c2 = $("pr-topics").querySelector(`[data-s="${key(t.id, s.id)}"]`); if (!c2) continue;
      c2.checked = sel.subs.has(key(t.id, s.id));
      const n2 = D.pieces.filter((p) => p.topic === t.id && p.sub === s.id && sel.types.has(p.type)).reduce((a, p) => a + pieceText(p).length, 0);
      $("pr-topics").querySelector(`[data-sn="${key(t.id, s.id)}"]`).textContent = n2 ? fmt(n2) : "";
    }
  }
}
function paintMeter(text) {
  const n = text.length;
  $("pr-size").textContent = n ? `${fmt(n)} characters · about ${tok(n)}` : "Nothing selected";
  $("pr-fit").innerHTML = n ? BOTS.map((b) => {
    const st = n <= b.paste ? ["ok", "paste"] : n <= b.max ? ["mid", "attach file"] : ["no", "too big"];
    return `<span class="pr-badge ${st[0]}" title="Free plan, estimated">${b.name}: ${st[1]}</span>`;
  }).join("") : "";
  for (const b of document.querySelectorAll("#pr-actions button, #pr-bots button")) b.disabled = !n;
}
let pv = 0;
function changed() {
  saveSel(); paintState();
  const text = assemble("");
  paintMeter(text);
  clearTimeout(pv); pv = setTimeout(() => {   /* render after the clicks settle; a big selection takes a moment */
    const g = chosen();
    $("pr-doc").innerHTML = text ? render(text, g.length <= 2) : '<p class="note">Pick at least one topic and one content type.</p>';
  }, 200);
}

function paintActions() {
  $("pr-bots").innerHTML = BOTS.map((b, i) => `<button class="btn" data-bot="${i}">${esc(b.name)}</button>`).join("");
  $("pr-bots").onclick = async (e) => {
    const el = e.target.closest("[data-bot]"); if (!el) return;
    const b = BOTS[+el.dataset.bot], q = $("pr-q").value.trim(), full = assemble(q);
    if (!full) return;
    let msg, url;
    if (b.noLink) url = b.url();
    else if (encodeURIComponent(inlinePrompt(q)).length <= URL_MAX) { url = b.url(encodeURIComponent(inlinePrompt(q))); msg = `${b.name} opened with your whole selection already typed in. Press Enter there to send it.`; }
    else { url = b.url(encodeURIComponent(linkPrompt(q))); msg = null; }
    const w = window.open(url, "_blank"); if (w) w.opener = null;   /* "noopener" in window.open would make it return null */
    const ok = await copy(full);
    if (b.noLink) msg = ok ? `${b.name} can't take a prompt in its link. Your selection is copied: click the ${b.name} message box and press Ctrl+V (⌘V on Mac).` : `Couldn't copy. Use Download and attach the file in ${b.name}.`;
    else if (!msg) msg = `${b.name} opened with a short prompt that links to the parts you picked. Your full selection is also copied: if ${b.name} can't open the links, paste it (Ctrl+V) or attach the downloaded file.`;
    if (full.length > b.paste) msg += ` This selection is big for ${b.name}'s free plan (${fmt(full.length)} characters), so attaching the downloaded file works better than pasting.`;
    if (!w) msg = "Your browser blocked the new tab. Allow pop-ups for this site, or copy the selection and open the chatbot yourself.";
    flash(msg);
  };
  $("pr-copy").onclick = async () => { const t = assemble($("pr-q").value.trim()); flash(t && await copy(t) ? `Copied ${fmt(t.length)} characters. Paste them into any chatbot.` : "Couldn't copy. Use Download instead."); };
  $("pr-copy-short").onclick = async () => flash(await copy(linkPrompt($("pr-q").value.trim())) ? "Copied a short prompt with links to the parts you picked." : "Couldn't copy.");
  $("pr-dl").onclick = () => {
    const t = assemble($("pr-q").value.trim()); if (!t) return;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/markdown;charset=utf-8" }));
    a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    flash("Downloaded " + a.download + ". Attach it in the chatbot's message box.");
  };
  $("pr-expand").onclick = () => { const all = $("pr-doc").querySelectorAll("details.pr-part"), open = [...all].some((d) => !d.open); all.forEach((d) => (d.open = open)); $("pr-expand").textContent = open ? "Collapse all" : "Expand all"; };
}

window.renderPrompt = async function () {
  if (D && sel) return;
  $("pr-doc").innerHTML = '<p class="note">Loading…</p>';
  try { await load(); }
  catch (e) { $("pr-doc").innerHTML = '<p class="note">Couldn\'t load the topics. Check your connection and open the tab again.</p>'; loading = null; return; }
  sel = loadSel();
  paintPicker(); paintActions(); changed();
};
if (document.body.dataset.mode === "prompt") window.renderPrompt();
})();
