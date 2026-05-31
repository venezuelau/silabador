'use strict';

const assert = require('assert');
const { syllabify, syllabifyText, countSyllables } = require('../src/index.js');

let pass = 0, fail = 0;
function t(n, fn) { try { fn(); console.log('ok   ' + n); pass++; } catch (e) { console.log('FAIL ' + n); console.log('     ' + (e.stack || e.message)); fail++; } }

t('VCV: V-CV (one consonant goes with next vowel)', () => {
  assert.deepStrictEqual(syllabify('casa'), ['ca', 'sa']);
  assert.deepStrictEqual(syllabify('mesa'), ['me', 'sa']);
});

t('VCCV split where consonants are separable', () => {
  assert.deepStrictEqual(syllabify('cesta'), ['ces', 'ta']);
  assert.deepStrictEqual(syllabify('campo'), ['cam', 'po']);
});

t('VCCV stays together with inseparable pair (br, cl, etc.)', () => {
  assert.deepStrictEqual(syllabify('libro'), ['li', 'bro']);
  assert.deepStrictEqual(syllabify('clase'), ['cla', 'se']);
  assert.deepStrictEqual(syllabify('padre'), ['pa', 'dre']);
});

t('VCCV with t+l splits (atletismo)', () => {
  assert.deepStrictEqual(syllabify('atleta'), ['at', 'le', 'ta']);
});

t('digraphs ch, ll, rr stay together', () => {
  assert.deepStrictEqual(syllabify('chico'), ['chi', 'co']);
  assert.deepStrictEqual(syllabify('lluvia'), ['llu', 'via']);
  assert.deepStrictEqual(syllabify('perro'), ['pe', 'rro']);
  assert.deepStrictEqual(syllabify('coche'), ['co', 'che']);
});

t('diphthongs stay in one syllable', () => {
  assert.deepStrictEqual(syllabify('aire'), ['ai', 're']);
  assert.deepStrictEqual(syllabify('peine'), ['pei', 'ne']);
  assert.deepStrictEqual(syllabify('cuota'), ['cuo', 'ta']);
});

t('hiatus by accent splits', () => {
  assert.deepStrictEqual(syllabify('día'), ['dí', 'a']);
  assert.deepStrictEqual(syllabify('país'), ['pa', 'ís']);
});

t('hiatus strong+strong splits', () => {
  assert.deepStrictEqual(syllabify('caos'), ['ca', 'os']);
  assert.deepStrictEqual(syllabify('feo'), ['fe', 'o']);
});

t('triphthong stays together', () => {
  assert.deepStrictEqual(syllabify('buey'), ['buey']);
  assert.deepStrictEqual(syllabify('miau'), ['miau']);
});

t('three-consonant cluster: VCC-CV unless last two inseparable', () => {
  assert.deepStrictEqual(syllabify('inscribir'), ['ins', 'cri', 'bir']);
  assert.deepStrictEqual(syllabify('explicar'), ['ex', 'pli', 'car']);
});

t('longer real words', () => {
  assert.deepStrictEqual(syllabify('biblioteca'), ['bi', 'blio', 'te', 'ca']);
  assert.deepStrictEqual(syllabify('estudiante'), ['es', 'tu', 'dian', 'te']);
  assert.deepStrictEqual(syllabify('teléfono'), ['te', 'lé', 'fo', 'no']);
});

t('word starting with vowel + consonants', () => {
  assert.deepStrictEqual(syllabify('agua'), ['a', 'gua']);
  assert.deepStrictEqual(syllabify('avión'), ['a', 'vión']);
});

t('countSyllables matches length', () => {
  assert.strictEqual(countSyllables('casa'), 2);
  assert.strictEqual(countSyllables('biblioteca'), 4);
});

t('syllabifyText preserves spacing and punctuation', () => {
  const out = syllabifyText('Hola mundo, ¿cómo estás?');
  assert.strictEqual(out, 'Ho-la mun-do, ¿có-mo es-tás?');
});

t('syllabifyText with custom separator', () => {
  assert.strictEqual(syllabifyText('biblioteca', '·'), 'bi·blio·te·ca');
});

t('handles uppercase', () => {
  const out = syllabify('CASA');
  assert.strictEqual(out.length, 2);
  assert(out[0].toLowerCase() === 'ca');
  assert(out[1].toLowerCase() === 'sa');
});

t('handles ñ', () => {
  assert.deepStrictEqual(syllabify('niño'), ['ni', 'ño']);
  assert.deepStrictEqual(syllabify('mañana'), ['ma', 'ña', 'na']);
});

t('empty -> []', () => {
  assert.deepStrictEqual(syllabify(''), []);
});

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
