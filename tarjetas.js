/* Mis Gastos · diseños de tarjeta (dibujados en SVG).
   Estilo Wallet (simple, plano): logo arriba, últimos 4 abajo, red a la derecha. Reproducen el aspecto de las tarjetas reales SIN datos personales: solo arte (fondo, logo, chip, red).
   Proporción real de una tarjeta (85,6 × 54 mm = 1,586). Todas se muestran horizontales, en la misma dirección.
   Los últimos 4 dígitos y los montos los pone la app encima. */
(function () {
  "use strict";
  var W = 360, H = 227;          // horizontal
  var PW = 190, PH = 301;        // vertical

  function contactless(x, y, c, k) {
    k = k || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round"><path d="M0 -9Q7 0 0 9"/><path d="M7 -14Q18 0 7 14"/><path d="M14 -19Q29 0 14 19"/></g>';
  }
  function chip(x, y, base, base2, line, k) {
    k = k || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><defs><linearGradient id="ch' + x + y + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + base + '"/><stop offset="1" stop-color="' + base2 + '"/></linearGradient></defs>' +
      '<rect width="44" height="34" rx="6.5" fill="url(#ch' + x + y + ')"/><g fill="none" stroke="' + line + '" stroke-width="1.1" opacity=".8"><rect x="16" y="10" width="12" height="14" rx="3"/><path d="M0 11h16M0 23h16M28 11h16M28 23h16M22 0v10M22 24v10"/></g></g>';
  }
  function visa(x, y, c, debito, k) {
    k = k || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><text x="0" y="0" text-anchor="end" font-family="-apple-system,SF Pro Display,Helvetica Neue,Segoe UI,Arial,sans-serif" font-weight="800" font-style="italic" font-size="24" fill="' + c + '" letter-spacing="-1">VISA</text>' +
      (debito ? '<text x="0" y="15" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="12" fill="' + c + '" opacity=".95">Débito</text>' : "") + '</g>';
  }

  /* ---------- BCP (dorado, como se ve en la Wallet de iOS) ---------- */
  var FS = '-apple-system,SF Pro Display,Helvetica Neue,Segoe UI,Arial,sans-serif';
  function bcpFondo(id) {
    var wave = 'M-2 126C70 138 150 128 200 112S300 84 362 100L362 230L-2 230Z';
    return '<defs>' +
      '<linearGradient id="bg' + id + '" x1="0" y1=".35" x2="1" y2=".05"><stop offset="0" stop-color="#86692F"/><stop offset=".5" stop-color="#A38743"/><stop offset="1" stop-color="#CDB462"/></linearGradient>' +
      '<radialGradient id="gl' + id + '" cx=".95" cy=".05" r=".7"><stop offset="0" stop-color="#F2E2A6" stop-opacity=".45"/><stop offset="1" stop-color="#F2E2A6" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="rb' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9C170" stop-opacity="0"/><stop offset=".35" stop-color="#D9C170" stop-opacity=".95"/><stop offset=".8" stop-color="#D9C170" stop-opacity=".9"/><stop offset="1" stop-color="#D9C170" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="fd' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff"/></linearGradient>' +
      '<mask id="mk' + id + '"><rect width="' + W + '" height="' + H + '" fill="url(#fd' + id + ')"/></mask>' +
      '<clipPath id="cp' + id + '"><path d="' + wave + '"/></clipPath>' +
      '<pattern id="pt' + id + '" width="17.800" height="17.400" patternUnits="userSpaceOnUse"><path d="M3 4l1.800-1.200L6.600 4 4.800 5.200z" fill="#fff" opacity=".7"/><path d="M11.900 12.700l1.800-1.200 1.800 1.200-1.800 1.200z" fill="#fff" opacity=".55"/></pattern></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#bg' + id + ')"/><rect width="' + W + '" height="' + H + '" fill="url(#gl' + id + ')"/>' +
      '<path d="' + wave + '" fill="#6B521F" opacity=".26"/>' +
      '<path d="M49 69C110 86 150 100 180 112S270 130 312 132" stroke="url(#rb' + id + ')" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M120 138C150 132 165 120 180 112S235 88 285 88S340 94 362 99" stroke="url(#rb' + id + ')" stroke-width="4.500" fill="none" stroke-linecap="round"/>' +
      '<g clip-path="url(#cp' + id + ')"><rect width="' + W + '" height="' + H + '" fill="url(#pt' + id + ')" mask="url(#mk' + id + ')"/></g>';
  }
  function bcpLogo() {
    return '<g transform="translate(20 31) scale(.9)" fill="#fff">' +
      '<path d="M2 3q15 0 17 13q-4 9-15 10q5-5 3-11q-1-6-5-12z"/>' +
      '<text x="22" y="26" font-family="' + FS + '" font-weight="800" font-style="italic" font-size="35" letter-spacing="-1.2">BCP</text>' +
      '<path d="M2 3q15 0 17 13q-4 9-15 10q5-5 3-11q-1-6-5-12z" transform="translate(113 0) scale(-1 1)"/></g>';
  }
  function latam() {
    return '<g transform="translate(258 31)" fill="#fff"><path d="M0 4L16 0v3.500L5 6.500zM0 10L16 6v3.500L5 12.500zM0 16L16 12v3.500L5 18.500zM0 22L8 20v3.500L0 25.500z" opacity=".95"/>' +
      '<text x="22" y="13" font-family="' + FS + '" font-weight="700" font-size="14.500" letter-spacing=".3">LATAM</text>' +
      '<text x="22" y="26" font-family="' + FS + '" font-weight="300" font-size="12" letter-spacing="1.2">PASS</text></g>';
  }
  function cajaVisa() {
    return '<rect x="260" y="174" width="88" height="41" rx="1.5" fill="#fff"/><text x="304" y="203" text-anchor="middle" font-family="' + FS + '" font-weight="800" font-style="italic" font-size="26" fill="#1A1F71" letter-spacing="-1.2">VISA</text>';
  }
  function artBcpOro() {
    return bcpFondo("o") + bcpLogo() + latam() + contactless(331, 90, "#fff", .8) + cajaVisa();
  }
  function artBcpDeb() {
    return bcpFondo("d") + bcpLogo() + contactless(331, 90, "#fff", .8) + cajaVisa() +
      '<text x="304" y="226" text-anchor="middle" font-family="' + FS + '" font-size="0" fill="none"></text>';
  }

  /* ---------- Caja Arequipa (horizontal, azul marino) ---------- */
  function artCaja() {
    return '<defs><linearGradient id="bgc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F4C9E"/><stop offset=".5" stop-color="#12326F"/><stop offset="1" stop-color="#0A1F4A"/></linearGradient>' +
      '<radialGradient id="glc" cx=".15" cy=".05" r=".95"><stop offset="0" stop-color="#7FB2FF" stop-opacity=".38"/><stop offset="1" stop-color="#7FB2FF" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="cuc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4E8F0"/><stop offset="1" stop-color="#A9B0BF"/></linearGradient></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#bgc)"/><rect width="' + W + '" height="' + H + '" fill="url(#glc)"/>' +
      '<path d="M170 -12C300 20 376 112 330 250L400 250L400 -12Z" fill="#05122F" opacity=".3"/>' +
      '<path d="M-10 190C70 150 150 200 230 170S340 120 380 150" stroke="#8DB8FF" stroke-width="1.4" fill="none" opacity=".28"/>' +
      '<g transform="translate(22 19) scale(1.2)"><g transform="translate(8 8)">' +
      '<rect x="-8" y="-8" width="8" height="8" rx="3" fill="#2BB57A"/><rect x="0" y="-8" width="8" height="8" rx="3" fill="#2F8FE0"/>' +
      '<rect x="-8" y="0" width="8" height="8" rx="3" fill="#F5841F"/><rect x="0" y="0" width="8" height="8" rx="3" fill="#E5403A"/>' +
      '<path d="M-3 -3L3 3M3 -3L-3 3" stroke="#12326F" stroke-width="2.600" stroke-linecap="round"/></g>' +
      '<text x="22" y="13" font-family="-apple-system,SF Pro Display,Helvetica Neue,Segoe UI,Arial,sans-serif" font-weight="500" font-size="17" fill="#fff" letter-spacing="-.2">caja</text>' +
      '<text x="23" y="21.500" font-family="-apple-system,SF Pro Display,Helvetica Neue,Segoe UI,Arial,sans-serif" font-weight="400" font-size="7.500" letter-spacing=".6" fill="#fff" opacity=".85">arequipa</text></g>' +
      '<text x="338" y="32" text-anchor="end" font-family="Arial,sans-serif" font-size="10.500" letter-spacing=".4" fill="#fff" opacity=".85">Débito</text>' +
      visa(338, 206, "#fff", false);
  }

  var ESTILOS = {
    bcp_oro: { n: "BCP · LATAM Pass Oro", bg: "#A38743", tx: "#2C1E04", art: artBcpOro, cls: "dis-bcp", w: W, h: H },
    bcp_deb: { n: "BCP · Débito", bg: "#A38743", tx: "#2C1E04", art: artBcpDeb, cls: "dis-bcp", w: W, h: H },
    caja: { n: "Caja Arequipa · Débito", bg: "#1D3F82", tx: "#FFFFFF", art: artCaja, cls: "dis-caja", w: W, h: H }
  };

  window.MGT = {
    W: W, H: H, PW: PW, PH: PH,
    lista: function () { return []; /* diseños con logos en pausa: la app usa el estilo liso de la maqueta */ Object.keys(ESTILOS).map(function (k) { return { id: k, n: ESTILOS[k].n, bg: ESTILOS[k].bg }; }); },
    existe: function (k) { return !!ESTILOS[k]; },
    estilo: function (k) { return ESTILOS[k] || null; },
    /* SVG de fondo de la tarjeta; «foto» usa la imagen que elija el usuario */
    art: function (k, img) {
      var inner, w = W, h = H;
      if (k === "foto") inner = img ? '<image href="' + img + '" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice"/>' : '<rect width="' + W + '" height="' + H + '" fill="#2A3140"/>';
      else if (ESTILOS[k]) { inner = ESTILOS[k].art(); w = ESTILOS[k].w; h = ESTILOS[k].h; }
      else return "";
      return '<svg class="cwa" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + inner + '</svg>';
    }
  };
})();
