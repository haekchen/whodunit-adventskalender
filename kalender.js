/* ════════════════════════════════════════════════════════════════
   GEMEINSAME KALENDER-LOGIK (für beide Versionen)
   Datumssperre, geöffnete Türchen, Szenen-Dialog, Tag-24-Formular.
   Hier musst du normalerweise nichts ändern.
   ════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  const cfg = window.KALENDER;
  const SPEICHER = {
    geoeffnet: "adventskalender-" + cfg.jahr + "-geoeffnet",
    theorie: "adventskalender-" + cfg.jahr + "-theorie",
    passwort: "adventskalender-" + cfg.jahr + "-passwort",
    simulation: "adventskalender-" + cfg.jahr + "-simulation",
    papier: "adventskalender-" + cfg.jahr + "-papier",
  };

  /* ── Speicher (robust, falls der Browser ihn blockiert) ── */
  function lies(key, fallback, store) {
    try {
      const v = (store || localStorage).getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  }
  function schreib(key, wert, store) {
    try { (store || localStorage).setItem(key, JSON.stringify(wert)); } catch (e) {}
  }

  /* ── Datum in deutscher Zeit ── */
  function echtesHeute() {
    const teile = new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin", year: "numeric", month: "numeric", day: "numeric",
    }).formatToParts(new Date());
    const get = (t) => Number(teile.find((p) => p.type === t).value);
    return { jahr: get("year"), monat: get("month"), tag: get("day") };
  }

  // Simulation nur im Vorschau-Modus: "alle", "vorher" oder 1–24
  function simulation() {
    return cfg.vorschau ? lies(SPEICHER.simulation, "alle", sessionStorage) : null;
  }

  // Bleibt das Papier geöffneter Türchen stehen? Im Vorschau-Modus gilt die Wahl aus der Leiste.
  function papierBleibt() {
    const v = cfg.vorschau ? lies(SPEICHER.papier, null, sessionStorage) : null;
    if (v === "bleibt") return true;
    if (v === "kurz") return false;
    return cfg.papierBleibt !== false;
  }

  function heute() {
    const sim = simulation();
    if (sim === "alle") return { jahr: cfg.jahr, monat: 12, tag: 31 };
    if (sim === "vorher") return { jahr: cfg.jahr, monat: 11, tag: 30 };
    if (typeof sim === "number") return { jahr: cfg.jahr, monat: 12, tag: sim };
    return echtesHeute();
  }

  function freigeschaltet(n) {
    const h = heute();
    if (h.jahr > cfg.jahr) return true;
    if (h.jahr < cfg.jahr) return false;
    return h.monat === 12 && h.tag >= n;
  }

  function tageBis(n) {
    const h = heute();
    const a = Date.UTC(h.jahr, h.monat - 1, h.tag);
    const b = Date.UTC(cfg.jahr, 11, n);
    return Math.round((b - a) / 86400000);
  }

  function geoeffneteListe() { return lies(SPEICHER.geoeffnet, []); }
  function geoeffnet(n) { return geoeffneteListe().includes(n) && freigeschaltet(n); }
  function merkeGeoeffnet(n) {
    const l = geoeffneteListe();
    if (!l.includes(n)) { l.push(n); schreib(SPEICHER.geoeffnet, l); }
  }

  function gesperrtText(n) {
    const t = tageBis(n);
    const wann = n + ". Dezember";
    if (t === 1) return "Dieses Türchen öffnet sich morgen, am " + wann + ".";
    return "Dieses Türchen öffnet sich am " + wann + ". Noch " + t + " Tage.";
  }

  // Schiffsposition: von Ushuaia (Tag 0) bis Deception Island (Tag 24)
  function position(tag) {
    const t = Math.max(0, Math.min(24, tag)) / 24;
    const lat = -54.8 + (-62.97 + 54.8) * t;
    const lon = -68.3 + (-60.65 + 68.3) * t - Math.sin(t * Math.PI) * 2.2;
    const grad = (w, pos, neg) => {
      const a = Math.abs(w), g = Math.floor(a), m = Math.round((a - g) * 60);
      return g + "°" + String(m).padStart(2, "0") + "′ " + (w < 0 ? neg : pos);
    };
    return grad(lat, "N", "S") + " · " + grad(lon, "O", "W");
  }

  function melde() { window.dispatchEvent(new CustomEvent("kalender:aenderung")); }

  // Um Mitternacht automatisch neu prüfen
  let letzterTag = JSON.stringify(echtesHeute());
  setInterval(() => {
    const jetzt = JSON.stringify(echtesHeute());
    if (jetzt !== letzterTag) { letzterTag = jetzt; melde(); }
  }, 60000);

  /* ── Hilfen ── */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function absaetze(text) {
    // **fett**, *kursiv*, ~~durchgestrichen~~, eine Zeile "---" (Szenenwechsel) und ein Absatz nur aus █-Zeilen
    // (geschwärzt: ein Balken pro Zeile, so lang wie die Zeile); erst escapen, dann Tags einsetzen
    return String(text).trim().split(/\n\s*\n/).map((p) => {
      p = p.trim();
      if (p === "---") return '<hr class="szenenwechsel">';
      if (/^[█\s]+$/.test(p)) return '<p class="geschwaerzt" role="img" aria-label="Several lines crossed out">' +
        p.split(/\n/).map((z) => '<span style="width:' + Math.min(z.trim().length * 2.6, 100) + '%"></span>').join("") + "</p>";
      return "<p>" + esc(p).replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
        .replace(/~~([^~\n]+)~~/g, "<s>$1</s>").replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }
  async function sha256(text) {
    const daten = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", daten);
    return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function platzhalterTeaser() {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">' +
      '<rect width="600" height="400" fill="#1d2b3a"/>' +
      '<g transform="translate(300 215)">' +
      '<rect x="-110" y="-60" width="220" height="150" rx="6" fill="#b8323c"/>' +
      '<rect x="-125" y="-95" width="250" height="45" rx="6" fill="#d1414b"/>' +
      '<rect x="-14" y="-95" width="28" height="185" fill="#f1d38a"/>' +
      '<path d="M0 -95 C -60 -170 -110 -110 0 -95 C 110 -110 60 -170 0 -95Z" fill="none" stroke="#f1d38a" stroke-width="14"/>' +
      "</g>" +
      '<text x="300" y="365" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#cfe0ee">Hier erscheint dein Teaserbild</text>' +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ── Tag 24: Formular ── */
  function tag24Html() {
    return (
      '<section class="raetsel" aria-labelledby="raetsel-titel">' +
      '<h3 id="raetsel-titel">Deine Theorie</h3>' +
      '<p class="raetsel-intro">Wer ist der Mörder, und wie wurde die Tat begangen? Schreib deine Vermutung auf und schick sie der Polizei.</p>' +
      '<form id="theorie-form" class="raetsel-form" novalidate>' +
      '<label for="theorie-wer">Wer war es?</label>' +
      '<input id="theorie-wer" name="wer" type="text" autocomplete="off" required>' +
      '<label for="theorie-wie">Wie wurde die Tat begangen?</label>' +
      '<textarea id="theorie-wie" name="wie" rows="5" required></textarea>' +
      '<p class="raetsel-fehler" id="theorie-fehler" hidden></p>' +
      '<button type="submit" class="knopf">Theorie abschicken</button>' +
      "</form>" +
      '<div class="raetsel-eingang" id="theorie-eingang" hidden>' +
      '<p class="raetsel-bestaetigung">Deine Theorie ist bei der Polizei eingegangen.</p>' +
      '<blockquote class="raetsel-zitat" id="theorie-zitat"></blockquote>' +
      "</div>" +
      "</section>"
    );
  }

  function tag24Verdrahten(root) {
    const form = root.querySelector("#theorie-form");
    const eingang = root.querySelector("#theorie-eingang");
    const zitat = root.querySelector("#theorie-zitat");
    const fehler = root.querySelector("#theorie-fehler");

    function zeigeEingang(t) {
      form.hidden = true;
      eingang.hidden = false;
      zitat.innerHTML = "<p><strong>" + esc(t.wer) + "</strong></p>" + absaetze(t.wie);
    }

    const gespeichert = lies(SPEICHER.theorie, null);
    if (gespeichert) zeigeEingang(gespeichert);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const wer = form.wer.value.trim();
      const wie = form.wie.value.trim();
      if (!wer || !wie) {
        fehler.textContent = "Bitte füll beide Felder aus.";
        fehler.hidden = false;
        return;
      }
      fehler.hidden = true;
      const theorie = { wer, wie, zeit: new Date().toISOString() };
      if (cfg.tag24.formularAdresse) {
        const knopf = form.querySelector("button");
        knopf.disabled = true;
        knopf.textContent = "Wird gesendet …";
        try {
          const r = await fetch(cfg.tag24.formularAdresse, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ Mörder: wer, Tathergang: wie }),
          });
          if (!r.ok) throw new Error(r.status);
        } catch (err) {
          knopf.disabled = false;
          knopf.textContent = "Theorie abschicken";
          fehler.textContent = "Die Theorie konnte nicht gesendet werden. Prüf deine Internetverbindung und versuch es noch einmal.";
          fehler.hidden = false;
          return;
        }
      }
      schreib(SPEICHER.theorie, theorie);
      zeigeEingang(theorie);
    });
  }

  /* ── Navigationsleiste ab dem 24. Dezember: Kalender, Auflösung, ganzes Buch ── */
  function blattHtml(id, kopf, s, anhang) {
    return '<div class="szene-blatt" id="' + id + '"><header>' +
      (kopf ? '<p class="szene-kopf">' + esc(kopf) + "</p>" : "") +
      "<h2>" + esc(s.titel) + "</h2></header>" +
      '<div class="szene-text">' + absaetze(s.text) + "</div>" + (anhang || "") + "</div>";
  }
  function aufloesungHtml() {
    return '<div class="hoerbuch">' + audioHtml(cfg.tag24.aufloesung.audio) + "</div>" +
      '<article class="szene">' + blattHtml("aufloesung", "", cfg.tag24.aufloesung,
      '<figure class="raetsel-teaser"><img src="' + esc(cfg.tag24.teaserBild || platzhalterTeaser()) + '" alt="Ein erster Blick auf dein Weihnachtsgeschenk">' +
      "<figcaption>Ein erster Blick auf dein Weihnachtsgeschenk.</figcaption></figure>") + "</article>";
  }
  function buchHtml() {
    const kapitel = cfg.szenen.map((s, i) => ({ id: "kapitel-" + (i + 1), nr: i + 1 + ". ", s }));
    kapitel.push({ id: "kapitel-aufloesung", nr: "", s: cfg.tag24.aufloesung });
    const hoerbar = kapitel.filter((k) => k.s.audio);
    return '<div class="hoerbuch"><label for="hoerbuch-kapitel">Hörbuch</label><select id="hoerbuch-kapitel">' +
      hoerbar.map((k) => '<option value="' + esc(k.s.audio) + '">' + esc(k.nr + k.s.titel) + "</option>").join("") + "</select>" +
      audioHtml(hoerbar[0].s.audio) + "</div>" +
      '<article class="szene"><nav class="szene-blatt buch-inhalt" aria-label="Inhalt"><ul>' +
      kapitel.map((k) => '<li><a href="#' + k.id + '">' + esc(k.nr + k.s.titel) + "</a></li>").join("") + "</ul></nav>" +
      kapitel.map((k, i) => blattHtml(k.id, i < 24 ? "Szene " + (i + 1) + " · " + (i + 1) + ". Dezember" : "", k.s)).join("") +
      "</article>";
  }

  // Hörbuch: ein Player für alle Kapitel, am Ende eines Kapitels läuft das nächste weiter
  function hoerbuchVerdrahten(box) {
    const wahl = box.querySelector("select"), a = box.querySelector("audio");
    const lade = () => { a.src = wahl.value; a.play().catch(() => {}); };
    audioVerdrahten(box.querySelector(".szene-audio"));
    wahl.addEventListener("change", lade);
    a.addEventListener("ended", () => {
      if (wahl.selectedIndex < wahl.options.length - 1) { wahl.selectedIndex++; lade(); }
    });
  }

  // nav: die Leiste, seite: Bereich für Auflösung/Buch, kalenderTeile: was dort verschwindet
  function navigation(nav, seite, kalenderTeile, beimKalender) {
    const form = nav.querySelector("form"), feld = form.querySelector("input"), fehler = nav.querySelector(".nav-fehler");
    const knoepfe = Array.from(nav.querySelectorAll("[data-seite]"));
    const inhalt = { aufloesung: aufloesungHtml, buch: buchHtml };
    let aktiv = "kalender";
    const offen = () => freigeschaltet(24) && lies(SPEICHER.passwort, false) === true;

    function zeige(name) {
      if (name !== aktiv) {
        aktiv = name;
        seite.querySelectorAll("audio").forEach((a) => a.pause()); // ein entferntes <audio> spielt sonst weiter
        seite.innerHTML = inhalt[name] ? inhalt[name]() : "";
        if (name === "aufloesung") audioVerdrahten(seite.querySelector(".szene-audio"));
        if (name === "buch") hoerbuchVerdrahten(seite.querySelector(".hoerbuch"));
        seite.scrollTop = 0;
      }
      seite.hidden = name === "kalender";
      kalenderTeile.forEach((t) => { t.hidden = name !== "kalender"; });
      knoepfe.forEach((k) => {
        if (k.dataset.seite === name) k.setAttribute("aria-current", "page");
        else k.removeAttribute("aria-current");
      });
    }
    function pruefen() {
      const frei = offen();
      nav.hidden = !freigeschaltet(24);
      form.hidden = frei;
      knoepfe.forEach((k) => {
        const zu = k.dataset.seite !== "kalender" && !frei;
        k.classList.toggle("zu", zu);
        k.setAttribute("aria-label", k.textContent.trim() + (zu ? ", verschlossen" : ""));
      });
      zeige(frei ? aktiv : "kalender");
    }

    knoepfe.forEach((k) => k.addEventListener("click", () => {
      if (k.classList.contains("zu")) { hinweis("Noch verschlossen. Gib oben das Passwort ein."); feld.focus(); return; }
      zeige(k.dataset.seite);
      if (k.dataset.seite === "kalender") beimKalender();
    }));
    feld.addEventListener("input", () => { fehler.hidden = true; });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const wort = feld.value.trim().toLowerCase();
      if (!wort) return;
      let ok = false;
      try { ok = (await sha256(wort)) === cfg.tag24.codewortHash; } catch (err) {}
      fehler.hidden = ok;
      if (!ok) { feld.select(); return; }
      feld.value = "";
      schreib(SPEICHER.passwort, true);
      pruefen();
      hinweis("Auflösung und Buch sind jetzt offen.");
    });
    window.addEventListener("kalender:aenderung", pruefen);
    pruefen();
  }

  /* ── Szenen-Dialog ── */
  let dialog = null;
  function zeigeSzene(n, optionen) {
    optionen = optionen || {};
    const s = cfg.szenen[n - 1] || { titel: "", text: "" };
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "szene-dialog";
      dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => {
        audioStoppen();
        if (optionen.beimSchliessen) optionen.beimSchliessen();
      });
      document.body.appendChild(dialog);
    }
    audioStoppen(); // ein entferntes <audio> spielt sonst weiter
    const kopf = optionen.kopfzeile ? optionen.kopfzeile(n) : "Szene " + n + " · " + n + ". Dezember";
    dialog.innerHTML =
      '<article class="szene">' +
      '<button type="button" class="szene-zu" aria-label="Schließen"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2L12 12M12 2L2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
      '<div class="szene-blatt">' +
      "<header>" +
      '<p class="szene-kopf">' + esc(kopf) + "</p>" +
      "<h2>" + esc(s.titel) + "</h2>" +
      (s.audio ? audioHtml(s.audio) : "") +
      "</header>" +
      '<div class="szene-text">' + absaetze(s.text) + "</div>" +
      (n === 24 ? tag24Html() : "") +
      "</div></article>";
    dialog.querySelector(".szene-zu").addEventListener("click", () => dialog.close());
    if (n === 24) tag24Verdrahten(dialog);
    if (s.audio) audioVerdrahten(dialog.querySelector(".szene-audio"));
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector(".szene").scrollTop = 0;
  }

  /* ── Vorlese-Player im Szenen-Dialog ── */
  function audioStoppen() {
    if (dialog) dialog.querySelectorAll("audio").forEach((a) => a.pause());
  }
  function audioHtml(datei) {
    return '<div class="szene-audio">' +
      '<audio preload="metadata" src="' + esc(datei) + '"></audio>' +
      '<button type="button" data-schritt="-15" aria-label="15 Sekunden zurück">−15</button>' +
      '<button type="button" class="audio-spielen" aria-label="Abspielen">▶︎</button>' +
      '<button type="button" data-schritt="15" aria-label="15 Sekunden vor">+15</button>' +
      '<input type="range" min="0" max="0" step="1" value="0" aria-label="Position in der Aufnahme">' +
      '<span class="audio-zeit">0:00 / 0:00</span>' +
      "</div>";
  }
  function audioVerdrahten(box) {
    const a = box.querySelector("audio"), spielen = box.querySelector(".audio-spielen");
    const balken = box.querySelector("input"), zeit = box.querySelector(".audio-zeit");
    const mmss = (t) => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
    const dauer = () => (isFinite(a.duration) ? a.duration : 0);
    const zeigen = () => {
      balken.max = Math.floor(dauer());
      balken.value = a.currentTime;
      zeit.textContent = mmss(a.currentTime) + " / " + mmss(dauer());
      balken.setAttribute("aria-valuetext", zeit.textContent);
    };
    const knopf = () => {
      spielen.textContent = a.paused ? "▶︎" : "❚❚";
      spielen.setAttribute("aria-label", a.paused ? "Abspielen" : "Pause");
    };
    ["loadedmetadata", "durationchange", "timeupdate", "seeked"].forEach((e) => a.addEventListener(e, zeigen));
    ["play", "pause"].forEach((e) => a.addEventListener(e, knopf));
    spielen.addEventListener("click", () => (a.paused ? a.play().catch(() => hinweis("Die Aufnahme lässt sich nicht abspielen.")) : a.pause()));
    box.querySelectorAll("[data-schritt]").forEach((b) => b.addEventListener("click", () => {
      a.currentTime = Math.max(0, Math.min(dauer(), a.currentTime + Number(b.dataset.schritt)));
    }));
    balken.addEventListener("input", () => { a.currentTime = Number(balken.value); });
  }

  /* ── Hinweis-Toast ── */
  let toast = null, toastTimer = null;
  function hinweis(text) {
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "kalender-hinweis";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add("sichtbar");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("sichtbar"), 3200);
  }

  /* ── Vorschau-Leiste (nur wenn vorschau: true) ── */
  // optionen.papier: zusätzlich den Schalter "Papier: bleibt / nur beim Öffnen" zeigen
  function vorschauLeiste(optionen) {
    if (!cfg.vorschau) return;
    optionen = optionen || {};
    const leiste = document.createElement("div");
    leiste.className = "vorschau-leiste";
    let opts = '<option value="alle">Alle Türchen frei</option><option value="vorher">30. November (vor dem Start)</option>';
    for (let i = 1; i <= 24; i++) opts += '<option value="' + i + '">' + i + ". Dezember</option>";
    leiste.innerHTML =
      '<span>Vorschau</span><label for="vorschau-datum">Datum simulieren</label>' +
      '<select id="vorschau-datum" aria-label="Datum simulieren">' + opts + "</select>" +
      (optionen.papier
        ? '<label class="vorschau-papier" for="vorschau-papier">Papier</label>' +
          '<select id="vorschau-papier" aria-label="Papier"><option value="bleibt">bleibt</option>' +
          '<option value="kurz">nur beim Öffnen</option></select>'
        : "") +
      '<button type="button" id="vorschau-reset">Zurücksetzen</button>';
    document.body.appendChild(leiste);
    const psel = leiste.querySelector("#vorschau-papier");
    if (psel) {
      psel.value = papierBleibt() ? "bleibt" : "kurz";
      psel.addEventListener("change", () => { schreib(SPEICHER.papier, psel.value, sessionStorage); melde(); });
    }
    const sel = leiste.querySelector("#vorschau-datum");
    sel.value = String(simulation());
    sel.addEventListener("change", () => {
      const v = sel.value;
      schreib(SPEICHER.simulation, v === "alle" || v === "vorher" ? v : Number(v), sessionStorage);
      melde();
    });
    leiste.querySelector("#vorschau-reset").addEventListener("click", () => {
      schreib(SPEICHER.geoeffnet, []);
      try { localStorage.removeItem(SPEICHER.theorie); localStorage.removeItem(SPEICHER.passwort); } catch (e) {}
      melde();
    });
  }

  window.Kalender = {
    cfg, heute, freigeschaltet, tageBis, geoeffnet, merkeGeoeffnet,
    gesperrtText, papierBleibt, zeigeSzene, hinweis, vorschauLeiste, navigation, esc, position,
  };
})();
