// Renders window.RESUME and wires up the three topic switches.
(function () {
  const R = window.RESUME;
  const TOPICS = [
    { key: "B", id: "biz", label: "Business Results" },
    { key: "L", id: "lead", label: "Team Leadership" },
    { key: "T", id: "tech", label: "Technical Achievement" }
  ];

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  // ---------- Masthead ----------
  const mh = document.getElementById("masthead");
  const photo = el("img", "masthead-photo");
  photo.src = R.basics.photo;
  photo.alt = "Photo of John Perrin";
  const id = el("div", "masthead-id");
  id.append(el("h1", "masthead-name", R.basics.name));
  id.append(el("p", "masthead-label", R.basics.label + "."));
  const links = el("ul", "masthead-links");
  R.basics.links.forEach(l => {
    const li = el("li");
    const a = el("a");
    a.href = l.url;
    if (!l.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    const ic = el("img");
    ic.src = l.icon; ic.alt = "";
    a.append(ic, document.createTextNode(l.label));
    li.append(a);
    links.append(li);
  });
  id.append(links);
  if (R.basics.pdf) {
    const dl = el("a", "pdf-button", "Download PDF resume");
    dl.href = R.basics.pdf; dl.setAttribute("download", ""); dl.target = "_blank"; dl.rel = "noopener";
    id.append(dl);
  }
  const photoBox = el("div", "masthead-photo-box");
  photoBox.append(photo);
  mh.append(id, photoBox);

  // ---------- Intro ----------
  const intro = document.getElementById("intro");
  intro.append(el("h2", "bar", "Profile"));
  intro.append(el("p", "tagline", R.basics.tagline));
  intro.append(el("p", "summary", R.basics.summary));
  if (R.basics.highlights) {
    const hl = el("ul", "highlights");
    hl.setAttribute("aria-label", "Selected results");
    R.basics.highlights.forEach(h => {
      const li = el("li", "highlight");
      li.append(el("span", "highlight-value", h.value), el("span", "highlight-text", h.text));
      hl.append(li);
    });
    intro.append(el("h3", "highlights-title", "Selected results"), hl);
  }
  const strengths = el("ul", "strengths");
  R.basics.strengths.forEach(s => strengths.append(el("li", null, s)));
  intro.append(strengths);

  // ---------- Work ----------
  const work = document.getElementById("work");
  R.work.forEach(co => {
    const card = el("article", "company");

    // Header: name, location, overall dates, logo
    const head = el("div", "company-head");
    const nameWrap = el("div", "company-name-wrap");
    const name = el("h3", "company-name");
    if (co.url) {
      const a = el("a", null, co.company);
      a.href = co.url; a.target = "_blank"; a.rel = "noopener";
      name.append(a);
    } else name.textContent = co.company;
    nameWrap.append(name, el("span", "company-loc", co.location));
    head.append(nameWrap);
    if (co.dates) head.append(el("span", "company-dates", co.dates));
    if (co.logo) {
      const lg = el("img", "company-logo");
      lg.src = co.logo; lg.alt = co.company + " logo"; lg.loading = "lazy";
      head.append(lg);
    }
    card.append(head);

    // Executive summary
    card.append(el("p", "company-summary", co.summary));

    // Major achievements (always visible)
    const ach = el("ul", "achievements");
    co.achievements.forEach(t => ach.append(el("li", null, t)));
    card.append(ach);

    // Roles (always visible) with hidden details
    const roles = el("div", "roles");
    co.roles.forEach(r => {
      const role = el("div", "role");
      const rh = el("div", "role-head");
      rh.append(el("span", "role-title", r.title));
      if (r.place) rh.append(el("span", "role-place", r.place));
      if (!(co.roles.length === 1 && r.dates === co.dates)) rh.append(el("span", "role-dates", r.dates));
      role.append(rh);
      if (r.details && r.details.length) {
        const ul = el("ul", "items");
        r.details.forEach(it => {
          const li = el("li", "item");
          li.dataset.tags = it.tags;
          li.textContent = it.text;
          ul.append(li);
        });
        role.append(ul);
      }
      roles.append(role);
    });
    card.append(roles);
    work.append(card);
  });

  // ---------- Simple lists ----------
  function simpleList(targetId, rows) {
    const box = document.getElementById(targetId);
    rows.forEach(r => {
      const row = el("div", r.tags ? "simple-row item cpd" : "simple-row");
      if (r.tags) row.dataset.tags = r.tags;
      const txt = el("div", "simple-text");
      txt.append(el("strong", null, r.name), el("span", null, r.detail));
      if (r.url) {
        const a = el("a", "simple-link"); a.href = r.url; a.target = "_blank"; a.rel = "noopener";
        a.title = "Results page listing John Perrin"; a.append(txt); row.append(a);
      } else row.append(txt);
      if (r.dates) row.append(el("span", "role-dates", r.dates));
      if (r.logo) {
        const lg = el("img", r.logoSize ? "simple-logo " + r.logoSize : "simple-logo");
        lg.src = r.logo; lg.alt = ""; lg.loading = "lazy";
        row.append(lg);
      } else {
        row.append(el("span", "simple-logo"));
      }
      box.append(row);
    });
  }
  simpleList("credentials", R.credentials);
  simpleList("training", R.training);
  const cpdHint = el("p", "cpd-hint", "Turn on a switch above to see the industry training courses for that topic (" + R.training.length + " courses in all).");
  document.getElementById("training").before(cpdHint);
  simpleList("memberships", R.memberships);
  simpleList("languages", R.languages);
  simpleList("volunteering", R.volunteering);
  if (R.golf) simpleList("golf", R.golf);
  if (R.competitiveGolf) {
    const cg = document.getElementById("competitive-golf");
    R.competitiveGolf.forEach((g, i) => {
      const id = "competitive-golf-" + i;
      cg.append(el("h4", "golf-group", g.group));
      const list = el("div", "simple-list compact"); list.id = id; cg.append(list);
      simpleList(id, g.rows);
    });
  }
  simpleList("awards", R.awards);

  // ---------- Topic switches ----------
  const state = { L: false, B: true, T: false };
  const filters = document.getElementById("filters");
  const count = document.getElementById("filters-count");
  const allItems = Array.from(document.querySelectorAll(".item"));

  TOPICS.forEach(t => {
    const lab = el("label", "switch switch-" + t.id);
    const input = el("input");
    input.type = "checkbox";
    input.checked = state[t.key];
    input.setAttribute("role", "switch");
    input.addEventListener("change", () => { state[t.key] = input.checked; apply(); });
    const track = el("span", "switch-track");
    track.append(el("span", "switch-thumb"));
    const text = el("span", "switch-text", t.label);
    const state_ = el("span", "switch-state", "Off");
    lab.append(input, track, text, state_);
    filters.append(lab);
  });

  function apply() {
    let shown = 0;
    allItems.forEach(li => {
      const on = li.dataset.tags.split("").some(k => state[k]);
      li.hidden = !on;
      if (on) shown++;
    });
    document.querySelectorAll(".switch").forEach((s, i) => {
      s.querySelector(".switch-state").textContent = state[TOPICS[i].key] ? "On" : "Off";
    });
    document.querySelectorAll(".items").forEach(ul => {
      ul.hidden = !ul.querySelector(".item:not([hidden])");
    });
    const cpd = allItems.filter(li => li.classList.contains("cpd"));
    const cpdShown = cpd.filter(li => !li.hidden).length;
    const det = allItems.length - cpd.length;
    cpdHint.hidden = cpdShown > 0;
    count.textContent = (shown - cpdShown) + " of " + det + " additional details and " + cpdShown + " of " + cpd.length + " training courses shown";
  }
  apply();

  document.getElementById("copyright").textContent =
    "Copyright © " + new Date().getFullYear() + " John Perrin P.Eng.";
})();

// Give every logo the same visual weight: equal area, capped at 40px high and 110px wide.
(function () {
  const AREA = 1500, MAXH = 40, MAXW = 110;
  function size(img) {
    if (!img.naturalWidth) return;
    const a = img.naturalWidth / img.naturalHeight;
    let h = Math.sqrt(AREA / a), w = a * h;
    if (h > MAXH) { h = MAXH; w = a * h; }
    if (w > MAXW) { w = MAXW; h = w / a; }
    img.style.width = Math.round(w) + "px"; img.style.height = Math.round(h) + "px";
  }
  document.querySelectorAll("img.company-logo, img.simple-logo").forEach(img => {
    if (img.complete) size(img); else img.addEventListener("load", () => size(img));
  });
})();
