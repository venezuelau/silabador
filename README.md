# silabador

[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![tests](https://img.shields.io/badge/tests-18%20passing-brightgreen)](test/run.js)
[![deps](https://img.shields.io/badge/deps-zero-success)](package.json)

> Spanish syllable segmentation. Returns the syllables themselves, not just a count. Follows the standard RAE rules. Zero dependencies.

```js
const { syllabify, syllabifyText } = require('silabador');

syllabify('biblioteca')   // ['bi', 'blio', 'te', 'ca']
syllabify('estudiante')   // ['es', 'tu', 'dian', 'te']
syllabify('día')          // ['dí', 'a']

syllabifyText('Hola mundo, ¿cómo estás?')
// 'Ho-la mun-do, ¿có-mo es-tás?'
```

## CLI

```
$ silabador biblioteca estudiante teléfono
bi-blio-te-ca
es-tu-dian-te
te-lé-fo-no

$ echo "La casa es muy grande" | silabador
La ca-sa es muy gran-de

$ silabador --sep '·' aire poesía
ai·re
po·e·sí·a
```

## Why a separate library

This is the segmenting sibling to [spanish-readability](https://github.com/venezuelau/spanish-readability), which only counts. If you actually need to know **where** the breaks fall (for hyphenation, lyrics, language teaching, accessible-text helpers), you need this.

## Rules

The library follows the RAE syllabification rules:

| Pattern             | Result            | Example       |
|---------------------|-------------------|---------------|
| V-CV                | one consonant goes with next vowel | ca-sa, me-sa |
| VCC-V               | two consonants split | cam-po, ces-ta |
| V-CCV               | inseparable pair: bl, br, cl, cr, dr, fl, fr, gl, gr, kl, kr, pl, pr, **tr** | li-bro, cla-se |
| VCC-CV              | three consonants, default split | ins-cri-bir |
| Diphthong           | weak+strong (or two weaks), one syllable | ai-re, peine, cuo-ta |
| Hiatus by accent    | accented weak vowel splits | dí-a, pa-ís |
| Hiatus strong+strong| splits | ca-os, fe-o |
| Triphthong          | weak-strong-weak, one syllable | buey, miau |
| `ch`, `ll`, `rr`    | digraphs, treated as one consonant | co-che, llu-via, pe-rro |
| Inseparable group exception: `tl` | usually splits | at-le-ta |

## API

| Function                         | Returns |
|----------------------------------|---------|
| `syllabify(word)`                | `string[]` of syllables |
| `syllabifyText(text, sep='-')`   | `string` with hyphenated words and original spacing/punctuation |
| `countSyllables(word)`           | `number` |

## Limitations

- Loanwords with non-Spanish phonotactics (e.g. "Schmidt") are not handled correctly. The segmenter assumes Spanish-native phonotactics.
- Hyphenation breaks for typesetting follow slightly stricter rules (e.g. don't separate prefixes); this library follows phonological syllabification, which is what you want for readability and language work, but may break apart morphemes that a hyphenator would keep together.
- Capital letters preserve their case but the rules are evaluated on the lowercased form.

## Comparison

| Library            | Returns segments | Returns count | Spanish-specific | Zero deps |
|--------------------|------------------|---------------|------------------|-----------|
| `silabador` (this) | yes              | yes           | yes              | yes       |
| spanish-readability| no               | yes           | yes              | yes       |
| `syllabify-spanish`| varies           | varies        | yes              | varies    |
| `hyphen` / TeX patterns | yes (typeset) | yes        | partial          | depends on patterns |

## License

MIT
