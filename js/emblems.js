/* Emblemas originais em SVG (viewBox 0 0 100 100). Traço só, sem preenchimento,
   para herdar a cor do tema. Desenhados para este site, não copiam arte oficial. */
(function () {
  var shield = '<path class="e-shield" d="M50 5 L88 15 V47 C88 71 71 87 50 95 C29 87 12 71 12 47 V15 Z"/>';
  var E = {
    stark:
      '<path d="M7 44 L9 41 L20 38 L31 34 L37 31 L41 25 L47 20 L50 5 L57 13 L61 16 L64 5 L70 18 L76 23 L81 29 L78 32 L86 37 L81 40 L90 47 L82 49 L90 58 L82 59 L88 69 L79 68 L83 80 L74 75 L74 88 L66 80 L61 92 L57 81 L52 71 L46 64 L39 59 L31 57 L22 57 L15 56 L12 53 L18 51 L33 49 L20 47 L9 47 Z"/>' +
      '<path class="e-det" d="M41 33 L48 30 L45 34 Z"/><path class="e-det" d="M54 15 L57 22 M65 14 L67 21"/><path class="e-det" d="M60 40 L68 55 M66 44 L76 58 M57 50 L63 65"/>',
    lannister:
      '<circle cx="50" cy="50" r="12"/>' +
      (function () { var s = ''; for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2, b = a + Math.PI / 14;
        s += '<path d="M' + (50 + Math.cos(a) * 13).toFixed(1) + ' ' + (50 + Math.sin(a) * 13).toFixed(1) +
          ' Q' + (50 + Math.cos(b) * 33).toFixed(1) + ' ' + (50 + Math.sin(b) * 33).toFixed(1) + ' ' +
          (50 + Math.cos(a + Math.PI / 7) * 13).toFixed(1) + ' ' + (50 + Math.sin(a + Math.PI / 7) * 13).toFixed(1) + '"/>'; } return s; })() +
      '<path d="M42 45 L47 47 M58 45 L53 47"/><path d="M47 51 L53 51 L50 55 Z"/><path d="M45 59 L50 56 L55 59"/><path d="M38 38 L41 34 L44 38 M62 38 L59 34 L56 38"/>',
    targaryen:
      '<path d="M44 52 C36 40 24 30 8 26 C12 34 11 42 7 50 C14 49 18 52 19 58 C25 55 30 57 32 62 C36 58 41 58 45 62 Z"/>' +
      '<path d="M56 52 C64 40 76 30 92 26 C88 34 89 42 93 50 C86 49 82 52 81 58 C75 55 70 57 68 62 C64 58 59 58 55 62 Z"/>' +
      '<path d="M50 46 C58 50 60 62 54 72 C50 78 56 84 66 81 C60 87 47 85 45 76 C43 68 41 56 50 46 Z"/>' +
      '<path d="M47 48 C46 38 47 31 48 25 L52 25 C53 31 54 38 53 48 Z"/>' +
      '<path d="M45 51 C40 45 35 41 31 34 L34 31 C38 37 43 42 49 47 Z"/>' +
      '<path d="M55 51 C60 45 65 41 69 34 L66 31 C62 37 57 42 51 47 Z"/>' +
      '<path d="M46 27 C45 21 48 16 52 14 L58 17 L53 19 L55 26 Z"/>' +
      '<path d="M35 33 C30 33 26 30 23 25 L28 26 L24 20 C30 21 35 26 36 31 Z"/>' +
      '<path d="M65 33 C70 33 74 30 77 25 L72 26 L76 20 C70 21 65 26 64 31 Z"/>' +
      '<path d="M45 71 L38 82 L42 82 L48 74 Z"/>' +
      '<path d="M55 73 L60 84 L63 81 L58 71 Z"/>' +
      '<path class="e-det" d="M44 53 L14 30 M44 56 L11 44 M44 59 L21 56 M56 53 L86 30 M56 56 L89 44 M56 59 L79 56"/>' +
      '<path class="e-det" d="M51 18.5 h.01 M29.5 25.5 h.01 M70.5 25.5 h.01"/>',
    mallister:
      '<path d="M50 30 C55 34 56 44 54 56 L50 66 L46 56 C44 44 45 34 50 30 Z"/><path d="M50 22 C54 22 56 26 54 30 L58 31 L53 32 C51 33 49 33 47 31 C45 27 46 22 50 22 Z"/><path d="M46 38 C38 30 26 26 12 28 C18 32 20 34 18 38 C24 38 26 40 24 44 C30 43 33 45 32 50 C38 47 42 48 45 52 Z"/><path d="M54 38 C62 30 74 26 88 28 C82 32 80 34 82 38 C76 38 74 40 76 44 C70 43 67 45 68 50 C62 47 58 48 55 52 Z"/><path d="M46 64 L42 78 L50 72 L58 78 L54 64 Z"/><path d="M46 58 L38 66 L41 67 L47 62 Z"/><path d="M54 58 L62 66 L59 67 L53 62 Z"/>',
    yronwood:
      '<path d="M22 20 H78 V26 H22 Z"/><path d="M23.5 26 V74 L26 82 L28.5 74 V26 Z"/><path d="M35.5 26 V74 L38 82 L40.5 74 V26 Z"/><path d="M47.5 26 V74 L50 82 L52.5 74 V26 Z"/><path d="M59.5 26 V74 L62 82 L64.5 74 V26 Z"/><path d="M71.5 26 V74 L74 82 L76.5 74 V26 Z"/><path d="M22 38 H78 V42 H22 Z"/><path d="M22 54 H78 V58 H22 Z"/><path d="M24 20 L24 12 M76 20 L76 12"/>',
    westerling:
      '<path d="M22 32 C22 21.2 38 21.2 38 32 L30 39.6 Z"/><path d="M30 39.2 L30 24.8 M30 39.2 L25.6 26.4 M30 39.2 L34.4 26.4"/><path d="M42 32 C42 21.2 58 21.2 58 32 L50 39.6 Z"/><path d="M50 39.2 L50 24.8 M50 39.2 L45.6 26.4 M50 39.2 L54.4 26.4"/><path d="M62 32 C62 21.2 78 21.2 78 32 L70 39.6 Z"/><path d="M70 39.2 L70 24.8 M70 39.2 L65.6 26.4 M70 39.2 L74.4 26.4"/><path d="M32 52 C32 41.2 48 41.2 48 52 L40 59.6 Z"/><path d="M40 59.2 L40 44.8 M40 59.2 L35.6 46.4 M40 59.2 L44.4 46.4"/><path d="M52 52 C52 41.2 68 41.2 68 52 L60 59.6 Z"/><path d="M60 59.2 L60 44.8 M60 59.2 L55.6 46.4 M60 59.2 L64.4 46.4"/><path d="M42 72 C42 61.2 58 61.2 58 72 L50 79.6 Z"/><path d="M50 79.2 L50 64.8 M50 79.2 L45.6 66.4 M50 79.2 L54.4 66.4"/>',
    marbrand:
      '<path d="M47 84 L48 58 L40 48 L43 47 L49 54 L50 42 L52 42 L53 52 L60 45 L62 47 L54 58 L55 84 Z"/><path d="M50 12 C56 20 64 20 62 30 C68 28 72 34 68 42 C64 38 58 40 56 44 C54 38 46 38 44 44 C42 40 36 38 32 42 C28 34 32 28 38 30 C36 20 44 20 50 12 Z"/><path d="M34 86 H66 V89 H34 Z"/>',
    crakehall:
      '<path d="M18 54 C18 46 24 40 32 38 C40 32 56 30 68 34 C76 36 82 42 84 50 L88 48 L86 54 C86 60 82 64 78 66 L80 76 L75 76 L72 67 L58 68 L56 77 L51 77 L50 68 L38 67 L36 76 L31 76 L31 64 C26 62 22 60 20 58 L14 60 L16 55 Z"/><path d="M22 57 C19 53 21 50 25 50"/><path d="M36 36 L40 30 L44 34 L48 28 L52 32 L56 28 L60 32 L64 30"/><path d="M30 45 L31 46"/>',
    caron:
      '<path d="M23 28 C25 23 33 22 36 26 L40 24 L38 28 C36 32 30 33 26 31 L21 33 Z"/><path d="M59 26 C61 21 69 20 72 24 L76 22 L74 26 C72 30 66 31 62 29 L57 31 Z"/><path d="M41 48 C43 43 51 42 54 46 L58 44 L56 48 C54 52 48 53 44 51 L39 53 Z"/><path d="M21 70 C23 65 31 64 34 68 L38 66 L36 70 C34 74 28 75 24 73 L19 75 Z"/><path d="M63 68 C65 63 73 62 76 66 L80 64 L78 68 C76 72 70 73 66 71 L61 73 Z"/>',
    greyjoy:
      '<path d="M50 18 C60 24 61 38 55 46 L45 46 C39 38 40 24 50 18 Z"/><path d="M46 34 h0.1 M54 34 h0.1" stroke-linecap="round" stroke-width="3"/>' +
      '<path d="M45 46 C40 56 30 56 28 66 C27 72 33 74 35 69"/><path d="M48 46 C46 60 40 68 42 78 C43 82 48 81 47 77"/>' +
      '<path d="M52 46 C54 60 60 68 58 78 C57 82 52 81 53 77"/><path d="M55 46 C60 56 70 56 72 66 C73 72 67 74 65 69"/>' +
      '<path d="M44 46 C34 50 24 46 22 54 M56 46 C66 50 76 46 78 54"/>',
    baratheon:
      '<path d="M44 50 L56 50 L58 58 L53 72 L50 76 L47 72 L42 58 Z"/><path d="M44 50 L36 46 L42 54 M56 50 L64 46 L58 54"/>' +
      '<path d="M46 50 C40 40 36 32 30 22 M38 37 L28 34 M34 29 L26 22 M30 22 L31 14"/>' +
      '<path d="M54 50 C60 40 64 32 70 22 M62 37 L72 34 M66 29 L74 22 M70 22 L69 14"/>' +
      '<path d="M43 49 L43 42 L46.5 45 L50 39 L53.5 45 L57 42 L57 49"/><path d="M47 60 h0.1 M53 60 h0.1" stroke-linecap="round" stroke-width="3"/>',
    tyrell:
      '<path d="M50 46 C46 44 46 39 50 38 C55 37 57 42 54 46 C51 50 44 49 42 44 C40 37 46 32 52 32 C60 32 64 40 60 47 C56 54 44 55 38 49"/>' +
      '<path d="M38 49 C34 44 34 36 38 31 M60 47 C64 52 62 58 56 60 C50 62 42 61 38 56 C34 52 34 49 38 49"/>' +
      '<path d="M50 61 V82"/><path d="M50 70 C42 70 37 66 35 60 C42 60 47 64 50 70 Z"/><path d="M50 75 C58 75 63 71 65 65 C58 65 53 69 50 75 Z"/>',
    martell:
      '<circle cx="50" cy="50" r="13"/>' +
      (function () { var s = ''; for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2;
        s += '<path d="M' + (50 + Math.cos(a) * 18).toFixed(1) + ' ' + (50 + Math.sin(a) * 18).toFixed(1) + ' L' + (50 + Math.cos(a) * (i % 2 ? 24 : 29)).toFixed(1) + ' ' + (50 + Math.sin(a) * (i % 2 ? 24 : 29)).toFixed(1) + '"/>'; } return s; })() +
      '<path d="M24 80 L76 20"/><path d="M76 20 L68 22 L74 28 Z"/><path d="M28 75 L32 79"/>',
    arryn:
      '<path d="M62 22 A22 22 0 1 0 62 62 A17 17 0 1 1 62 22 Z"/>' +
      '<path d="M50 70 L44 58 L30 50 L42 52 L48 46 L52 30 L54 46 L60 52 L72 50 L58 58 Z"/><path d="M47 70 L50 78 L53 70"/>',
    tully:
      '<path d="M24 60 C30 40 46 28 64 32 C70 33 76 30 80 26 C78 32 79 38 76 42 C70 50 58 52 46 48 C38 46 30 50 24 60 Z"/>' +
      '<path d="M64 32 L62 26 L56 30"/><path d="M48 48 L46 54 L54 50"/><circle cx="70" cy="36" r="1.4"/>' +
      '<path d="M18 70 Q26 65 34 70 T50 70 T66 70 T82 70"/><path d="M18 78 Q26 73 34 78 T50 78 T66 78 T82 78"/>'
  };

  var X = {
    bolton:
      '<path d="M32 28 L68 72 M68 28 L32 72"/><circle cx="50" cy="33" r="5"/><path d="M50 38 V60 M50 44 L38 36 M50 44 L62 36 M50 60 L42 72 M50 60 L58 72"/>' +
      '<path d="M44 80 q0 4 2 6 M56 80 q0 4 -2 6"/>',
    mormont:
      '<path d="M30 58 C30 40 38 30 50 30 C62 30 70 40 70 58 C70 70 62 76 50 76 C38 76 30 70 30 58 Z"/>' +
      '<circle cx="36" cy="32" r="6"/><circle cx="64" cy="32" r="6"/><path d="M44 52 h0.1 M56 52 h0.1" stroke-width="3"/><path d="M44 62 Q50 58 56 62 L50 68 Z"/>',
    karstark:
      '<circle cx="50" cy="50" r="7"/>' +
      (function () { var s = ''; for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2, L = i % 2 ? 20 : 32;
        s += '<path d="M' + (50 + Math.cos(a) * 11).toFixed(1) + ' ' + (50 + Math.sin(a) * 11).toFixed(1) + ' L' + (50 + Math.cos(a) * L).toFixed(1) + ' ' + (50 + Math.sin(a) * L).toFixed(1) + '"/>'; } return s; })(),
    umber:
      '<rect x="26" y="36" width="16" height="10" rx="5"/><rect x="58" y="36" width="16" height="10" rx="5"/><path d="M42 41 L46 41 M54 41 L58 41"/>' +
      '<path d="M46 37 L49 45 M54 37 L51 45"/><rect x="30" y="56" width="16" height="10" rx="5" transform="rotate(-20 38 61)"/><rect x="54" y="56" width="16" height="10" rx="5" transform="rotate(20 62 61)"/><path d="M50 22 V30 M50 72 V80"/>',
    reed:
      '<path d="M28 60 C34 52 46 50 56 52 C64 53 70 50 74 44 C74 52 70 58 62 60 C52 62 40 62 28 60 Z"/><path d="M36 60 L32 68 M48 61 L46 69 M58 60 L60 68"/>' +
      '<path d="M68 48 h0.1" stroke-width="3"/><path d="M28 60 C22 62 18 58 20 54"/><path d="M24 80 V66 M30 80 V70 M70 80 V68 M76 80 V72"/><path d="M20 82 H80"/>',
    manderly:
      '<path d="M50 22 V78 M40 22 V32 Q40 38 50 38 Q60 38 60 32 V22"/><path d="M38 22 L40 16 L42 22 M48 22 L50 16 L52 22 M58 22 L60 16 L62 22"/>' +
      '<path d="M22 62 Q30 56 38 62 T54 62 T70 62 T86 62 M22 72 Q30 66 38 72 T54 72 T70 72 T86 72"/>',
    frey:
      '<path d="M24 78 V30 H38 V78 M62 78 V30 H76 V78"/><path d="M24 30 V24 H28 V30 M34 30 V24 H38 V30 M62 30 V24 H66 V30 M72 30 V24 H76 V30"/>' +
      '<path d="M38 52 Q50 44 62 52 M38 58 H62"/><path d="M29 42 h2 M69 42 h2 M29 62 h2 M69 62 h2"/><path d="M18 78 H82"/><path d="M22 84 Q30 80 38 84 T54 84 T70 84 T86 84"/>',
    royce:
      '<circle cx="36" cy="36" r="3"/><circle cx="64" cy="36" r="3"/><circle cx="50" cy="50" r="3"/><circle cx="36" cy="64" r="3"/><circle cx="64" cy="64" r="3"/>' +
      '<path d="M24 24 h6 M34 24 l3 -4 l3 4 M44 24 h4 v-4 M54 24 l4 -4 M62 24 h6 M72 22 v4"/><path d="M24 78 l4 -4 M32 78 h6 M42 78 v-4 h4 M52 78 l3 -4 l3 4 M64 78 h6 M74 74 v4"/>',
    clegane:
      (function () { var s = ''; [[50, 30], [34, 58], [66, 58]].forEach(function (c) { var x = c[0], y = c[1];
        s += '<path d="M' + (x - 9) + ' ' + (y - 4) + ' L' + (x - 7) + ' ' + (y - 12) + ' L' + (x - 3) + ' ' + (y - 6) + ' L' + (x + 3) + ' ' + (y - 6) + ' L' + (x + 7) + ' ' + (y - 12) + ' L' + (x + 9) + ' ' + (y - 4) + ' L' + (x + 6) + ' ' + (y + 6) + ' L' + x + ' ' + (y + 11) + ' L' + (x - 6) + ' ' + (y + 6) + ' Z"/>' +
          '<path d="M' + (x - 2) + ' ' + (y + 6) + ' H' + (x + 2) + '"/>'; }); return s; })(),
    tarly:
      '<path d="M38 20 Q66 50 38 80"/><path d="M38 20 L38 80"/><path d="M24 50 H72 M66 45 L72 50 L66 55 M26 46 L22 50 L26 54"/>',
    hightower:
      '<path d="M32 80 H68 M35 80 V66 H65 V80 M39 66 V52 H61 V66 M43 52 V38 H57 V52 M46 38 V28 H54 V38"/>' +
      '<path d="M50 26 C46 22 46 16 50 12 C50 16 53 17 53 20 C55 18 55 16 55 15 C57 19 55 24 50 26 Z"/><path d="M50 58 V62 M50 44 V47"/>',
    florent:
      '<path d="M50 70 L38 50 L36 32 L44 40 L50 36 L56 40 L64 32 L62 50 Z"/><path d="M44 50 L47 51 M56 50 L53 51 M48 64 H52"/>' +
      (function () { var s = ''; for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2; s += '<circle cx="' + (50 + Math.cos(a) * 31).toFixed(1) + '" cy="' + (52 + Math.sin(a) * 31).toFixed(1) + '" r="2.6"/>'; } return s; })(),
    tarth:
      '<path d="M50 18 V84 M14 50 H86"/><circle cx="34" cy="34" r="6"/><path d="M34 22 V25 M34 43 V46 M22 34 H25 M43 34 H46"/>' +
      '<path d="M70 28 A8 8 0 1 0 70 42 A6 6 0 1 1 70 28 Z"/><path d="M34 58 A8 8 0 1 0 34 72 A6 6 0 1 1 34 58 Z"/><circle cx="66" cy="66" r="6"/><path d="M66 54 V57 M66 75 V78 M54 66 H57 M75 66 H78"/>',
    velaryon:
      '<path d="M54 24 C64 24 66 34 58 38 C50 42 46 50 52 58 C58 66 54 76 44 76 C38 76 36 70 40 68 C44 66 46 70 44 72"/>' +
      '<path d="M54 24 L46 22 L50 30 M58 38 C66 44 64 52 58 56"/><path d="M56 28 h0.1" stroke-width="3"/><path d="M50 30 L44 34 L50 38"/>',
    dayne:
      '<path d="M50 84 V40 M44 40 H56 M50 40 L47 30 L50 18 L53 30 Z" transform="rotate(0)"/><path d="M42 80 H58"/>' +
      '<path d="M72 22 L74 28 L80 28 L75 32 L77 38 L72 34 L67 38 L69 32 L64 28 L70 28 Z"/><path d="M66 40 L58 52 M70 42 L64 50"/>'
  };
  for (var k in X) E[k] = X[k];
  window.GOT_EMBLEM = function (id, withShield) {
    return '<svg class="emblem" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + (withShield === false ? '' : shield) + '<g class="e-art">' + ((window.GOT_BRASOES || {})[id] || E[id]) + '</g></svg>';
  };
})();
