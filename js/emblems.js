/* Emblemas originais em SVG (viewBox 0 0 100 100). Traço só, sem preenchimento,
   para herdar a cor do tema. Desenhados para este site, não copiam arte oficial. */
(function () {
  var shield = '<path class="e-shield" d="M50 5 L88 15 V47 C88 71 71 87 50 95 C29 87 12 71 12 47 V15 Z"/>';
  var E = {
    stark:
      '<path d="M37 37 L31 19 L45 31"/><path d="M63 37 L69 19 L55 31"/>' +
      '<path d="M45 31 L50 30 L55 31 L63 37 L68 50 L61 58 L57 71 L50 77 L43 71 L39 58 L32 50 L37 37 Z"/>' +
      '<path d="M41 48 L46 50 M59 48 L54 50"/><path d="M50 52 V68 M46 68 H54 L50 73 Z"/>' +
      '<path d="M32 50 L26 57 L36 57 M68 50 L74 57 L64 57"/><path d="M39 58 L44 63 M61 58 L56 63"/>',
    lannister:
      '<circle cx="50" cy="50" r="12"/>' +
      (function () { var s = ''; for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2, b = a + Math.PI / 14;
        s += '<path d="M' + (50 + Math.cos(a) * 13).toFixed(1) + ' ' + (50 + Math.sin(a) * 13).toFixed(1) +
          ' Q' + (50 + Math.cos(b) * 33).toFixed(1) + ' ' + (50 + Math.sin(b) * 33).toFixed(1) + ' ' +
          (50 + Math.cos(a + Math.PI / 7) * 13).toFixed(1) + ' ' + (50 + Math.sin(a + Math.PI / 7) * 13).toFixed(1) + '"/>'; } return s; })() +
      '<path d="M42 45 L47 47 M58 45 L53 47"/><path d="M47 51 L53 51 L50 55 Z"/><path d="M45 59 L50 56 L55 59"/><path d="M38 38 L41 34 L44 38 M62 38 L59 34 L56 38"/>',
    targaryen:
      '<path d="M50 78 C38 72 37 58 44 48 C44 54 47 57 50 57 C45 47 49 34 50 22 C55 33 59 43 55 55 C58 55 61 52 61 46 C66 58 63 72 50 78 Z"/>' +
      '<path d="M33 76 C25 70 24 60 29 52 C30 57 32 59 35 59 C32 52 35 45 36 38 C41 46 42 55 39 62"/>' +
      '<path d="M67 76 C75 70 76 60 71 52 C70 57 68 59 65 59 C68 52 65 45 64 38 C59 46 58 55 61 62"/>',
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
  window.GOT_EMBLEM = function (id, withShield) {
    return '<svg class="emblem" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + (withShield === false ? '' : shield) + '<g class="e-art">' + E[id] + '</g></svg>';
  };
})();
