(function () {
  const S = window.SITE, T = window.I18N, LANGS = ["sl", "en", "de", "it"];
  const qs = new URLSearchParams(location.search);
  const page = document.body.dataset.page;
  let stored = null;
  try { stored = localStorage.getItem("lang"); } catch (e) {}
  let lang = [qs.get("lang"), stored, (navigator.language || "").slice(0, 2)].find(l => LANGS.includes(l)) || "sl";

  const t = k => T[lang][k] ?? T.sl[k] ?? k;
  const L = o => o == null ? "" : typeof o === "string" ? o : (o[lang] ?? o.sl ?? "");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const paras = o => L(o).split(/\n\n+/).map(p => `<p>${esc(p)}</p>`).join("");
  const img = (src, alt, cls) => `<img src="${src}" alt="${esc(alt)}" class="${cls || ""}" onerror="this.onerror=null;this.src='images/placeholder.svg'">`;
  // sklanjanje: [1, 2, 3–4, 5+] za slovenščino; [1, več] za ostale jezike
  const FORMS = {
    guests: { sl: ["oseba", "osebi", "osebe", "oseb"], en: ["guest", "guests"], de: ["Person", "Personen"], it: ["persona", "persone"] },
    bedrooms: { sl: ["spalnica", "spalnici", "spalnice", "spalnic"], en: ["bedroom", "bedrooms"], de: ["Schlafzimmer", "Schlafzimmer"], it: ["camera", "camere"] },
    nights: { sl: ["noč", "noči", "noči", "noči"], en: ["night", "nights"], de: ["Nacht", "Nächte"], it: ["notte", "notti"] }
  };
  const pl = (n, k) => {
    const f = FORMS[k][lang];
    if (lang !== "sl") return `${n} ${f[n === 1 ? 0 : 1]}`;
    const m = n % 100;
    return `${n} ${f[m === 1 ? 0 : m === 2 ? 1 : m === 3 || m === 4 ? 2 : 3]}`;
  };
  const facts = a => `${pl(a.guests, "guests")} · ${pl(a.bedrooms, "bedrooms")} · ${a.size} m²`;
  const price = a => a.priceFrom == null ? `<span class="price"><small>${t("onRequest")}</small></span>` : `<span class="price"><small>${t("from")}</small> ${a.priceFrom} € <small>${t("perNight")}</small></span>`;
  const $ = id => document.getElementById(id);
  const waUrl = () => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t("chatText"))}`;
  const chat = () => [
    S.whatsapp ? `<a class="btn ghost" href="${waUrl()}" target="_blank" rel="noopener">WhatsApp</a>` : "",
    S.viber ? `<a class="btn ghost" href="viber://chat?number=${encodeURIComponent(S.viber)}">Viber</a>` : ""
  ].join("");
  // Logotip: izvirna risba hiše + napis ob strani
  const logo = () => { const [n1, ...n2] = S.name.split(" ");
    return `<img src="images/logo-znak.png" alt=""><span class="logo-txt">${esc(n1)}<b>${esc(n2.join(" "))}</b></span>`; };
  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.600c0-.9.300-1.500 1.600-1.500h1.500V4.400c-.3 0-1.200-.1-2.200-.1-2.200 0-3.700 1.300-3.700 3.800v2.400H8.100v3h2.600V21z"/></svg>'
  };
  const social = () => Object.entries(S.social || {}).filter(([, u]) => u)
    .map(([k, u]) => { const n = k[0].toUpperCase() + k.slice(1);
      return `<a class="ico" href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${ICONS[k] || n}</a>`; }).join("");

  // ---------- datumi ----------
  const pad = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const nightsBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  // "leto" = do konca tekočega koledarskega leta (1. 1. se samodejno odpre novo leto)
  const calUntil = S.calendarUntil === "leto" ? `${new Date().getFullYear()}-12-31` : (S.calendarUntil || "");
  const nightBooked = (a, s) => a.booked.some(([x, y]) => s >= x && s < y);
  const rangeFree = (a, s, e) => { for (let d = s; d < e; d = addDays(d, 1)) if (nightBooked(a, d)) return false; return true; };
  const fmt = s => new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", year: "numeric" }).format(parse(s));
  const today = iso(new Date());

  const apt = S.apartments.find(a => a.id === qs.get("id") || (a.alias && a.alias === qs.get("id")));
  let start = null, end = null, offset = 0, calMsg = "", shot = 0;

  // ---------- skupni deli ----------
  function chrome() {
    document.documentElement.lang = lang;
    $("header").innerHTML = `<div class="wrap bar">
      <a class="logo" href="index.html?lang=${lang}" aria-label="${esc(S.name)}">${logo()}</a>
      <nav>
        <a href="index.html?lang=${lang}#apartmaji">${t("apartments")}</a>
        <a href="index.html?lang=${lang}#aktivnosti">${t("activities")}</a>
        <a href="index.html?lang=${lang}#lokacija">${t("location")}</a>
        <a href="index.html?lang=${lang}#vprasanja">${t("faqNav")}</a>
        <a href="index.html?lang=${lang}#kontakt">${t("contact")}</a>
      </nav>
      <details class="langs">
        <summary aria-label="Language">${lang.toUpperCase()}</summary>
        <div>${LANGS.filter(l => l !== lang).map(l => `<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join("")}</div>
      </details>
      <a class="btn book-btn" href="${page === "apartment" && apt ? "#rezervacija" : `index.html?lang=${lang}#apartmaji`}">${t("book")}</a></div>`;
    $("footer").innerHTML = `<div class="wrap">
      <span class="logo">${logo()}</span>
      <span>${esc(S.address)} · <a href="mailto:${S.email}">${S.email}</a> · <a href="tel:${S.phone.replace(/\s/g, "")}">${S.phone}</a></span>
      ${social() ? `<span class="social">${t("follow")}: ${social()}</span>` : ""}
      <span>© ${new Date().getFullYear()} ${esc(S.name)}. ${t("rights")}</span></div>
      ${S.whatsapp ? `<a class="fab" href="${waUrl()}" target="_blank" rel="noopener" aria-label="WhatsApp – ${t("chat")}" title="WhatsApp – ${t("chat")}">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 3C6.9 3 2.8 6.7 2.8 11.3c0 2.5 1.2 4.700 3.200 6.200L5.200 21l3.900-1.900c.9.300 1.900.400 2.900.400 5.100 0 9.200-3.700 9.200-8.200S17.100 3 12 3z"/></svg></a>` : ""}`;
  }

  // ---------- prva stran ----------
  function home() {
    const map = S.mapQuery
      ? `<iframe class="map" loading="lazy" title="${t("location")}" src="https://www.google.com/maps?q=${encodeURIComponent(S.mapQuery)}&output=embed"></iframe>`
      : img("images/lokacija.jpg", t("location"), "map");
    $("main").innerHTML = `
      <section class="hero">
        <picture>
          ${S.heroImageMobile ? `<source media="(max-width: 700px)" srcset="${S.heroImageMobile}">` : ""}
          ${img(S.heroImage, S.name)}
        </picture>
        <div class="wrap">
          <p class="label">${t("welcome")}</p>
          <h1>${esc(S.name)}</h1>
          <p class="tag">${esc(L(S.tagline))}</p>
          <a class="btn light" href="#apartmaji">${t("heroCta")}</a>
        </div>
      </section>
      <section>
        <div class="wrap intro">${paras(S.about)}</div>
        ${(S.gallery || []).length ? `<div class="wrap photos">${S.gallery.map(src => img(src, S.name)).join("")}</div>` : ""}
      </section>
      <section class="soft" id="apartmaji"><div class="wrap">
        <p class="label">${esc(S.name)}</p>
        <div class="slide-head">
          <h2>${t("apartments")}</h2>
          <div class="arrows">
            <button type="button" data-slide="-1" aria-label="‹">‹</button>
            <button type="button" data-slide="1" aria-label="›">›</button>
          </div>
        </div>
        <div class="slider" id="slider">${S.apartments.map(a => `
          <a class="card" href="apartma.html?id=${a.id}&lang=${lang}">
            ${img(a.images[0], L(a.name))}
            <div class="body">
              <h3>${esc(L(a.name))}</h3>
              <p class="facts">${facts(a)}</p>
              <p class="short">${esc(L(a.short))}</p>
              <div class="foot">${price(a)}<span class="more">${t("view")} →</span></div>
            </div>
          </a>`).join("")}
        </div></div></section>
      ${S.bandImage ? `<div class="band">${img(S.bandImage, L(S.tagline))}</div>` : ""}
      <section id="aktivnosti"><div class="wrap">
        <p class="label">${t("activities")}</p>
        <div class="slide-head">
          <h2>${t("activitiesLead")}</h2>
          <div class="arrows">
            <button type="button" data-slide="-1" aria-label="‹">‹</button>
            <button type="button" data-slide="1" aria-label="›">›</button>
          </div>
        </div>
        <div class="slider">${(S.activities || []).map(x => `
          <article class="act">
            ${x.image ? img(x.image, L(x.title)) : ""}
            ${x.credit ? `<small class="credit">Foto: <a href="${x.credit.url}" target="_blank" rel="noopener">${esc(x.credit.text)}</a></small>` : ""}
            <h3>${esc(L(x.title))}</h3>
            <p>${esc(L(x.text))}</p>
          </article>`).join("")}
        </div></div></section>
      ${S.hosts && S.hosts.show ? `<section class="soft" id="gostitelji"><div class="wrap two hosts">
        ${img(S.hosts.image, t("hostsLead"))}
        <div><p class="label">${t("hosts")}</p><h2>${t("hostsLead")}</h2>${paras(S.hosts.text)}</div>
      </div></section>` : ""}
      ${(S.reviews || []).length ? `<section id="mnenja"><div class="wrap">
        <p class="label">${t("reviews")}</p>
        <div class="slide-head">
          <h2>${t("reviewsLead")}</h2>
          <div class="arrows">
            <button type="button" data-slide="-1" aria-label="‹">‹</button>
            <button type="button" data-slide="1" aria-label="›">›</button>
          </div>
        </div>
        <div class="slider reviews">${S.reviews.map(r => `<figure class="review">
          <span class="stars" aria-hidden="true">★★★★★</span>
          <blockquote>${esc(L(r.text))}</blockquote>
          <figcaption><b>${esc(r.name)}</b>${r.date ? ` · ${esc(r.date)}` : ""}</figcaption></figure>`).join("")}</div>
      </div></section>` : ""}
      <section class="soft" id="lokacija"><div class="wrap two">
        <div><p class="label">${t("location")}</p><h2>${esc(S.address)}</h2>${paras(S.locationText)}
          ${(S.distances || []).length ? `<h3 class="dist-h">${t("distances")}</h3><ul class="dist">${S.distances.map(d =>
            `<li><span>${esc(L(d.name))}</span><span>${String(d.km).replace(".", lang === "en" ? "." : ",")} km · ${d.min} min</span></li>`).join("")}</ul>` : ""}</div>
        ${map}
      </div></section>
      <section id="vprasanja"><div class="wrap faq">
        <p class="label">${t("faqNav")}</p>
        <h2>${t("faq")}</h2>
        ${(S.faq || []).filter(f => !f.hidden).map(f => `<details><summary>${esc(L(f.q))}</summary><p>${esc(L(f.a))}</p></details>`).join("")}
      </div></section>
      <section class="soft" id="kontakt"><div class="wrap intro">
        <p class="label">${t("contact")}</p>
        <h2>${esc(S.name)}</h2>
        <p>${t("contactLead")}</p>
        <ul class="contact-list">
          <li><a href="mailto:${S.email}">${S.email}</a></li>
          <li><a href="tel:${S.phone.replace(/\s/g, "")}">${S.phone}</a></li>
          <li>${esc(S.address)}</li>
          ${chat() ? `<li class="chat-row">${chat()}</li>` : ""}
          ${social() ? `<li class="social">${social()}</li>` : ""}
        </ul>
      </div></section>`;
  }

  // ---------- stran apartmaja ----------
  function apartment() {
    if (!apt) {
      $("main").innerHTML = `<section><div class="wrap intro"><h2>${t("notFound")}</h2><a class="btn" href="index.html?lang=${lang}">${t("back")}</a></div></section>`;
      return;
    }
    document.title = `${L(apt.name)} – ${S.name}`;
    $("main").innerHTML = `
      <div class="wrap">
        <a class="back" href="index.html?lang=${lang}#apartmaji">← ${t("back")}</a>
        <h1>${esc(L(apt.name))}</h1>
        <p class="facts" style="font-size:1.05rem;margin-bottom:20px">${facts(apt)} · ${price(apt)}</p>
        <div class="gallery">
          <div id="shot"></div>
          <div class="thumbs">${apt.images.map((src, i) => `<button type="button" data-thumb="${i}">${img(src, L(apt.name) + " " + (i + 1))}</button>`).join("")}</div>
        </div>
      </div>
      <section><div class="wrap two">
        <div><h2>${t("about")}</h2>${paras(apt.description)}</div>
        <div><h2>${t("amenities")}</h2><ul class="amen">${apt.amenities.map(k => `<li>${esc(t("am")[k] || k)}</li>`).join("")}</ul></div>
      </div></section>
      <section class="soft" id="rezervacija"><div class="wrap book">
        <div>
          <h2>${t("availability")}</h2>
          <p>${t("pickHint")}${apt.minNights > 1 ? " " + t("minNights").replace("{n}", apt.minNights) : ""}</p>
          <div id="cal"></div>
        </div>
        <form class="inq" id="inq">
          <h3>${t("inquiry")} – ${esc(L(apt.name))}</h3>
          <label>${t("name")}<input name="name" required autocomplete="name"></label>
          <label>${t("email")}<input name="email" type="email" required autocomplete="email"></label>
          <label>${t("phone")}<input name="phone" type="tel" autocomplete="tel"></label>
          <label>${t("guestsCount")}<select name="guests">${Array.from({ length: apt.guests }, (_, i) => `<option${i === 1 ? " selected" : ""}>${i + 1}</option>`).join("")}</select></label>
          <label>${t("message")}<textarea name="message" rows="3"></textarea></label>
          <input type="text" name="_honey" tabindex="-1" autocomplete="off" style="display:none">
          <button class="btn" type="submit">${t("send")}</button>
          <p class="status" id="status" role="status"></p>
          <p class="note">${t("inquiryNote")} ${t("privacy")}</p>
          ${chat() ? `<p class="note chat-row">${t("chat")}: ${chat()}</p>` : ""}
        </form>
      </div></section>`;
    gallery();
    calendar();
  }

  function gallery() {
    $("shot").innerHTML = img(apt.images[shot], L(apt.name), "main");
    document.querySelectorAll("[data-thumb]").forEach((b, i) => b.setAttribute("aria-current", i === shot));
  }

  function month(y, m) {
    const first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, count = new Date(y, m + 1, 0).getDate();
    const wd = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(lang, { weekday: "short" }).format(new Date(2024, 0, 1 + i)));
    let cells = wd.map(w => `<span>${w}</span>`).join("") + "<i></i>".repeat(lead);
    for (let d = 1; d <= count; d++) {
      const s = iso(new Date(y, m, d));
      const off = s < today || (calUntil && s > calUntil);
      const cls = off ? "past" : s === start || s === end ? "sel" : start && end && s > start && s < end ? "in" : nightBooked(apt, s) ? "booked" : "";
      cells += `<button type="button" data-day="${s}" class="${cls}"${off ? " disabled" : ""}>${d}</button>`;
    }
    return `<div class="month"><h4>${new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(first)}</h4><div class="days">${cells}</div></div>`;
  }

  function calendar() {
    const now = new Date(), a = new Date(now.getFullYear(), now.getMonth() + offset, 1), b = new Date(a.getFullYear(), a.getMonth() + 1, 1);
    // zadnji prikazani mesec: do datuma calendarUntil, sicer 18 mesecev naprej
    const lim = calUntil ? parse(calUntil) : null;
    const maxOff = lim ? Math.max(0, (lim.getFullYear() - now.getFullYear()) * 12 + lim.getMonth() - now.getMonth() - 1) : 17;
    const sum = start
      ? `<strong>${t("arrival")}:</strong> ${fmt(start)}` + (end ? ` &nbsp;·&nbsp; <strong>${t("departure")}:</strong> ${fmt(end)} &nbsp;·&nbsp; ${pl(nightsBetween(start, end), "nights")}` : "")
      : t("pickHint");
    $("cal").innerHTML = `
      <div class="cal-head">
        <button type="button" data-nav="-1" aria-label="${t("prev")}"${offset <= 0 ? " disabled" : ""}>‹</button>
        <button type="button" data-nav="1" aria-label="${t("next")}"${offset >= maxOff ? " disabled" : ""}>›</button>
      </div>
      <div class="months">${month(a.getFullYear(), a.getMonth())}${month(b.getFullYear(), b.getMonth())}</div>
      <ul class="legend"><li><i></i>${t("legFree")}</li><li class="b"><i></i>${t("legBooked")}</li><li class="s"><i></i>${t("legSel")}</li></ul>
      <p class="summary">${sum}</p>
      <p class="msg" role="alert">${calMsg}</p>`;
  }

  function pick(s) {
    calMsg = "";
    if (!start || end || s <= start) {
      if (nightBooked(apt, s)) return;
      start = s; end = null;
    } else if (!rangeFree(apt, start, s)) {
      if (nightBooked(apt, s)) calMsg = t("rangeBooked"); else { start = s; end = null; }
    } else if (nightsBetween(start, s) < apt.minNights) {
      calMsg = t("minNights").replace("{n}", apt.minNights);
    } else end = s;
    calendar();
  }

  async function submit(form) {
    const st = $("status");
    st.className = "status";
    if (!start || !end) { st.classList.add("err"); st.textContent = t("needDates"); $("cal").scrollIntoView({ block: "center" }); return; }
    const f = Object.fromEntries(new FormData(form));
    const data = { apartma: L(apt.name), prihod: start, odhod: end, noci: nightsBetween(start, end), osebe: f.guests, ime: f.name, email: f.email, telefon: f.phone, sporocilo: f.message, jezik: lang };
    if (S.formEndpoint && S.formAccessKey) {
      try {
        const payload = {
          access_key: S.formAccessKey, subject: `Povpraševanje – ${data.apartma} (${start} – ${end})`,
          from_name: "Spletna stran " + S.name, replyto: data.email, botcheck: f._honey || "",
          "Apartma": data.apartma, "Prihod": start, "Odhod": end, "Število noči": data.noci, "Število oseb": data.osebe,
          "Ime in priimek": data.ime, email: data.email, "Telefon": data.telefon || "-", "Sporočilo": data.sporocilo || "-", "Jezik gosta": lang
        };
        const btn = form.querySelector("button[type=submit]");
        btn.disabled = true;
        let r, j = {};
        try {
          r = await fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
          j = await r.json().catch(() => ({}));
        } finally { btn.disabled = false; }
        if (!r.ok || j.success !== true) throw new Error(j.message || r.status);
        st.classList.add("ok"); st.textContent = t("sentOk"); form.reset();
      } catch (e) {
        st.classList.add("err"); st.innerHTML = `${t("sentErr")} <a href="mailto:${S.email}">${S.email}</a>.`;
      }
    } else {
      const body = `Apartma: ${data.apartma}\nPrihod: ${start}\nOdhod: ${end}\nŠtevilo noči: ${data.noci}\nŠtevilo oseb: ${data.osebe}\n\nIme: ${data.ime}\nE-pošta: ${data.email}\nTelefon: ${data.telefon || "-"}\n\nSporočilo:\n${data.sporocilo || "-"}`;
      location.href = `mailto:${S.email}?subject=${encodeURIComponent(`Povpraševanje – ${data.apartma} (${start} – ${end})`)}&body=${encodeURIComponent(body)}`;
      st.classList.add("ok"); st.textContent = t("sentMail");
    }
  }

  function render() {
    chrome();
    page === "apartment" ? apartment() : home();
  }

  document.addEventListener("click", e => {
    const menu = document.querySelector("details.langs");
    if (menu && menu.open && !e.target.closest("details.langs")) menu.open = false;
    const el = e.target.closest("[data-lang],[data-day],[data-nav],[data-thumb],[data-slide]");
    if (!el) return;
    if (el.dataset.lang) {
      lang = el.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (err) {}
      qs.set("lang", lang);
      history.replaceState(null, "", location.pathname + "?" + qs + location.hash);
      render();
    } else if (el.dataset.day) pick(el.dataset.day);
    else if (el.dataset.nav) { offset += Number(el.dataset.nav); calendar(); }
    else if (el.dataset.slide) {
      const sl = el.closest("section").querySelector(".slider"), card = sl.firstElementChild;
      sl.scrollBy({ left: Number(el.dataset.slide) * (card.offsetWidth + 28), behavior: "smooth" });
    }
    else if (el.dataset.thumb) { shot = Number(el.dataset.thumb); gallery(); }
  });
  document.addEventListener("submit", e => { if (e.target.id === "inq") { e.preventDefault(); submit(e.target); } });

  render();

  // ---------- zasedenost iz preglednice (CSV: apartma, prihod, odhod) ----------
  const toIso = v => {
    v = String(v || "").trim().replace(/^"|"$/g, "");
    let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
    m = v.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/) || v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return m ? `${m[3]}-${pad(m[2])}-${pad(m[1])}` : "";
  };
  if (S.bookingsCsv) fetch(S.bookingsCsv, { cache: "no-store" }).then(r => r.ok ? r.text() : Promise.reject(r.status)).then(txt => {
    const sheet = {};
    txt.split(/\r?\n/).forEach(line => {
      const c = line.split(/[,;\t]/), key = (c[0] || "").trim().replace(/^"|"$/g, "").toLowerCase();
      const from = toIso(c[1]), to = toIso(c[2]);
      if (!key || !from || !to || to <= from) return;
      // "Oba", "Vsi" ali "Zaprto" velja za vse apartmaje (npr. zimsko zaprtje)
      const all = /^(oba|vsi|vse|zaprto|all)/.test(key);
      S.apartments.filter(x => all || key.includes(x.id) || (x.alias && key.includes(x.alias)) || L(x.name).toLowerCase().includes(key))
        .forEach(x => (sheet[x.id] = sheet[x.id] || []).push([from, to]));
    });
    S.apartments.forEach(x => { x.booked = (x.booked || []).concat(sheet[x.id] || []); });
    if (page === "apartment" && document.getElementById("cal")) calendar();
  }).catch(() => {});

  if (location.hash) { const target = document.querySelector(location.hash); if (target) target.scrollIntoView(); }
})();
