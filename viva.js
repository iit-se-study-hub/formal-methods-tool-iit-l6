/* Viva Prep tab: renders VIVA_PREP (from decoder/viva.js, shared with the decoder artifact) as accordions grouped by topic.
   The page is built ONCE. Search and the topic chips only show/hide cards and mark matches, so the search box is never
   replaced while you type: on Android and tablets the on-screen keyboard stays open and nothing jumps.
   In the data, `x` is code and **x** is bold. */
(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fmt = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  /* Longer answers: a blank line starts a new paragraph, and a block of "- " lines becomes a bullet list. */
  /* A block of "@ expr :: items :: note" lines draws sequences as rows of boxes. Items are split by " ; ";
     "[...]" marks a sequence (drawn in brackets), "+item" is newly added (green), "-item" is dropped (crossed out). */
  const seqRow = (l) => {
    const [ex, items = "", note = ""] = l.slice(2).split(" :: ");
    let s = items.trim(); const isSeq = s.startsWith("[") && s.endsWith("]");
    const isSet = s.startsWith("{") && s.endsWith("}"); if (isSeq || isSet) s = s.slice(1, -1).trim();
    if ((isSeq || isSet) && !s) return `<div class="vv-srow"><div class="vv-shead"><code>${esc(ex)}</code>${note ? `<small>${fmt(note)}</small>` : ""}</div><div class="vv-chips2"><span class="empty">${isSeq ? "[ ] empty" : "{ } empty"}</span></div></div>`;
    /* each box shows the pair's place in the queue (1 = oldest), so the order is visible */
    const chips = s.split(" ; ").map((x) => x.trim()).map((x, i) => {
      const cls = x[0] === "+" ? "add" : x[0] === "-" ? "drop" : "", txt = cls ? x.slice(1) : x;
      return `<span${cls ? ` class="${cls}"` : ""}>${isSeq ? `<i>${i + 1}</i>` : ""}${esc(txt.replace(/\s*\|->\s*/g, " ↦ "))}</span>`;
    }).join("");
    return `<div class="vv-srow"><div class="vv-shead"><code>${esc(ex)}</code>${note ? `<small>${fmt(note)}</small>` : ""}</div><div class="vv-chips2${isSeq ? " seq" : ""}">${chips}</div></div>`;
  };
  const blocks = (t) => String(t).split(/\n\s*\n/).map((b) => {
    const lines = b.split("\n");
    if (lines.every((l) => l.startsWith("@ "))) return `<div class="vv-seq">${lines.map(seqRow).join("")}</div>`;
    return lines.every((l) => l.startsWith("- ")) ? `<ul>${lines.map((l) => `<li>${fmt(l.slice(2))}</li>`).join("")}</ul>` : `<p>${fmt(b)}</p>`;
  }).join("");
  const plain = (t) => String(t || "").replace(/[`*]/g, "").toLowerCase();
  let topic = "all", built = false;
  let el, input, countEl, clearBtn, cards = [], groups = [], total = 0;

  function build() {
    el = document.getElementById("viva-body");
    if (!el || typeof VIVA_PREP === "undefined") return false;
    total = VIVA_PREP.reduce((n, g) => n + g.items.length, 0);
    let n = 0;
    el.innerHTML = `
    <span class="eyebrow">6SENG005W · ChessTournament.mch · submitted v3</span><h1>Viva Prep</h1>
    <p class="vv-lead">${total} likely questions with short answers you can say out loud. Try answering first, then open the card. The <b>bold words</b> are the part to remember.</p>
    <div class="vv-note">Answers follow the <b>submitted v3</b> file: <code>setupMatch(players)</code> takes one pair, and <code>undo</code> has no phase check.</div>
    <div class="vv-bar">
      <div class="vv-chips" role="group" aria-label="Filter by topic">${[["all", "All"], ...VIVA_PREP.map((g) => [g.id, g.title])].map(([id, l]) => `<button type="button" class="btn sm" data-vf="${id}" aria-pressed="${topic === id}">${esc(l)}</button>`).join("")}</div>
      <div class="vv-acts"><button type="button" class="btn sm" id="vv-open">Open all</button><button type="button" class="btn sm" id="vv-close">Close all</button></div>
    </div>
    <div id="vv-anchor"></div>
    <div class="vv-search" role="search">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="vv-q" type="search" placeholder="Search questions and answers" aria-label="Search Viva Prep"
        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" inputmode="search">
      <button type="button" class="vv-x" id="vv-x" aria-label="Clear search" hidden>×</button>
      <span class="vv-count" id="vv-count" aria-live="polite"></span>
    </div>
    <p class="vv-none" id="vv-none" hidden>No questions match. Try fewer or different words.</p>
    ${VIVA_PREP.map((g) => { const start = n; n += g.items.length; return `
    <section class="vv-grp" data-g="${g.id}"><div class="vv-head"><h2>${esc(g.title)}</h2><span>${esc(g.sub)} · <span class="vv-gc">${g.items.length} questions</span></span></div>
      ${g.items.map(([q, a, more, code], i) => `<details class="vv">
        <summary><span class="vv-n">${start + i + 1}</span><span class="vv-q">${fmt(q)}</span><span class="vv-chev" aria-hidden="true"></span></summary>
        <div class="vv-a">${blocks(a)}${code ? `<pre class="vv-code">${esc(code)}</pre>` : ""}${more ? `<div class="vv-more"><span class="vv-tag">If they push</span>${blocks(more)}</div>` : ""}</div></details>`).join("")}
    </section>`; }).join("")}`;

    groups = [...el.querySelectorAll(".vv-grp")].map((s) => ({ s, id: s.dataset.g, gc: s.querySelector(".vv-gc"), cards: [] }));
    let k = 0;
    VIVA_PREP.forEach((g, gi) => g.items.forEach(([q, a, more, code]) => {
      const d = el.querySelectorAll("details.vv")[k++];
      const c = { d, g: groups[gi], text: plain([q, a, more, code, g.title].join(" ")), orig: d.innerHTML };
      cards.push(c); groups[gi].cards.push(c);
    }));
    input = el.querySelector("#vv-q"); countEl = el.querySelector("#vv-count"); clearBtn = el.querySelector("#vv-x");

    input.addEventListener("input", apply);
    /* While typing, the site header stops being pinned, so a tablet with its keyboard open keeps room for results.
       The header stays in the page flow either way, so nothing below it moves. */
    input.addEventListener("focus", () => { document.body.classList.add("vv-typing"); placeSticky(); });
    input.addEventListener("blur", () => { document.body.classList.remove("vv-typing"); placeSticky(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); input.blur(); }          /* closes the on-screen keyboard; results stay */
      else if (e.key === "Escape" && input.value) { e.preventDefault(); input.value = ""; apply(); }
    });
    /* pointerdown + preventDefault: tapping × keeps focus in the box, so the keyboard doesn't close and reopen */
    clearBtn.addEventListener("pointerdown", (e) => e.preventDefault());
    clearBtn.addEventListener("click", () => { input.value = ""; apply(); input.focus({ preventScroll: true }); });
    el.querySelectorAll("[data-vf]").forEach((b) => b.addEventListener("click", () => {
      topic = b.dataset.vf;
      el.querySelectorAll("[data-vf]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      apply();
    }));
    el.querySelector("#vv-open").onclick = () => cards.forEach((c) => { if (!c.d.hidden) c.d.open = true; });
    el.querySelector("#vv-close").onclick = () => cards.forEach((c) => { c.d.open = false; });
    built = true;
    apply();
    return true;
  }

  /* Wrap each search word in <mark> inside one card's text (not inside tags). */
  function mark(c, words) {
    if (c.marked) { const wasOpen = c.d.open; c.d.innerHTML = c.orig; c.d.open = wasOpen; c.marked = false; }
    if (!words.length) return;
    const re = new RegExp("(" + words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    const walk = document.createTreeWalker(c.d, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walk.nextNode()) { const t = walk.currentNode; if (!t.parentElement.closest(".vv-n") && re.test(t.nodeValue)) nodes.push(t); re.lastIndex = 0; }
    nodes.forEach((t) => {
      const span = document.createElement("span");
      span.innerHTML = esc(t.nodeValue).replace(re, "<mark>$1</mark>");
      t.replaceWith(...span.childNodes);
    });
    c.marked = nodes.length > 0;
  }

  function apply() {
    const q = input.value.trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);
    clearBtn.hidden = !q;
    let shown = 0;
    cards.forEach((c) => {
      const ok = (topic === "all" || c.g.id === topic) && words.every((w) => c.text.includes(w));
      c.d.hidden = !ok;
      if (ok) shown++;
      mark(c, ok ? words : []);
      /* a short result list opens itself, so a quick search shows the answers straight away */
      if (c.auto && (!ok || !words.length)) { c.d.open = false; c.auto = false; }
    });
    const few = words.length && shown <= 3;
    cards.forEach((c) => { if (few && !c.d.hidden && !c.d.open) { c.d.open = true; c.auto = true; } });
    groups.forEach((g) => { const n = g.cards.filter((c) => !c.d.hidden).length; g.s.hidden = n === 0; g.gc.textContent = n + (n === 1 ? " question" : " questions"); });
    el.querySelector("#vv-none").hidden = shown > 0;
    countEl.textContent = words.length || topic !== "all" ? `${shown} of ${total}` : "";
    /* While typing, keep the box where it would sit unpinned, so the first result is right under it and not
       hidden behind it or left off screen (#vv-anchor marks that spot; the box itself is sticky). */
    if (document.activeElement === input) {
      const box = input.closest(".vv-search"), stick = parseFloat(box.style.top) || 0;
      const a = el.querySelector("#vv-anchor").getBoundingClientRect().top;
      if (a < stick - 1 || a > innerHeight * 0.5) window.scrollBy({ top: a - stick, behavior: "instant" });
    }
  }

  /* The sticky search row sits just under the site header when that header is pinned (wider screens). */
  function placeSticky() {
    const h = document.querySelector("header.top"), box = el && el.querySelector(".vv-search");
    if (!box) return;
    const cs = h && getComputedStyle(h);
    /* header hidden (Hide top bar / H sets body.hdr-off), unpinned (phones, or while typing) → pin the box at the very top */
    box.style.top = cs && cs.display !== "none" && cs.position === "sticky" ? h.offsetHeight + "px" : "0px";
  }
  /* Re-measure whenever the header could change: its classes on <body> (hdr-off, vv-typing), or its own size
     (the tab bar wrapping onto two lines, a rotated tablet, a different language). */
  new MutationObserver(placeSticky).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  const hdr = document.querySelector("header.top");
  if (hdr && window.ResizeObserver) new ResizeObserver(placeSticky).observe(hdr);
  addEventListener("resize", placeSticky);

  function renderViva() {
    if (!built && !build()) return;
    placeSticky();
  }
  window.renderViva = renderViva;
  addEventListener("orientationchange", () => setTimeout(placeSticky, 300));
  /* This file loads after app.js, so draw now if the page opened on this tab. */
  if (document.body.dataset.mode === "viva") renderViva();
})();
