#!/usr/bin/env node
'use strict';

const fs = require('fs');
const { syllabify, syllabifyText, countSyllables } = require('./index.js');

function usage() {
  console.log(`silabador - Spanish syllable segmentation

Usage:
  silabador <word>...
  silabador -f <file> [-s SEP]
  echo "..." | silabador

Options:
  -f, --file FILE    Read text from file (segments preserving punctuation)
  -s, --sep CHAR     Separator (default: -)
  -c, --count        Print only the syllable count for each word
  -h, --help
`);
}

const args = process.argv.slice(2);
if (args.length === 0 && process.stdin.isTTY) { usage(); process.exit(0); }
if (args.includes('-h') || args.includes('--help')) { usage(); process.exit(0); }

let file = null, sep = '-', countOnly = false;
const words = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '-f' || a === '--file') file = args[++i];
  else if (a === '-s' || a === '--sep') sep = args[++i];
  else if (a === '-c' || a === '--count') countOnly = true;
  else words.push(a);
}

if (file) {
  const text = fs.readFileSync(file, 'utf8');
  process.stdout.write(syllabifyText(text, sep) + '\n');
  process.exit(0);
}

if (words.length === 0 && !process.stdin.isTTY) {
  const text = fs.readFileSync(0, 'utf8');
  process.stdout.write(syllabifyText(text, sep) + '\n');
  process.exit(0);
}

for (const w of words) {
  if (countOnly) {
    console.log(countSyllables(w));
  } else {
    console.log(syllabify(w).join(sep));
  }
}
