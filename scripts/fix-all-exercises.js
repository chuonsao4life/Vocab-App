const fs = require('fs');
const { parseQuestionPrompt, generateRealisticOptions, isAnswerCorrect } = require('../src/lib/grammar-utils');

const data = JSON.parse(fs.readFileSync('src/data/grammar-curriculum.json', 'utf8'));

let fixedShortCount = 0;
let fixedSentenceCount = 0;
let alreadyGoodCount = 0;
let fixedMismatchCount = 0;

for (const b of data.books) {
  for (const u of b.units) {
    const siblingAnswers = (u.exercises || []).map(e => e.correctAnswer);

    for (const ex of (u.exercises || [])) {
      const parsed = parseQuestionPrompt(ex.prompt);
      const cleanAns = (ex.correctAnswer || '').split('|')[0].trim();
      const wordCount = cleanAns.split(/\s+/).length;

      const opts = ex.options || [];
      const isLetterOpts = opts.length === 4 && opts[0] === 'A' && opts[1] === 'B' && opts[2] === 'C' && opts[3] === 'D';
      const isEmptyOpts = opts.length === 0 || opts.every(o => !o || o.trim() === '');
      const hasAns = opts.some(o => isAnswerCorrect(o, ex.correctAnswer));

      const isBad = isLetterOpts || isEmptyOpts || !hasAns;

      if (isBad) {
        if (wordCount <= 4) {
          // Generate 4 realistic options
          ex.options = generateRealisticOptions(ex.correctAnswer, parsed.hintWord, siblingAnswers);
          ex.type = 'multiple_choice';
          fixedShortCount++;
        } else {
          // Full sentence rewrite / unscramble
          ex.options = [];
          ex.type = 'fill_in_the_blank';
          fixedSentenceCount++;
        }
      } else {
        alreadyGoodCount++;
      }

      // Also ensure prompt formatting: If prompt has embedded or trailing instructions that were stripped,
      // we make sure parsed fields can be used cleanly
    }
  }
}

console.log('Results:');
console.log({ fixedShortCount, fixedSentenceCount, alreadyGoodCount });

// Save updated data
fs.writeFileSync('src/data/grammar-curriculum.json', JSON.stringify(data, null, 2), 'utf8');
console.log('Saved src/data/grammar-curriculum.json');

// Also update index file: does index have exercises? Let's check index file
const indexData = JSON.parse(fs.readFileSync('src/data/grammar-curriculum-index.json', 'utf8'));
// In indexData, check if exercises are included
let indexHasExercises = false;
for (const b of indexData.books) {
  for (const u of b.units) {
    if (u.exercises && u.exercises.length > 0) {
      indexHasExercises = true;
      break;
    }
  }
}
console.log('Index file has exercises:', indexHasExercises);
if (indexHasExercises) {
  // Update index file similarly if it had exercises
  for (const b of indexData.books) {
    for (const u of b.units) {
      const fullUnit = data.books.find(bk => bk.id === b.id)?.units.find(un => un.id === u.id);
      if (fullUnit && u.exercises) {
        u.exercises = fullUnit.exercises;
      }
    }
  }
  fs.writeFileSync('src/data/grammar-curriculum-index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Saved src/data/grammar-curriculum-index.json');
}
