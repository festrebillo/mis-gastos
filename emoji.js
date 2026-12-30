/* Mis Gastos · iconos de línea en lugar de emoticones.
   Aspecto sobrio (banca): cada emoji que sea un símbolo útil (categorías, método de pago, lugar…) se dibuja como un ícono de línea
   de un solo tono; los emoji decorativos del texto se quitan. Dentro de los cuadros de ícono, un emoji sin dibujo propio se muestra
   como un punto neutro. «Ajustes → Emoticones del teléfono» (PREF.emoji = "sys") devuelve los emoji originales. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", activo = false, obs = null, RE = null, RE_VIS = null;
  try {
    RE = new RegExp("(?:\\p{Regional_Indicator}{2}|[#*0-9]\\uFE0F?\\u20E3|\\p{Extended_Pictographic}(?:\\uFE0F|[\\u{1F3FB}-\\u{1F3FF}])?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?)*)", "gu");
    RE_VIS = /\p{Emoji_Presentation}|\uFE0F|\u20E3/u;
  } catch (e) { RE = null; }
  var SALTAR = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, TITLE: 1, SVG: 1, svg: 1 };
  var CONT = ".ico,.gi,.le,.lk-ic,.mpi em,.logro .le";         // cuadros de ícono: aquí un emoji nunca se quita

  /* trazos de 24×24 (estilo línea) */
  var D = {
    cart: "M3 4h2.2l2.3 11h10.3l2-8H6.3M9.5 20h.01M17 20h.01",
    food: "M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21V3c-2.2 1.6-3.2 4.2-3.2 7.5V14H17",
    car: "M5 17l1.6-5.3A2 2 0 0 1 8.5 10.3h7a2 2 0 0 1 1.9 1.4L19 17M3 17h18v3H3zM7 20v1.5M17 20v1.5M7.5 14h.01M16.5 14h.01",
    fuel: "M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 9h2.5a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3M6.5 8h5",
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.7 10.7c.8.7 1.2 1.5 1.2 2.3h5c0-.8.4-1.6 1.2-2.3A6 6 0 0 0 12 3z",
    pill: "M10.5 20.5l-7-7a4.9 4.9 0 0 1 7-7l7 7a4.9 4.9 0 0 1-7 7zM8.5 8.5l7 7",
    care: "M9 3h6v3H9zM8 6h8v3H8zM7 9h10v12H7zM10 14h4",
    shirt: "M8.5 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5.5-3a3.5 3.5 0 0 1-7 0z",
    gift: "M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H8.5a2.5 2.5 0 1 1 0-5C10.7 2 12 4.5 12 7zm0 0h3.5a2.5 2.5 0 1 0 0-5C13.3 2 12 4.5 12 7z",
    ticket: "M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 7v10",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    card: "M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20M6 15h4",
    tv: "M3 6h18v11H3zM8 21h8M12 17v4",
    alert: "M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
    bag: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
    cash: "M2 6h20v12H2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 12h.01M18 12h.01",
    lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
    pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
    tag: "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01",
    memo: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5",
    camera: "M4 8h3l2-3h6l2 3h3v12H4zM12 11a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",
    mic: "M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v4",
    target: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zM12 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2z",
    shield: "M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z",
    sprout: "M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-3 2-5 6-5 0 3-2 5-6 5z",
    medal: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.7L7 22l5-3 5 3-1.2-8.3",
    flame: "M12 22c4 0 7-2.8 7-7 0-3-2-5-3-7-1 2-2 2.5-3 2.5C13 8 12 5 10 2 8 5 5 8 5 15c0 4.2 3 7 7 7z",
    send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
    chart: "M3 3v18h18M7 15v3M12 10v8M17 6v12",
    home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
    phone: "M7 2h10v20H7zM11 18h2",
    music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z",
    bus: "M5 3h14v14H5zM5 11h14M8 21v-4M16 21v-4M8.5 14h.01M15.5 14h.01",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0",
    up: "M12 19V5M6 11l6-6 6 6",
    down: "M12 5v14M6 13l6 6 6-6",
    dot: "M12 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
  };
  /* emoji → ícono */
  var MAPA = {
    "1f6d2": "cart", "1f354": "food", "1f37d": "food", "1f355": "food", "1f32f": "food", "2615": "food", "1f957": "food",
    "1f695": "car", "1f697": "car", "1f699": "car", "1f68c": "bus", "26fd": "fuel", "1f4a1": "bulb", "1f48a": "pill",
    "1f9f4": "care", "1f455": "shirt", "1f381": "gift", "1f389": "ticket", "1f3ac": "ticket", "1f91d": "users", "1f465": "users",
    "1f4b3": "card", "1f4fa": "tv", "1f6a8": "alert", "26a0": "alert", "1f6cd": "bag", "1f4b5": "cash", "1f4b0": "cash", "1f4b8": "cash", "1fa99": "cash",
    "1f512": "lock", "1f4cd": "pin", "1f3f7": "tag", "1f4dd": "memo", "1f4f7": "camera", "1f3a4": "mic", "1f399": "mic",
    "1f3af": "target", "1f6e1": "shield", "1f331": "sprout", "1f3c5": "medal", "1f3c6": "medal", "1f947": "medal", "1f525": "flame",
    "2708": "send", "1f4c8": "chart", "1f4ca": "chart", "1f3e0": "home", "1f4f1": "phone", "1f3b6": "music", "1f3b5": "music", "1f514": "bell"
  };
  /* tono suave por familia de categoría (para el cuadro del ícono) */
  var TONO = { food: "a", cart: "b", bag: "b", shirt: "b", car: "c", fuel: "c", bus: "c", bulb: "d", phone: "d", tv: "d", music: "d", pill: "e", care: "e", gift: "f", ticket: "f", users: "f", card: "g", cash: "g" };
  function clave(s) {
    var r = [], i = 0, c;
    while (i < s.length) { c = s.codePointAt(i); i += c > 0xFFFF ? 2 : 1; if (c !== 0xFE0F && c !== 0x200D) r.push(c.toString(16)); }
    return r.join("-");
  }
  function icono(nombre, alt) {
    var s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    s.setAttribute("class", "mgi"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("role", "img"); s.setAttribute("aria-label", alt || "");
    p.setAttribute("d", D[nombre] || D.dot); s.appendChild(p); return s;
  }
  function esVisible(m) { return RE_VIS && RE_VIS.test(m); }            // ✔ ✓ ★ … (de texto) se respetan; solo se tocan los emoji reales
  function dentroDe(n, sel) { var p = n.parentNode; return !!(p && p.closest && p.closest(sel)); }
  function texto(n) {
    var t = n.nodeValue; if (!t || t.length > 4000) return;
    var p = n.parentNode; if (!p || SALTAR[p.nodeName] || (p.closest && (p.closest("svg") || p.closest("#mascota") || p.closest("[data-emoji=keep]")))) return;
    RE.lastIndex = 0; if (!RE.test(t)) return;
    RE.lastIndex = 0;
    var cont = dentroDe(n, CONT), frag = document.createDocumentFragment(), ult = 0, m, hubo = false;
    while ((m = RE.exec(t))) {
      if (!esVisible(m[0])) continue;
      var k = clave(m[0]).split("-")[0], nombre = MAPA[k];
      if (!nombre && cont) continue;                                        // emoji sin ícono de línea (p. ej. categoría propia): se deja como emoji
      var fin = m.index + m[0].length;
      if (m.index > ult) frag.appendChild(document.createTextNode(t.slice(ult, m.index)));
      if (nombre) { frag.appendChild(icono(nombre, m[0])); var cc = p.closest && p.closest(".ico,.gi"); if (cc && TONO[nombre]) cc.setAttribute("data-k", TONO[nombre]); }
      else if (t.charAt(fin) === " ") fin++;                               // emoji decorativo: se quita con su espacio
      ult = fin; hubo = true;
    }
    if (!hubo) return;
    if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult)));
    p.replaceChild(frag, n);
  }
  function procesar(raiz) {
    if (!raiz) return;
    if (raiz.nodeType === 3) { texto(raiz); return; }
    if (raiz.nodeType !== 1 || SALTAR[raiz.nodeName] || (raiz.closest && raiz.closest("svg"))) return;
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), arr = [], n;
    while ((n = w.nextNode())) arr.push(n);
    arr.forEach(texto);
  }
  function activar() {
    if (!RE || activo) return; activo = true;
    procesar(document.body);
    obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") texto(m.target);
        else Array.prototype.forEach.call(m.addedNodes, function (n) { procesar(n); });
      });
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function desactivar() {
    activo = false; if (obs) { obs.disconnect(); obs = null; }
    Array.prototype.forEach.call(document.querySelectorAll("svg.mgi"), function (s) { s.parentNode.replaceChild(document.createTextNode(s.getAttribute("aria-label") || ""), s); });
  }
  function quiere() { try { var p = JSON.parse(localStorage.getItem("mg_pref")) || {}; return p.emoji !== "sys"; } catch (e) { return true; } }
  function iniciar() { if (RE && quiere()) activar(); }
  window.MGE = { svg: function (n) { var e = icono(n, ""); e.setAttribute("aria-hidden", "true"); e.removeAttribute("role"); return e.outerHTML; }, set: function (si) { if (si) activar(); else desactivar(); }, ok: function () { return !!RE; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
