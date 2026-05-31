'use strict';

const STRONG = new Set(['a', 'e', 'o', 'á', 'é', 'í', 'ó', 'ú']);
const WEAK = new Set(['i', 'u', 'ü']);
const ACCENTED_WEAK = new Set(['í', 'ú']);
const VOWELS = new Set([...STRONG, ...WEAK, 'í', 'ú']);

const INSEPARABLE_FIRST = new Set(['b', 'c', 'd', 'f', 'g', 'k', 'p', 't']);
const INSEPARABLE_SECOND = new Set(['l', 'r']);

function isVowel(c) {
  return VOWELS.has(c.toLowerCase());
}

function isStrong(c) {
  return STRONG.has(c.toLowerCase());
}

function isAccentedWeak(c) {
  return ACCENTED_WEAK.has(c.toLowerCase());
}

function readVowelGroup(chars, i) {
  if (i >= chars.length || !isVowel(chars[i])) return { start: i, end: i };
  const start = i;
  let end = i + 1;
  while (end < chars.length && isVowel(chars[end])) {
    const a = chars[end - 1].toLowerCase();
    const b = chars[end].toLowerCase();
    const isHiatus =
      (isStrong(a) && isStrong(b)) ||
      isAccentedWeak(a) || isAccentedWeak(b);
    if (isHiatus) break;
    end++;
  }
  return { start, end };
}

function readConsonantCluster(chars, i) {
  const start = i;
  while (i < chars.length && !isVowel(chars[i])) i++;
  return { start, end: i, length: i - start };
}

function syllabify(word) {
  if (!word) return [];
  const chars = [...word];

  const result = [];
  let i = 0;

  while (i < chars.length && !isVowel(chars[i])) i++;
  let onsetStart = 0;
  let syllStart = 0;

  while (i < chars.length) {
    const vg = readVowelGroup(chars, i);
    if (vg.end === vg.start) {
      i++;
      continue;
    }
    const cc = readConsonantCluster(chars, vg.end);
    const consonants = chars.slice(cc.start, cc.end).join('').toLowerCase();
    const nextVowelStart = cc.end;

    if (nextVowelStart >= chars.length) {
      result.push(chars.slice(syllStart).join(''));
      syllStart = chars.length;
      break;
    }

    let cutAt;
    if (cc.length === 0) {
      cutAt = vg.end;
    } else if (cc.length === 1) {
      cutAt = cc.start;
    } else if (cc.length === 2) {
      if (isInseparablePair(consonants[0], consonants[1])) {
        cutAt = cc.start;
      } else if (consonants === 'ch' || consonants === 'll' || consonants === 'rr') {
        cutAt = cc.start;
      } else {
        cutAt = cc.start + 1;
      }
    } else if (cc.length === 3) {
      if (isInseparablePair(consonants[1], consonants[2])) {
        cutAt = cc.start + 1;
      } else {
        cutAt = cc.start + 2;
      }
    } else {
      cutAt = cc.start + cc.length - 2;
      if (cc.length >= 2 && isInseparablePair(consonants[cc.length - 2], consonants[cc.length - 1])) {
        cutAt = cc.start + cc.length - 2;
      }
    }

    result.push(chars.slice(syllStart, cutAt).join(''));
    syllStart = cutAt;
    i = nextVowelStart;
  }

  if (syllStart < chars.length) {
    result.push(chars.slice(syllStart).join(''));
  }

  return result.filter(s => s.length > 0);
}

function isInseparablePair(a, b) {
  if (!INSEPARABLE_SECOND.has(b)) return false;
  if (!INSEPARABLE_FIRST.has(a)) return false;
  if (a === 't' && b === 'l') return false;
  return true;
}

function syllabifyText(text, separator = '-') {
  return text.replace(/[A-Za-záéíóúüñÁÉÍÓÚÜÑ]+/g, m => syllabify(m).join(separator));
}

function countSyllables(word) {
  return syllabify(word).length;
}

module.exports = {
  syllabify,
  syllabifyText,
  countSyllables
};
