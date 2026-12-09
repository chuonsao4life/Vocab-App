const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const GROUND_TRUTH_PATH = path.join(__dirname, '../ground_truth_keys.json');
const CHECKPOINT_PATH = path.join(__dirname, '../checkpoint.json');
const DISCREPANCY_LOG_PATH = path.join(__dirname, '../discrepancy_log.json');
const MISSING_CONTENT_LOG_PATH = path.join(__dirname, '../missing_content_log.json');
const STRUCTURAL_REPORT_PATH = path.join(__dirname, '../structural_audit_report.json');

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
  return text.trim().replace(/^[A-D][\.\:\)\-]\s+/i, '').trim();
}

async function triggerCircuitBreaker(page, browser, checkpointData, reason) {
  console.error(`\n🚨 [CIRCUIT BREAKER TRIGGERED]: ${reason}`);
  try {
    const screenshotPath = path.join(__dirname, '../error_snapshot.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`Saved error snapshot: ${screenshotPath}`);

    const domHtml = await page.evaluate(() => {
      const el = document.querySelector('[data-testid="section-block"]') || document.body;
      return el ? el.outerHTML : document.body.innerHTML;
    });
    const domPath = path.join(__dirname, '../error_dom.html');
    fs.writeFileSync(domPath, domHtml, 'utf8');
    console.log(`Saved DOM dump: ${domPath}`);
  } catch (err) {
    console.error('Failed to capture failure artifacts:', err.message);
  }

  saveJson(CHECKPOINT_PATH, {
    ...checkpointData,
    reason,
    timestamp: new Date().toISOString()
  });
  console.log(`Saved checkpoint to ${CHECKPOINT_PATH}`);

  if (browser) await browser.close();
  process.exit(1);
}

async function run() {
  console.log('================================================================');
  console.log('📖 BOOK-FIRST COMPLETENESS AUDIT & VALIDATION PIPELINE');
  console.log('   Destination B2 (Book-First Absolute Ground Truth)');
  console.log('================================================================');

  const groundTruth = loadJson(GROUND_TRUTH_PATH);
  if (!groundTruth || !groundTruth.units) {
    console.error('Missing or invalid ground_truth_keys.json!');
    process.exit(1);
  }

  const isReset = process.argv.includes('--reset');
  let checkpoint = loadJson(CHECKPOINT_PATH, {
    last_completed_unit: 0,
    current_unit: 1,
    current_section: 'A',
    stopped_at_question: 1
  });

  if (isReset) {
    checkpoint = {
      last_completed_unit: 0,
      current_unit: 1,
      current_section: 'A',
      stopped_at_question: 1
    };
    console.log('🔄 Đã kích hoạt cờ --reset: Bắt đầu kiểm thử lại từ Unit 1');
  } else {
    console.log(`Resuming from Checkpoint: Unit ${checkpoint.current_unit}, Section ${checkpoint.current_section}`);
  }

  const missingLog = {
    total_missing_sections: 0,
    total_missing_questions: 0,
    details: []
  };

  const structuralReport = {
    test_suite: "Destination B2 Book-First Structural & Key Verification",
    timestamp: new Date().toISOString(),
    overall: {
      structure_match: true,
      total_units_audited: 0,
      total_sections_expected: 0,
      total_sections_rendered: 0,
      total_questions_expected: 0,
      total_questions_passed: 0,
      pass_rate: "100%"
    },
    units: []
  };

  const discrepancies = [];
  let consecutive_errors = 0;
  let consecutive_dom_timeouts = 0;

  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  const targetUnitArg = process.env.TARGET_UNIT ? parseInt(process.env.TARGET_UNIT, 10) : null;

  for (const gtUnit of groundTruth.units) {
    const unitNum = gtUnit.unit;
    if (targetUnitArg && unitNum !== targetUnitArg) {
      continue;
    }
    if (unitNum < checkpoint.current_unit) {
      console.log(`⏩ Skipping Unit ${unitNum} (already verified in earlier checkpoint)`);
      continue;
    }

    const webUnitId = `des-b2-unit-${unitNum}`;
    const targetUrl = `${BASE_URL}/grammar?book=destination-b2&unit=${webUnitId}`;
    console.log(`\n================================================================`);
    console.log(`📂 Auditing Unit ${unitNum}: ${gtUnit.title}`);
    console.log(`   Target URL: ${targetUrl}`);
    console.log(`================================================================`);

    try {
      await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 });
      const practiceTab = page.locator('button:has-text("Bài tập thực hành")');
      if (await practiceTab.count() > 0) {
        await practiceTab.click();
      }
      await page.waitForSelector('[data-testid="section-block"], [data-testid="question-item"]', { timeout: 15000 });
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

    // 1. Gather all sections and questions rendered on Web DOM
    const webSectionData = await page.evaluate(() => {
      const sectionBlocks = Array.from(document.querySelectorAll('[data-testid="section-block"]'));
      const result = {};
      sectionBlocks.forEach(sb => {
        const secLetter = sb.getAttribute('data-section') || '';
        const qItems = Array.from(sb.querySelectorAll('[data-testid="question-item"]'));
        const qNums = qItems.map(qi => parseInt(qi.getAttribute('data-question-number') || qi.getAttribute('data-question') || '0', 10)).filter(n => n > 0);
        result[secLetter] = {
          qNums,
          count: qItems.length
        };
      });
      return result;
    });

    console.log(`Rendered Web Sections on DOM:`, Object.keys(webSectionData));

    const unitSummary = {
      unit: unitNum,
      title: gtUnit.title,
      structure_match: true,
      expected_sections_count: gtUnit.sections.length,
      rendered_sections_count: Object.keys(webSectionData).length,
      total_questions: 0,
      passed_questions: 0,
      pass_rate: "0%",
      sections: []
    };

    // 2. Cross-check Book Sections -> Web DOM (Book-First Completeness Check)
    for (const bookSec of gtUnit.sections) {
      const secLetter = bookSec.section;
      const bookQuestions = bookSec.questions;
      const bookTotalQs = bookQuestions.length;
      const bookQNums = bookQuestions.map(q => q.question_number);

      console.log(`\n🔍 Checking Section ${secLetter} (Book has ${bookTotalQs} questions: [${bookQNums.join(', ')}])`);

      let secPassed = 0;
      let secFailed = 0;

      if (!webSectionData[secLetter]) {
        console.error(`❌ [MISSING_ENTIRE_SECTION]: Section ${secLetter} is completely MISSING from web DOM!`);
        missingLog.total_missing_sections++;
        missingLog.details.push({
          unit: unitNum,
          section: secLetter,
          issue_type: "MISSING_ENTIRE_SECTION",
          missing_question_numbers: bookQNums,
          book_total_questions: bookTotalQs,
          web_rendered_questions: 0,
          expected_answers_of_missing: Object.fromEntries(
            bookQuestions.map(q => [String(q.question_number), q.valid_answers])
          ),
          root_cause_analysis: `Section ${secLetter} hoàn toàn không có container [data-section="${secLetter}"] trên DOM giao diện.`
        });

        unitSummary.structure_match = false;
        unitSummary.total_questions += bookTotalQs;
        unitSummary.sections.push({
          section: secLetter,
          expected_questions: bookTotalQs,
          rendered_questions: 0,
          structure_match: false,
          passed_questions: 0,
          failed_questions: bookTotalQs,
          pass_rate: "0%"
        });

        consecutive_errors++;
        if (consecutive_errors >= CONSECUTIVE_ERROR_THRESHOLD) {
          await triggerCircuitBreaker(page, browser, {
            last_completed_unit: unitNum - 1,
            current_unit: unitNum,
            current_section: secLetter,
            stopped_at_question: 1
          }, `Threshold reached: ${consecutive_errors} consecutive failures`);
        }
        continue;
      }

      // Check for individual missing questions in section
      const webSec = webSectionData[secLetter];
      const missingQNums = bookQNums.filter(n => !webSec.qNums.includes(n));

      if (missingQNums.length > 0) {
        console.error(`❌ [MISSING_QUESTION_ON_WEB]: Section ${secLetter} is missing questions: ${missingQNums.join(', ')}`);
        missingLog.total_missing_questions += missingQNums.length;
        missingLog.details.push({
          unit: unitNum,
          section: secLetter,
          issue_type: "MISSING_QUESTION_ON_WEB",
          missing_question_numbers: missingQNums,
          book_total_questions: bookTotalQs,
          web_rendered_questions: webSec.count,
          expected_answers_of_missing: Object.fromEntries(
            bookQuestions.filter(q => missingQNums.includes(q.question_number)).map(q => [String(q.question_number), q.valid_answers])
          ),
          root_cause_analysis: `Các câu ${missingQNums.join(', ')} của Section ${secLetter} không được render trên DOM giao diện.`
        });
        unitSummary.structure_match = false;
      }

      // 3. Reverse Check: Extra questions on web not in book
      const extraQNums = webSec.qNums.filter(n => !bookQNums.includes(n));
      if (extraQNums.length > 0) {
        console.warn(`⚠️ [MISSING_KEY_IN_JSON]: Web renders extra questions not in book ground truth: ${extraQNums.join(', ')}`);
        missingLog.details.push({
          unit: unitNum,
          section: secLetter,
          issue_type: "MISSING_KEY_IN_JSON",
          missing_question_numbers: extraQNums,
          book_total_questions: bookTotalQs,
          web_rendered_questions: webSec.count,
          expected_answers_of_missing: {},
          root_cause_analysis: `Web có thêm các câu ${extraQNums.join(', ')} mà ground_truth_keys.json không có đáp án.`
        });
        unitSummary.structure_match = false;
      }

      // 4. Anti-Shift Question Verification & Exhaustive Variant Testing
      for (const q of bookQuestions) {
        const qNum = q.question_number;
        const bookExpectedVariants = q.valid_answers;

        if (missingQNums.includes(qNum)) {
          consecutive_errors++;
          secFailed++;
          if (consecutive_errors >= CONSECUTIVE_ERROR_THRESHOLD) {
            await triggerCircuitBreaker(page, browser, {
              last_completed_unit: unitNum - 1,
              current_unit: unitNum,
              current_section: secLetter,
              stopped_at_question: qNum
            }, `Threshold reached: ${consecutive_errors} consecutive failures`);
          }
          continue;
        }

        // Target EXACT DOM locator using Anti-Shift attributes
        const qItem = page.locator(`[data-testid="question-item"][data-section="${secLetter}"][data-question-number="${qNum}"]`);
        if ((await qItem.count()) === 0) {
          console.error(`  ✗ Anti-Shift Locator failed to find Section ${secLetter} Question ${qNum}`);
          consecutive_errors++;
          secFailed++;
          continue;
        }

        await qItem.scrollIntoViewIfNeeded();

        const optBtns = qItem.locator('[data-testid="option-btn"]');
        const isMultipleChoice = (await optBtns.count()) >= 2;

        let questionPassed = true;
        const failedVariants = [];
        let webExpectedAnswerOnUI = '';
        let questionPromptText = '';

        try {
          const promptEl = qItem.locator('.font-body-md');
          if (await promptEl.count() > 0) {
            questionPromptText = (await promptEl.textContent()).trim();
          }
        } catch (e) {}

        if (isMultipleChoice) {
          const count = await optBtns.count();
          const optionTexts = [];
          for (let i = 0; i < count; i++) {
            const raw = await optBtns.nth(i).textContent();
            optionTexts.push({ idx: i, raw: raw.trim(), clean: cleanOptionText(raw) });
          }

          let matchedOption = null;
          let matchedVariant = null;

          // Strategy 1: Exact clean match against any variant
          for (const v of bookExpectedVariants) {
            const nV = normalize(v);
            const found = optionTexts.find(opt => normalize(opt.clean) === nV || normalize(opt.raw) === nV);
            if (found) {
              matchedOption = found;
              matchedVariant = v;
              break;
            }
          }

          // Strategy 2: If variant is a letter (A, B, C, D)
          if (!matchedOption) {
            for (const v of bookExpectedVariants) {
              const upperV = v.trim().toUpperCase();
              if (['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].includes(upperV)) {
                const prefixFound = optionTexts.find(opt => opt.raw.toUpperCase().startsWith(`${upperV}.`) || opt.raw.toUpperCase().startsWith(`${upperV})`));
                if (prefixFound) {
                  matchedOption = prefixFound;
                  matchedVariant = v;
                  break;
                }
                const letterIdx = upperV.charCodeAt(0) - 65;
                if (letterIdx >= 0 && letterIdx < count) {
                  matchedOption = optionTexts[letterIdx];
                  matchedVariant = v;
                  break;
                }
              }
            }
          }

          // Strategy 3: Substring match for longer variants (e.g. matching sentences)
          if (!matchedOption) {
            for (const v of bookExpectedVariants) {
              const nV = normalize(v);
              if (nV.length >= 4) {
                const found = optionTexts.find(opt => {
                  const nClean = normalize(opt.clean);
                  return nClean.includes(nV) || nV.includes(nClean);
                });
                if (found) {
                  matchedOption = found;
                  matchedVariant = v;
                  break;
                }
              }
            }
          }

          if (matchedOption) {
            await optBtns.nth(matchedOption.idx).click();
            const submitBtn = qItem.locator('[data-testid="submit-btn"]');
            if (await submitBtn.count() > 0 && await submitBtn.isEnabled()) {
              await submitBtn.click();
            }

            await page.waitForTimeout(80);

            const isCorrect = (await qItem.locator('.material-symbols-outlined:has-text("check_circle")').count()) > 0;

            const expTextEl = qItem.locator('[data-testid="correct-answer-text"]');
            if (await expTextEl.count() > 0) {
              webExpectedAnswerOnUI = (await expTextEl.textContent()).trim();
            }

            if (isCorrect) {
              console.log(`  ✓ Section ${secLetter} Q${qNum} (MC): PASSED for variant "${matchedVariant}"`);
            } else {
              console.log(`  ✗ Section ${secLetter} Q${qNum} (MC): FAILED ("${webExpectedAnswerOnUI}")`);
              questionPassed = false;
              failedVariants.push(matchedVariant);
            }
          } else {
            console.error(`  ✗ Section ${secLetter} Q${qNum} (MC): No option matched book variants! Options:`, optionTexts.map(o => o.clean));
            questionPassed = false;
            failedVariants.push(bookExpectedVariants[0]);
          }
        } else {
          // Fill-in-the-blank / Rewrite / Key Word Transformation
          const inputEl = qItem.locator('[data-testid="fill-input"]');
          const submitBtn = qItem.locator('[data-testid="submit-btn"]');
          const retryBtn = qItem.locator('[data-testid="retry-question-btn"]');

          for (let vIdx = 0; vIdx < bookExpectedVariants.length; vIdx++) {
            const variant = bookExpectedVariants[vIdx];

            await inputEl.fill('');
            await inputEl.fill(variant);
            await submitBtn.click();
            await page.waitForTimeout(80);

            const isCorrect = (await qItem.locator('.material-symbols-outlined:has-text("check_circle")').count()) > 0;

            const expTextEl = qItem.locator('[data-testid="correct-answer-text"]');
            if (await expTextEl.count() > 0) {
              webExpectedAnswerOnUI = (await expTextEl.textContent()).trim();
            }

            if (isCorrect) {
              console.log(`  ✓ Section ${secLetter} Q${qNum} (Fill) [${vIdx + 1}/${bookExpectedVariants.length}]: PASSED ("${variant}")`);
            } else {
              console.log(`  ✗ Section ${secLetter} Q${qNum} (Fill) [${vIdx + 1}/${bookExpectedVariants.length}]: FAILED ("${variant}")`);
              questionPassed = false;
              failedVariants.push(variant);
            }

            if (vIdx < bookExpectedVariants.length - 1 && (await retryBtn.count()) > 0) {
              await retryBtn.click();
              await page.waitForTimeout(50);
            }
          }
        }

        if (questionPassed) {
          consecutive_errors = 0;
          secPassed++;
          unitSummary.passed_questions++;
        } else {
          consecutive_errors++;
          secFailed++;

          let error_category = 'WRONG_KEY_IN_WEB';
          if (failedVariants.length > 0 && failedVariants.length < bookExpectedVariants.length) {
            error_category = 'MISSING_VARIANT';
          }

          discrepancies.push({
            unit: unitNum,
            section: secLetter,
            question_id: `unit_${unitNum}_sec_${secLetter}_q_${qNum}`,
            question_text_on_web: questionPromptText,
            book_valid_answers: bookExpectedVariants,
            failed_variants: failedVariants,
            web_expected_answer: webExpectedAnswerOnUI,
            error_category
          });

          if (consecutive_errors >= CONSECUTIVE_ERROR_THRESHOLD) {
            saveJson(MISSING_CONTENT_LOG_PATH, missingLog);
            saveJson(DISCREPANCY_LOG_PATH, discrepancies);
            await triggerCircuitBreaker(page, browser, {
              last_completed_unit: unitNum - 1,
              current_unit: unitNum,
              current_section: secLetter,
              stopped_at_question: qNum
            }, `Threshold reached: ${consecutive_errors} consecutive failures`);
          }
        }
      }

      unitSummary.total_questions += bookTotalQs;
      const secMatch = Boolean(webSec && webSec.count === bookTotalQs && missingQNums.length === 0);
      if (!secMatch) unitSummary.structure_match = false;
      unitSummary.sections.push({
        section: secLetter,
        expected_questions: bookTotalQs,
        rendered_questions: webSec ? webSec.count : 0,
        structure_match: secMatch,
        passed_questions: secPassed,
        failed_questions: secFailed,
        section_pass_rate: `${Math.round((secPassed / bookTotalQs) * 100)}%`
      });
    }

    unitSummary.pass_rate = `${Math.round((unitSummary.passed_questions / unitSummary.total_questions) * 100)}%`;
    structuralReport.units.push(unitSummary);

    saveJson(CHECKPOINT_PATH, {
      last_completed_unit: unitNum,
      current_unit: unitNum + 1,
      current_section: 'A',
      stopped_at_question: 1,
      timestamp: new Date().toISOString()
    });
  }

  structuralReport.overall.total_units_audited = structuralReport.units.length;
  structuralReport.overall.total_sections_expected = structuralReport.units.reduce((s, u) => s + u.expected_sections_count, 0);
  structuralReport.overall.total_sections_rendered = structuralReport.units.reduce((s, u) => s + u.rendered_sections_count, 0);
  structuralReport.overall.total_questions_expected = structuralReport.units.reduce((s, u) => s + u.total_questions, 0);
  structuralReport.overall.total_questions_passed = structuralReport.units.reduce((s, u) => s + u.passed_questions, 0);
  structuralReport.overall.structure_match = structuralReport.units.every(u => u.structure_match);
  structuralReport.overall.pass_rate = `${Math.round((structuralReport.overall.total_questions_passed / structuralReport.overall.total_questions_expected) * 100)}%`;

  saveJson(MISSING_CONTENT_LOG_PATH, missingLog);
  saveJson(DISCREPANCY_LOG_PATH, discrepancies);
  saveJson(STRUCTURAL_REPORT_PATH, structuralReport);

  await browser.close();

  console.log('\n================================================================');
  console.log('📊 AUDIT SUMMARY REPORT');
  console.log('================================================================');
  console.log(`Units Audited: ${structuralReport.units.length}`);
  console.log(`Structure Match: ${structuralReport.overall.structure_match ? '✅ MATCHED 100%' : '❌ MISMATCH'}`);
  console.log(`Sections Expected / Rendered: ${structuralReport.overall.total_sections_expected} / ${structuralReport.overall.total_sections_rendered}`);
  console.log(`Questions Passed / Expected: ${structuralReport.overall.total_questions_passed} / ${structuralReport.overall.total_questions_expected}`);
  console.log(`Overall Pass Rate: ${structuralReport.overall.pass_rate}`);
  console.log(`Total Missing Sections: ${missingLog.total_missing_sections}`);
  console.log(`Total Missing Questions: ${missingLog.total_missing_questions}`);
  console.log(`Total Discrepancies: ${discrepancies.length}`);
  console.log(`Structural Report: ${STRUCTURAL_REPORT_PATH}`);
  console.log(`Missing Content Log: ${MISSING_CONTENT_LOG_PATH}`);
  console.log(`Discrepancy Log: ${DISCREPANCY_LOG_PATH}`);

  if (structuralReport.units.length === 0) {
    console.log('\n⚠️ KHÔNG CÓ UNIT NÀO ĐƯỢC CHẠY (Checkpoint đã hoàn thành hết các Unit hiện có trong ground_truth_keys.json: Unit 1 & Unit 2).');
    console.log('👉 Để chạy lại toàn bộ từ Unit 1, hãy chạy: node scripts/book_first_auditor.js --reset');
  } else if (structuralReport.overall.structure_match && discrepancies.length === 0) {
    console.log('\n🎉 ALL AUDITED UNITS, SECTIONS & QUESTIONS VERIFIED 100% COMPLETE AND CORRECT!');
  } else {
    console.warn('\n⚠️ AUDIT COMPLETED WITH ISSUES REQUIRING ATTENTION.');
  }
}

run().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
