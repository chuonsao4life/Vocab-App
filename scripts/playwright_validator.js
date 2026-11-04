const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const GROUND_TRUTH_PATH = path.join(__dirname, '../ground_truth_keys.json');
const CHECKPOINT_PATH = path.join(__dirname, '../checkpoint.json');
const DISCREPANCY_LOG_PATH = path.join(__dirname, '../discrepancy_log.json');
const CURRICULUM_PATH = path.join(__dirname, '../src/data/grammar-curriculum.json');

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';
const CONSECUTIVE_ERROR_THRESHOLD = 5;
const DOM_TIMEOUT_THRESHOLD = 2;

function loadJson(filePath, defaultValue = null) {
  if (fs.existsSync(filePath)) {
    try {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (e) {
      console.error(`Error loading ${filePath}:`, e.message);
    }
  }
  return defaultValue;
}

function saveJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function normalize(str) {
  if (!str) return '';
  return str
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/^['"“‘\s]+|['"”’,.?!:;\s]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanOptionText(text) {
  if (!text) return '';
  return text.trim().replace(/^[A-D]\s*/, '').trim();
}

async function triggerCircuitBreaker(page, browser, checkpointData, reason) {
  console.error(`\n🚨 [CIRCUIT BREAKER TRIGGERED]: ${reason}`);
  try {
    await page.screenshot({ path: path.join(__dirname, '../error_snapshot.png'), fullPage: true });
    console.log('Saved error snapshot: error_snapshot.png');

    const domHtml = await page.evaluate(() => {
      const card = document.querySelector('[data-testid="explanation-box"]') || document.querySelector('.p-6.rounded-3xl') || document.body;
      return card ? card.outerHTML : document.body.innerHTML;
    });
    fs.writeFileSync(path.join(__dirname, '../error_dom.html'), domHtml, 'utf8');
    console.log('Saved DOM dump: error_dom.html');
  } catch (err) {
    console.error('Failed to capture failure artifacts:', err.message);
  }

  saveJson(CHECKPOINT_PATH, {
    ...checkpointData,
    reason,
    timestamp: new Date().toISOString()
  });
  console.log(`Saved checkpoint to ${CHECKPOINT_PATH}`);

  await browser.close();
  process.exit(1);
}

async function run() {
  console.log('====================================================');
  console.log('🚀 Destination B2 Automation Pipeline & Circuit Breaker');
  console.log('====================================================');

  const groundTruth = loadJson(GROUND_TRUTH_PATH);
  if (!groundTruth) {
    console.error('Missing ground_truth_keys.json! Run stage 1 extraction first.');
    process.exit(1);
  }

  const curriculum = loadJson(CURRICULUM_PATH);
  const b2Book = curriculum.books.find(b => b.id === 'destination-b2');

  const checkpoint = loadJson(CHECKPOINT_PATH, {
    last_completed_unit: 0,
    current_unit: 1,
    current_section: 'A',
    stopped_at_question: 0
  });

  console.log(`Resuming from Checkpoint: Unit ${checkpoint.current_unit}, Question index: ${checkpoint.stopped_at_question}`);

  const discrepancies = [];
  let consecutive_errors = 0;
  let consecutive_dom_timeouts = 0;

  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  for (const gtUnit of groundTruth.units) {
    const unitNum = gtUnit.unit;
    if (unitNum < checkpoint.current_unit) {
      console.log(`⏩ Skipping Unit ${unitNum} (already verified in earlier checkpoint)`);
      continue;
    }

    const webUnitId = `des-b2-unit-${unitNum}`;
    const webUnitData = b2Book.units.find(u => u.id === webUnitId);
    if (!webUnitData) {
      console.warn(`⚠️ Web curriculum has no unit with id ${webUnitId}. Skipping.`);
      continue;
    }

    const targetUrl = `${BASE_URL}/grammar?book=destination-b2&unit=${webUnitId}`;
    console.log(`\n📂 Navigating to Unit ${unitNum} (${targetUrl})...`);

    try {
      await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 });
      const practiceTab = page.locator('button:has-text("Luyện tập")');
      if (await practiceTab.count() > 0) {
        await practiceTab.click();
      }
      await page.waitForSelector('[data-testid="option-btn"], [data-testid="fill-input"]', { timeout: 15000 });
      consecutive_dom_timeouts = 0;
    } catch (e) {
      consecutive_dom_timeouts++;
      console.error(`DOM / Timeout loading Unit ${unitNum}: ${e.message}`);
      if (consecutive_dom_timeouts >= DOM_TIMEOUT_THRESHOLD) {
        await triggerCircuitBreaker(page, browser, {
          last_completed_unit: unitNum - 1,
          current_unit: unitNum,
          current_section: 'LOAD_ERROR',
          stopped_at_question: 0
        }, `DOM Timeout loading Unit ${unitNum}`);
      }
      continue;
    }

    const totalQuestions = webUnitData.exercises.length;
    let startQIdx = (unitNum === checkpoint.current_unit) ? checkpoint.stopped_at_question : 0;

    for (let s = 0; s < startQIdx; s++) {
      const nextBtn = page.locator('[data-testid="next-question-btn"]');
      if (await nextBtn.isEnabled()) {
        await nextBtn.click();
        await page.waitForTimeout(50);
      }
    }

    console.log(`▶️ Starting validation from Question index ${startQIdx + 1} / ${totalQuestions}...`);

    for (let qIdx = startQIdx; qIdx < totalQuestions; qIdx++) {
      const exercise = webUnitData.exercises[qIdx];
      const qNum = qIdx + 1;

      console.log(`\n--- [Unit ${unitNum}] Question ${qNum}/${totalQuestions} ---`);
      console.log(`Prompt: ${exercise.prompt.substring(0, 60)}...`);

      let bookExpectedVariants = [];
      for (const sec of gtUnit.sections) {
        for (const q of sec.questions) {
          if (q.valid_answers.some(va => normalize(va) === normalize(exercise.correctAnswer.split('|')[0]))) {
            bookExpectedVariants = q.valid_answers;
            break;
          }
        }
        if (bookExpectedVariants.length > 0) break;
      }

      if (bookExpectedVariants.length === 0) {
        bookExpectedVariants = exercise.correctAnswer.split('|').map(s => s.trim());
      }

      console.log(`Book expected variants:`, JSON.stringify(bookExpectedVariants));

      const optBtns = page.locator('[data-testid="option-btn"]');
      const isMultipleChoice = (await optBtns.count()) >= 2;

      let questionPassed = true;
      const failedVariants = [];
      let webExpectedAnswerOnUI = '';

      if (isMultipleChoice) {
        const count = await optBtns.count();
        const optionTexts = [];
        for (let i = 0; i < count; i++) {
          const t = await optBtns.nth(i).textContent();
          optionTexts.push({ idx: i, raw: t, clean: cleanOptionText(t) });
        }

        let matchedOption = null;
        let matchedVariant = null;

        for (const v of bookExpectedVariants) {
          const found = optionTexts.find(opt => {
            const nOpt = normalize(opt.clean);
            const nV = normalize(v);
            return nOpt === nV || (nV.length === 1 && opt.raw.trim().startsWith(nV));
          });
          if (found) {
            matchedOption = found;
            matchedVariant = v;
            break;
          }
        }

        if (!matchedOption) {
          for (const v of bookExpectedVariants) {
            const found = optionTexts.find(opt => normalize(opt.clean).includes(normalize(v)));
            if (found) {
              matchedOption = found;
              matchedVariant = v;
              break;
            }
          }
        }

        if (matchedOption) {
          console.log(`  Clicking matched option: "${matchedOption.raw.trim()}" for variant: "${matchedVariant}"`);
          await optBtns.nth(matchedOption.idx).click();
          await page.waitForSelector('[data-testid="explanation-box"]', { timeout: 5000 });
          consecutive_dom_timeouts = 0;

          const correctBadge = page.locator('.border-emerald-500, .bg-emerald-100');
          const wrongBadge = page.locator('.border-rose-400, .bg-rose-100');
          const isCorrect = (await correctBadge.count()) > 0 && (await wrongBadge.count()) === 0;

          const expTextEl = page.locator('[data-testid="correct-answer-text"]');
          if (await expTextEl.count() > 0) {
            webExpectedAnswerOnUI = (await expTextEl.textContent()).trim();
          }

          if (isCorrect) {
            console.log(`  ✓ Multiple Choice: PASSED`);
          } else {
            console.log(`  ✗ Multiple Choice: FAILED (Expected on web: "${webExpectedAnswerOnUI}")`);
            questionPassed = false;
            failedVariants.push(matchedVariant);
          }
        } else {
          console.error(`  ✗ Multiple Choice: No option matched any valid book answers! Options:`, optionTexts.map(o => o.clean));
          questionPassed = false;
          failedVariants.push(bookExpectedVariants[0]);
        }
      } else {
        for (let vIdx = 0; vIdx < bookExpectedVariants.length; vIdx++) {
          const variant = bookExpectedVariants[vIdx];
          let variantPassed = false;

          try {
            const input = page.locator('[data-testid="fill-input"]');
            await input.fill(variant);
            const submitBtn = page.locator('[data-testid="submit-btn"]');
            await submitBtn.click();
            await page.waitForSelector('[data-testid="explanation-box"]', { timeout: 5000 });
            consecutive_dom_timeouts = 0;

            const correctBadge = page.locator('.border-emerald-500, .bg-emerald-100');
            const wrongBadge = page.locator('.border-rose-400, .bg-rose-100');
            const isCorrect = (await correctBadge.count()) > 0 && (await wrongBadge.count()) === 0;

            const expTextEl = page.locator('[data-testid="correct-answer-text"]');
            if (await expTextEl.count() > 0) {
              webExpectedAnswerOnUI = (await expTextEl.textContent()).trim();
            }

            if (isCorrect) {
              variantPassed = true;
              console.log(`  ✓ Variant "${variant}": PASSED`);
            } else {
              console.log(`  ✗ Variant "${variant}": FAILED (UI expected: "${webExpectedAnswerOnUI}")`);
              failedVariants.push(variant);
            }

            const retryBtn = page.locator('[data-testid="retry-question-btn"]');
            if (await retryBtn.count() > 0) {
              await retryBtn.click();
              await page.waitForTimeout(50);
            }
          } catch (domErr) {
            consecutive_dom_timeouts++;
            console.error(`  ⚠️ DOM / Interaction Error on variant "${variant}": ${domErr.message}`);
            failedVariants.push(variant);
            if (consecutive_dom_timeouts >= DOM_TIMEOUT_THRESHOLD) {
              await triggerCircuitBreaker(page, browser, {
                last_completed_unit: unitNum - 1,
                current_unit: unitNum,
                current_section: 'DOM_ERROR',
                stopped_at_question: qIdx
              }, `DOM Timeout on Q${qNum}`);
            }
          }

          if (!variantPassed) {
            questionPassed = false;
          }
        }
      }

      if (questionPassed) {
        console.log(`🎉 Question ${qNum} 100% PASSED!`);
        consecutive_errors = 0;
      } else {
        consecutive_errors++;
        console.error(`❌ Question ${qNum} FAILED! Consecutive errors: ${consecutive_errors}/${CONSECUTIVE_ERROR_THRESHOLD}`);

        let category = 'WRONG_KEY_IN_WEB';
        if (failedVariants.length < bookExpectedVariants.length) {
          category = 'MISSING_VARIANT';
        } else if (normalize(failedVariants[0]) === normalize(webExpectedAnswerOnUI)) {
          category = 'TYPO_OR_CASE_SENSITIVE';
        }

        discrepancies.push({
          unit: unitNum,
          section: exercise.section || 'A',
          question_id: exercise.id,
          question_index: qIdx,
          question_text_on_web: exercise.prompt,
          book_valid_answers: bookExpectedVariants,
          failed_variants: failedVariants,
          web_expected_answer: webExpectedAnswerOnUI || exercise.correctAnswer,
          error_category: category,
          timestamp: new Date().toISOString()
        });

        saveJson(DISCREPANCY_LOG_PATH, discrepancies);

        if (consecutive_errors >= CONSECUTIVE_ERROR_THRESHOLD) {
          await triggerCircuitBreaker(page, browser, {
            last_completed_unit: unitNum - 1,
            current_unit: unitNum,
            current_section: exercise.section || 'A',
            stopped_at_question: qIdx
          }, `Exceeded threshold of ${CONSECUTIVE_ERROR_THRESHOLD} consecutive failed questions`);
        }
      }

      const nextBtn = page.locator('[data-testid="next-question-btn"]');
      if (await nextBtn.isEnabled()) {
        await nextBtn.click();
        await page.waitForTimeout(50);
      }
    }

    console.log(`\n✅ Unit ${unitNum} validation complete!`);
    checkpoint.last_completed_unit = unitNum;
    checkpoint.current_unit = unitNum + 1;
    checkpoint.stopped_at_question = 0;
    saveJson(CHECKPOINT_PATH, checkpoint);
  }

  await browser.close();
  console.log('\n====================================================');
  console.log(`🏁 Validation finished. Total discrepancies logged: ${discrepancies.length}`);
  console.log('====================================================');

  saveJson(DISCREPANCY_LOG_PATH, discrepancies);
  if (discrepancies.length === 0) {
    console.log('🏆 100% PASS RATE ACHIEVED! discrepancy_log.json is completely empty.');
  }
}

run().catch((err) => {
  console.error('Fatal runner error:', err);
  process.exit(1);
});
