  // ============================================================================
  // ADJECTIVE WORD ORDER + FIX THE MISTAKE
  // ----------------------------------------------------------------------------
  // Two games built on the "Describing people & places" deck (describir):
  //   'adj-order'  — tap word tiles into the right Spanish order. Noun before
  //                  adjective, agreement, ser/estar/tener/venir, el/la/un/una.
  //                  No contractions (del/al) yet — the class hasn't had them,
  //                  so venir de never meets a definite masculine place.
  //   'adj-fixit'  — a phrase or sentence with exactly ONE mistake. The noun is
  //                  shown in bold and is always right, so there is one fix:
  //                  "la profesora serio" can only become "la profesora seria",
  //                  never "el profesor serio".
  //
  // Words that describe ethnicity or body size (gringo, asiático, moreno,
  // de piel clara, gordo) stay on the flashcards but are kept out of these
  // generated sentences, so no round reads as a description of a classmate.
  //
  // Tile rounds use the `tiles` field, rendered by renderGameRound in
  // 29-games.js and graded by submitTiles().
  // ============================================================================

  // Adjectives: forms [m. sing., f. sing., m. plur., f. plur.], English, and
  // what they can describe: 'p' people, 'l' places, 'b' both.
  const AO_ADJ = [
    { f: ['alto', 'alta', 'altos', 'altas'], en: 'tall', use: 'p' },
    { f: ['bajo', 'baja', 'bajos', 'bajas'], en: 'short', use: 'p' },
    { f: ['flaco', 'flaca', 'flacos', 'flacas'], en: 'skinny', use: 'p' },
    { f: ['guapo', 'guapa', 'guapos', 'guapas'], en: 'good-looking', use: 'p' },
    { f: ['pelirrojo', 'pelirroja', 'pelirrojos', 'pelirrojas'], en: 'red-haired', use: 'p' },
    { f: ['rubio', 'rubia', 'rubios', 'rubias'], en: 'blond', use: 'p' },
    { f: ['joven', 'joven', 'jóvenes', 'jóvenes'], en: 'young', use: 'p', note: 'joven only changes for plural — and gains an accent: jóvenes' },
    { f: ['ambicioso', 'ambiciosa', 'ambiciosos', 'ambiciosas'], en: 'ambitious', use: 'p' },
    { f: ['inteligente', 'inteligente', 'inteligentes', 'inteligentes'], en: 'smart', use: 'p', note: 'adjectives ending in -e don\'t change for gender' },
    { f: ['perezoso', 'perezosa', 'perezosos', 'perezosas'], en: 'lazy', use: 'p' },
    { f: ['chistoso', 'chistosa', 'chistosos', 'chistosas'], en: 'funny', use: 'p' },
    { f: ['gracioso', 'graciosa', 'graciosos', 'graciosas'], en: 'funny', use: 'p' },
    { f: ['cómico', 'cómica', 'cómicos', 'cómicas'], en: 'comical', use: 'p' },
    { f: ['serio', 'seria', 'serios', 'serias'], en: 'serious', use: 'p' },
    { f: ['tonto', 'tonta', 'tontos', 'tontas'], en: 'silly', use: 'p' },
    { f: ['trabajador', 'trabajadora', 'trabajadores', 'trabajadoras'], en: 'hard-working', use: 'p', note: '-or adjectives add -a for feminine: trabajadora' },
    { f: ['organizado', 'organizada', 'organizados', 'organizadas'], en: 'organized', use: 'b' },
    { f: ['desorganizado', 'desorganizada', 'desorganizados', 'desorganizadas'], en: 'disorganized', use: 'b' },
    { f: ['bueno', 'buena', 'buenos', 'buenas'], en: 'good', use: 'b' },
    { f: ['malo', 'mala', 'malos', 'malas'], en: 'bad', use: 'b' },
    { f: ['bonito', 'bonita', 'bonitos', 'bonitas'], en: 'pretty', use: 'b' },
    { f: ['hermoso', 'hermosa', 'hermosos', 'hermosas'], en: 'beautiful', use: 'b' },
    { f: ['viejo', 'vieja', 'viejos', 'viejas'], en: 'old', use: 'l' },
    { f: ['feo', 'fea', 'feos', 'feas'], en: 'ugly', use: 'l' },
    { f: ['grande', 'grande', 'grandes', 'grandes'], en: 'big', use: 'l', note: 'grande doesn\'t change for gender' },
    { f: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'], en: 'small', use: 'b' }
  ];
  // Phrases that never change form, whatever the noun.
  const AO_HAIR = [
    { f: 'de pelo negro', en: 'black-haired' },
    { f: 'de pelo castaño', en: 'brown-haired' }
  ];
  // Nouns: [singular, plural], gender, English, person or place.
  const AO_NOUN = [
    { s: 'chico', p: 'chicos', g: 'm', en: ['boy', 'boys'], k: 'p' },
    { s: 'chica', p: 'chicas', g: 'f', en: ['girl', 'girls'], k: 'p' },
    { s: 'niño', p: 'niños', g: 'm', en: ['child', 'children'], k: 'p' },
    { s: 'niña', p: 'niñas', g: 'f', en: ['girl', 'girls'], k: 'p' },
    { s: 'profesor', p: 'profesores', g: 'm', en: ['teacher (m.)', 'teachers (m.)'], k: 'p' },
    { s: 'profesora', p: 'profesoras', g: 'f', en: ['teacher (f.)', 'teachers (f.)'], k: 'p' },
    { s: 'tienda', p: 'tiendas', g: 'f', en: ['store', 'stores'], k: 'l' },
    { s: 'escuela', p: 'escuelas', g: 'f', en: ['school', 'schools'], k: 'l' },
    { s: 'clase', p: 'clases', g: 'f', en: ['class', 'classes'], k: 'l' },
    { s: 'parque', p: 'parques', g: 'm', en: ['park', 'parks'], k: 'l' },
    { s: 'casa', p: 'casas', g: 'f', en: ['house', 'houses'], k: 'l' },
    { s: 'gimnasio', p: 'gimnasios', g: 'm', en: ['gym', 'gyms'], k: 'l' },
    { s: 'oficina', p: 'oficinas', g: 'f', en: ['office', 'offices'], k: 'l' },
    { s: 'biblioteca', p: 'bibliotecas', g: 'f', en: ['library', 'libraries'], k: 'l' },
    { s: 'estadio', p: 'estadios', g: 'm', en: ['stadium', 'stadiums'], k: 'l' },
    { s: 'calle', p: 'calles', g: 'f', en: ['street', 'streets'], k: 'l' }
  ];
  // Places people can be in / come from / go to (singular, with gender).
  const AO_PLACES = AO_NOUN.filter(n => n.k === 'l' && n.s !== 'calle');
  const AO_PEOPLE = AO_NOUN.filter(n => n.k === 'p');

  function aoPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function aoShuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function aoIdx(g, plural) { return (plural ? 2 : 0) + (g === 'f' ? 1 : 0); }
  function aoDef(g, plural) { return ['el', 'la', 'los', 'las'][aoIdx(g, plural)]; }
  function aoIndef(g, plural) { return ['un', 'una', 'unos', 'unas'][aoIdx(g, plural)]; }
  // Definite or indefinite, with the English to match.
  function aoArt(g, plural, indef) { return indef ? aoIndef(g, plural) : aoDef(g, plural); }
  function aoEnArt(plural, indef, word) {
    if (!indef) return 'the';
    if (plural) return 'some';
    return /^[aeiou]/i.test(word) ? 'an' : 'a';
  }
  function aoCoin(p) { return Math.random() < p; }
  function aoNounWord(n, plural) { return plural ? n.p : n.s; }
  function aoAdjsFor(n) { return AO_ADJ.filter(a => a.use === 'b' || a.use === n.k); }
  // Pairs that make a silly sentence together ("tall and short").
  const AO_CLASH = [['alto', 'bajo'], ['bueno', 'malo'], ['organizado', 'desorganizado'],
    ['bonito', 'feo'], ['hermoso', 'feo'], ['grande', 'pequeño'], ['serio', 'chistoso'],
    ['serio', 'gracioso'], ['serio', 'cómico'], ['chistoso', 'gracioso'], ['chistoso', 'cómico'],
    ['gracioso', 'cómico'], ['pelirrojo', 'rubio'], ['trabajador', 'perezoso'], ['bonito', 'hermoso']];
  function aoClash(a, b) {
    return AO_CLASH.some(c => (c[0] === a.f[0] && c[1] === b.f[0]) || (c[1] === a.f[0] && c[0] === b.f[0]));
  }
  function aoTwoAdjs(n) {
    const pool = aoShuffle(aoAdjsFor(n));
    const a = pool[0];
    const b = pool.find(x => x !== a && !aoClash(a, x));
    return [a, b];
  }
  function aoCap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function aoSer(plural) { return plural ? 'son' : 'es'; }
  function aoEstar(plural) { return plural ? 'están' : 'está'; }
  function aoGN(g, plural) { return (g === 'f' ? 'feminine' : 'masculine') + ' ' + (plural ? 'plural' : 'singular'); }

  // ---------------------------------------------------------------------------
  // WORD ORDER — each builder returns { en, words, alts?, distractor?, why }
  // `words` is the answer in order; `alts` are other accepted orders.
  // ---------------------------------------------------------------------------
  const AO_BUILDERS = [
    // the tall girl → la chica alta (+ one wrong-form tile that doesn't belong)
    function phraseDef() {
      const n = aoPick(AO_NOUN), pl = Math.random() < 0.45, a = aoPick(aoAdjsFor(n));
      const right = a.f[aoIdx(n.g, pl)];
      const wrongs = a.f.filter(x => x !== right);
      return {
        en: 'the ' + a.en + ' ' + n.en[pl ? 1 : 0],
        words: [aoDef(n.g, pl), aoNounWord(n, pl), right],
        distractor: wrongs.length ? aoPick(wrongs) : null,
        why: 'In Spanish the adjective comes after the noun, and matches it: ' + aoNounWord(n, pl) + ' is ' + aoGN(n.g, pl) + (a.note ? ' (' + a.note + ')' : '') + '.'
      };
    },
    // a small store → una tienda pequeña
    function phraseIndef() {
      const n = aoPick(AO_NOUN), pl = Math.random() < 0.35, a = aoPick(aoAdjsFor(n));
      const right = a.f[aoIdx(n.g, pl)];
      const art = aoIndef(n.g, pl);
      const otherArt = aoIndef(n.g === 'm' ? 'f' : 'm', pl);
      return {
        en: (pl ? 'some ' : (/^[aeiou]/.test(a.en) ? 'an ' : 'a ')) + a.en + ' ' + n.en[pl ? 1 : 0],
        words: [art, aoNounWord(n, pl), right],
        distractor: otherArt,
        why: aoNounWord(n, pl) + ' is ' + aoGN(n.g, pl) + ', so the article is ' + art + ' and the adjective follows the noun.'
      };
    },
    // the black-haired boy → el chico de pelo negro
    function phraseHair() {
      const n = aoPick(AO_PEOPLE), pl = Math.random() < 0.4, h = aoPick(AO_HAIR);
      return {
        en: 'the ' + h.en + ' ' + n.en[pl ? 1 : 0],
        words: [aoDef(n.g, pl), aoNounWord(n, pl), 'de', 'pelo', h.f.split(' ')[2]],
        why: '"de pelo ' + h.f.split(' ')[2] + '" goes after the noun and never changes — not for gender, not for plural.'
      };
    },
    // The girls are tall and funny. → Las chicas son altas y chistosas.
    function sentenceSer() {
      const n = aoPick(AO_NOUN), pl = Math.random() < 0.5, [a, b] = aoTwoAdjs(n), ind = aoCoin(0.3);
      const i = aoIdx(n.g, pl);
      const art = aoArt(n.g, pl, ind);
      return {
        en: aoCap(aoEnArt(pl, ind, n.en[pl ? 1 : 0])) + ' ' + n.en[pl ? 1 : 0] + ' ' + (pl ? 'are' : 'is') + ' ' + a.en + ' and ' + b.en + '.',
        words: [art, aoNounWord(n, pl), aoSer(pl), a.f[i], 'y', b.f[i]],
        alts: [[art, aoNounWord(n, pl), aoSer(pl), b.f[i], 'y', a.f[i]]],
        why: 'Ser describes what someone or something is like. Both adjectives match ' + aoNounWord(n, pl) + ' (' + aoGN(n.g, pl) + ').'
      };
    },
    // The teacher is in the library. → La profesora está en la biblioteca.
    function sentenceEstar() {
      const n = aoPick(AO_PEOPLE), pl = Math.random() < 0.45, p = aoPick(AO_PLACES);
      const ind = aoCoin(0.3), pind = aoCoin(0.35);
      return {
        en: aoCap(aoEnArt(pl, ind, n.en[pl ? 1 : 0])) + ' ' + n.en[pl ? 1 : 0] + ' ' + (pl ? 'are' : 'is')
          + (/^(clase|oficina)$/.test(p.s) ? ' in ' : ' at ') + aoEnArt(false, pind, p.en[0]) + ' ' + p.en[0] + '.',
        words: [aoArt(n.g, pl, ind), aoNounWord(n, pl), aoEstar(pl), 'en', aoArt(p.g, false, pind), p.s],
        distractor: aoSer(pl),
        why: 'Location uses estar, not ser: ' + aoEstar(pl) + ' en…'
      };
    },
    // The boy is coming from a park. → El chico viene de un parque.
    // No contractions yet: a masculine place always takes "un", never "el".
    function sentenceVenir() {
      const n = aoPick(AO_PEOPLE), pl = Math.random() < 0.4, p = aoPick(AO_PLACES), ind = aoCoin(0.3);
      const verb = pl ? 'vienen' : 'viene';
      const pind = p.g === 'm' ? true : aoCoin(0.4);
      return {
        en: aoCap(aoEnArt(pl, ind, n.en[pl ? 1 : 0])) + ' ' + n.en[pl ? 1 : 0] + ' ' + (pl ? 'are' : 'is') + ' coming from ' + aoEnArt(false, pind, p.en[0]) + ' ' + p.en[0] + '.',
        words: [aoArt(n.g, pl, ind), aoNounWord(n, pl), verb, 'de', aoArt(p.g, false, pind), p.s],
        distractor: aoArt(p.g === 'm' ? 'f' : 'm', false, pind),
        why: 'venir de = to come from. ' + p.s + ' is ' + (p.g === 'f' ? 'feminine' : 'masculine') + ', so it\'s ' + aoArt(p.g, false, pind) + ' ' + p.s + '.'
      };
    },
    // The girl has black hair. → La chica tiene el pelo negro.
    function sentenceTener() {
      const n = aoPick(AO_PEOPLE), pl = Math.random() < 0.35;
      const color = aoPick([['negro', 'black'], ['castaño', 'brown'], ['rubio', 'blond'], ['corto', 'short'], ['largo', 'long']]);
      const verb = pl ? 'tienen' : 'tiene', ind = aoCoin(0.3), art = aoArt(n.g, pl, ind);
      return {
        en: aoCap(aoEnArt(pl, ind, n.en[pl ? 1 : 0])) + ' ' + n.en[pl ? 1 : 0] + ' ' + (pl ? 'have' : 'has') + ' ' + color[1] + ' hair.',
        words: [art, aoNounWord(n, pl), verb, 'el', 'pelo', color[0]],
        alts: [[art, aoNounWord(n, pl), verb, 'pelo', color[0]]],
        why: 'The color describes pelo (masculine singular), so it stays ' + color[0] + ' — even when the person is a girl.'
      };
    }
  ];

  function aoMakeOrderRound() {
    const r = aoPick(AO_BUILDERS)();
    const isSentence = /[.]$/.test(r.en);
    const answer = (isSentence ? aoCap(r.words.join(' ')) + '.' : r.words.join(' '));
    const valid = [r.words].concat(r.alts || []).map(w => w.join(' '));
    const tiles = r.words.slice();
    if (r.distractor && tiles.indexOf(r.distractor) === -1) tiles.push(r.distractor);
    return {
      promptLabel: r.distractor && tiles.length > r.words.length
        ? 'Put it in Spanish order · one tile doesn\'t belong'
        : 'Put it in Spanish order',
      promptDisplay: escapeHtml(r.en),
      promptReview: r.en,
      answer,
      validAnswers: valid,
      tiles: aoShuffle(tiles),
      why: escapeHtml(r.why)
    };
  }

  // ---------------------------------------------------------------------------
  // FIX THE MISTAKE — exactly one error; the bold noun is never the error.
  // ---------------------------------------------------------------------------
  function aoMakeFixRound() {
    const kind = aoPick(['adjG', 'adjG', 'adjN', 'art', 'art', 'serEstar', 'order']);
    const n = kind === 'serEstar' ? aoPick(AO_PEOPLE) : aoPick(AO_NOUN);
    const pl = Math.random() < 0.45;
    const nw = aoNounWord(n, pl);
    const ind = aoCoin(0.35);
    const art = aoArt(n.g, pl, ind);
    let right, wrong, why, label = 'One mistake — type the whole thing fixed';

    if (kind === 'adjG' || kind === 'adjN' || kind === 'order') {
      // Pick an adjective whose wrong form actually looks different.
      const pool = aoAdjsFor(n).filter(a => {
        const i = aoIdx(n.g, pl);
        const j = kind === 'adjN' ? aoIdx(n.g, !pl) : aoIdx(n.g === 'm' ? 'f' : 'm', pl);
        return a.f[i] !== a.f[j];
      });
      const a = aoPick(pool);
      const rf = a.f[aoIdx(n.g, pl)];
      const sentence = Math.random() < 0.5;
      if (kind === 'order') {
        // Only adjectives that can't go before the noun in any register, so
        // the "wrong" order is never secretly fine (la joven profesora is).
        const after = AO_ADJ.filter(x => /^(pelirrojo|rubio|trabajador|perezoso|chistoso|organizado|desorganizado|inteligente)$/.test(x.f[0]));
        const b = aoPick(after), person = aoPick(AO_PEOPLE);
        const nw2 = aoNounWord(person, pl), art2 = aoArt(person.g, pl, ind), bf2 = b.f[aoIdx(person.g, pl)];
        right = art2 + ' ' + nw2 + ' ' + bf2;
        wrong = art2 + ' ' + bf2 + ' <b>' + nw2 + '</b>';
        why = 'The adjective goes after the noun: ' + nw2 + ' ' + bf2 + '.';
        return aoFixReturn(wrong, right, [], why, 'Wrong word order — type it fixed');
      }
      const wf = kind === 'adjN' ? a.f[aoIdx(n.g, !pl)] : a.f[aoIdx(n.g === 'm' ? 'f' : 'm', pl)];
      if (sentence) {
        right = aoCap(art) + ' ' + nw + ' ' + aoSer(pl) + ' ' + rf + '.';
        wrong = aoCap(art) + ' <b>' + nw + '</b> ' + aoSer(pl) + ' ' + wf + '.';
      } else {
        right = art + ' ' + nw + ' ' + rf;
        wrong = art + ' <b>' + nw + '</b> ' + wf;
      }
      why = nw + ' is ' + aoGN(n.g, pl) + ', so the adjective is ' + rf + (a.note ? ' (' + a.note + ')' : '') + '.';
      return aoFixReturn(wrong, right, [rf], why, label);
    }

    if (kind === 'art') {
      const a = aoPick(aoAdjsFor(n));
      const rf = a.f[aoIdx(n.g, pl)];
      // Wrong article: flip gender (keeps number, so only the article is off).
      const wa = aoArt(n.g === 'm' ? 'f' : 'm', pl, ind);
      right = art + ' ' + nw + ' ' + rf;
      wrong = wa + ' <b>' + nw + '</b> ' + rf;
      why = nw + ' is ' + (n.g === 'f' ? 'feminine' : 'masculine') + ', so the article is ' + art + '.';
      return aoFixReturn(wrong, right, [art], why, label);
    }

    if (kind === 'serEstar') {
      const p = aoPick(AO_PLACES), pa = aoArt(p.g, false, aoCoin(0.35));
      right = aoCap(art) + ' ' + nw + ' ' + aoEstar(pl) + ' en ' + pa + ' ' + p.s + '.';
      wrong = aoCap(art) + ' <b>' + nw + '</b> ' + aoSer(pl) + ' en ' + pa + ' ' + p.s + '.';
      why = 'Location uses estar: ' + aoEstar(pl) + ' en…';
      return aoFixReturn(wrong, right, [aoEstar(pl)], why, label);
    }

    return aoFixReturn(wrong, right, [], why, label);
  }
  function aoFixReturn(wrongHtml, right, shortForms, why, label) {
    const plain = wrongHtml.replace(/<\/?b>/g, '');
    return {
      promptLabel: label,
      promptDisplay: '<span>' + wrongHtml + '</span>'
        + '<br><span style="font-size:14px;opacity:0.75;">The <b>bold</b> noun is right — fix what goes with it.</span>',
      promptReview: plain,
      answer: right,
      // The whole phrase fixed, or just the corrected word, both count.
      validAnswers: [right].concat(shortForms),
      hint: 'Type the corrected phrase…',
      why: escapeHtml(why)
    };
  }

  GAMES['adj-order'] = {
    title: 'Word <em>order</em>',
    icon: '🧱',
    maxReward: 35,
    generate: aoMakeOrderRound
  };
  GAMES['adj-fixit'] = {
    title: 'Fix the <em>mistake</em>',
    icon: '🩹',
    maxReward: 35,
    generate: aoMakeFixRound
  };
