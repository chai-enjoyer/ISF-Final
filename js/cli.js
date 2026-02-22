/* ───────────────────────────────────────────────────────────
   CLI Simulator Engine
   ─────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);

  /* ── State ── */
  let scenarios = [];
  let current = 0;
  let score = 0;
  let answered = 0;
  let skipped = 0;
  let results = [];       // { scenario, userAnswer, correct, skipped }
  let selectedDifficulty = 'all';
  let selectedCategories = [];
  let nextLocked = false; // prevent Enter from immediately triggering Next
  let browsing = false;   // true when viewing already-answered questions

  /* ── Setup ── */
  function initSetup() {
    const cats = [...new Set(cliScenarios.map(s => s.category))];
    const grid = $('#cat-grid');
    if (!grid) return;
    grid.innerHTML = '';
    cats.forEach(c => {
      const count = cliScenarios.filter(s => s.category === c).length;
      const pill = document.createElement('button');
      pill.className = 'pill active';
      pill.textContent = `${c} (${count})`;
      pill.dataset.cat = c;
      pill.addEventListener('click', () => {
        pill.classList.toggle('active');
      });
      grid.appendChild(pill);
    });

    // difficulty pills
    $$('.diff-pill').forEach(p => {
      p.addEventListener('click', () => {
        $$('.diff-pill').forEach(x => x.classList.remove('active'));
        p.classList.add('active');
        selectedDifficulty = p.dataset.diff;
        updateCount();
      });
    });

    // update count on category toggle
    grid.addEventListener('click', () => setTimeout(updateCount, 0));

    updateCount();
  }

  function updateCount() {
    const activeCats = [...$$('#cat-grid .pill.active')].map(p => p.dataset.cat);
    const filtered = cliScenarios.filter(s => {
      if (selectedDifficulty !== 'all' && s.difficulty !== selectedDifficulty) return false;
      return activeCats.includes(s.category);
    });
    const el = $('#scenario-count');
    if (el) el.textContent = filtered.length;
  }

  function getFilteredScenarios() {
    const activeCats = [...$$('#cat-grid .pill.active')].map(p => p.dataset.cat);
    return cliScenarios.filter(s => {
      if (selectedDifficulty !== 'all' && s.difficulty !== selectedDifficulty) return false;
      return activeCats.includes(s.category);
    });
  }

  /* ── Start ── */
  function startSim() {
    scenarios = getFilteredScenarios();
    if (scenarios.length === 0) return;

    // shuffle
    for (let i = scenarios.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [scenarios[i], scenarios[j]] = [scenarios[j], scenarios[i]];
    }

    current = 0;
    score = 0;
    answered = 0;
    skipped = 0;
    results = [];

    $('#setup-panel').style.display = 'none';
    $('#sim-panel').style.display = '';
    $('#result-panel').style.display = 'none';

    renderScenario();
  }

  /* ── Render ── */
  function renderScenario() {
    const s = scenarios[current];
    const total = scenarios.length;
    const pastResult = results[current]; // exists if already answered
    browsing = !!pastResult;

    // progress
    $('#sim-progress').textContent = `${current + 1} / ${total}`;
    $('#progress-fill').style.width = ((current / total) * 100) + '%';

    // badges
    $('#sim-difficulty').textContent = s.difficulty.toUpperCase();
    $('#sim-difficulty').className = 'cli-badge diff-' + s.difficulty;
    $('#sim-category').textContent = s.category;

    // scenario text
    $('#sim-scenario').textContent = s.scenario;

    // input area
    const inputArea = $('#input-area');
    inputArea.innerHTML = '';

    if (browsing) {
      // read-only view of past answer
      const wrap = document.createElement('div');
      wrap.className = 'cli-past-answer';

      const promptLine = document.createElement('div');
      promptLine.className = 'term-input-line';
      const promptSpan = document.createElement('span');
      promptSpan.className = 'term-prompt';
      promptSpan.textContent = s.prompt || 'user@linux:~$';
      const ansSpan = document.createElement('span');
      ansSpan.className = 'term-input';
      ansSpan.style.opacity = '.6';
      ansSpan.textContent = pastResult.userAnswer;
      promptLine.appendChild(promptSpan);
      promptLine.appendChild(ansSpan);
      wrap.appendChild(promptLine);
      inputArea.appendChild(wrap);

      // show feedback inline
      showFeedbackReadOnly(pastResult, s);
    } else if (s.type === 'command') {
      // terminal-style input
      const termLine = document.createElement('div');
      termLine.className = 'term-input-line';

      const promptSpan = document.createElement('span');
      promptSpan.className = 'term-prompt';
      promptSpan.textContent = s.prompt || 'user@linux:~$';

      const input = document.createElement('input');
      input.type = 'text';
      input.id = 'cli-input';
      input.className = 'term-input';
      input.autocomplete = 'off';
      input.autocapitalize = 'off';
      input.spellcheck = false;
      input.placeholder = 'Type your command…';

      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitAnswer();
        }
      });

      termLine.appendChild(promptSpan);
      termLine.appendChild(input);
      inputArea.appendChild(termLine);

      setTimeout(() => input.focus(), 50);
    }

    // reset feedback (only when not browsing — browsing shows its own)
    if (!browsing) {
      $('#feedback-area').innerHTML = '';
      $('#feedback-area').className = 'cli-feedback';
    }

    // buttons
    if (browsing) {
      $('#btn-submit').style.display = 'none';
      $('#btn-skip').style.display = 'none';
      // show Next only if there's a next question to go to
      const atLiveEdge = current === results.length; // should not happen in browsing
      $('#btn-next').style.display = current < results.length - 1 || current < scenarios.length - 1 ? '' : 'none';
    } else {
      $('#btn-submit').style.display = s.type === 'command' ? '' : 'none';
      $('#btn-next').style.display = 'none';
      $('#btn-skip').style.display = '';
      $('#btn-skip').disabled = false;
      if (s.type === 'command') {
        $('#btn-submit').disabled = false;
      }
    }

    // back button: show if there's a previous answered question
    $('#btn-back').style.display = current > 0 ? '' : 'none';
  }

  /* ── Matching ── */
  function normalizeCmd(str) {
    return str.trim().replace(/\s+/g, ' ');
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    return dp[m][n];
  }

  function matchCommand(input, scenario) {
    const norm = normalizeCmd(input);
    if (!norm) return false;
    const allAccepted = [scenario.expected, ...scenario.variations];
    for (const ans of allAccepted) {
      const target = normalizeCmd(ans);
      if (norm === target) return true;
    }
    return false;
  }

  /* find the closest accepted answer for diff display */
  function findClosestExpected(input, scenario) {
    const norm = normalizeCmd(input);
    const allAccepted = [scenario.expected, ...scenario.variations];
    let best = scenario.expected;
    let bestDist = Infinity;
    for (const ans of allAccepted) {
      const target = normalizeCmd(ans);
      const dist = levenshtein(norm, target);
      if (dist < bestDist) { bestDist = dist; best = ans; }
    }
    return normalizeCmd(best);
  }

  /* character-level diff for wrong commands */
  function buildDiffHTML(userStr, expectedStr) {
    const maxLen = Math.max(userStr.length, expectedStr.length);
    let userHTML = '';
    let expHTML = '';
    for (let i = 0; i < maxLen; i++) {
      const uc = userStr[i];
      const ec = expectedStr[i];
      if (uc !== undefined && ec !== undefined) {
        if (uc === ec) {
          userHTML += escapeHTML(uc);
          expHTML += escapeHTML(ec);
        } else {
          userHTML += '<span class="diff-wrong">' + escapeHTML(uc) + '</span>';
          expHTML += '<span class="diff-right">' + escapeHTML(ec) + '</span>';
        }
      } else if (uc !== undefined) {
        userHTML += '<span class="diff-wrong">' + escapeHTML(uc) + '</span>';
      } else {
        expHTML += '<span class="diff-missing">' + escapeHTML(ec) + '</span>';
      }
    }
    return { userHTML, expHTML };
  }

  /* ── Submit ── */
  function submitAnswer() {
    const input = $('#cli-input');
    if (!input) return;
    const val = input.value.trim();
    if (!val) { input.focus(); return; }

    const s = scenarios[current];
    const correct = matchCommand(val, s);

    showFeedback(correct, s, val);
    input.disabled = true;
    $('#btn-submit').disabled = true;
    $('#btn-skip').disabled = true;

    answered++;
    if (correct) score++;
    results.push({ scenario: s, userAnswer: val, correct, skipped: false });
  }

  function skipScenario() {
    const s = scenarios[current];
    skipped++;
    results.push({ scenario: s, userAnswer: '(skipped)', correct: false, skipped: true });

    showFeedback(null, s, null);
    $('#btn-skip').disabled = true;
    const input = $('#cli-input');
    if (input) input.disabled = true;
    $('#btn-submit').disabled = true;
  }

  function showFeedback(correct, s, userAnswer) {
    const fb = $('#feedback-area');
    let cls = 'cli-feedback';
    let icon = '';

    if (correct === true) {
      cls += ' correct';
      icon = '✓ Correct!';
    } else if (correct === false) {
      cls += ' wrong';
      icon = '✗ Incorrect';
    } else {
      cls += ' skipped';
      icon = '» Skipped';
    }

    fb.className = cls;

    let body = '';

    // diff highlight for wrong command answers
    if (s.type === 'command' && correct === false && userAnswer) {
      const closest = findClosestExpected(userAnswer, s);
      const diff = buildDiffHTML(normalizeCmd(userAnswer), closest);
      body += `
        <div class="fb-diff">
          <div class="diff-line"><span class="diff-label">Yours:</span><code>${diff.userHTML}</code></div>
          <div class="diff-line"><span class="diff-label">Expected:</span><code>${diff.expHTML}</code></div>
        </div>`;
    } else {
      body += `<div class="fb-expected"><strong>Expected:</strong> <code>${escapeHTML(s.expected)}</code></div>`;
    }

    if (s.explanation) {
      body += `<div class="fb-explanation">${escapeHTML(s.explanation)}</div>`;
    }

    fb.innerHTML = `<div class="fb-header">${icon}</div>${body}`;

    $('#btn-next').style.display = '';
    nextLocked = true;
    setTimeout(() => {
      nextLocked = false;
      $('#btn-next').focus();
    }, 300);
  }

  function nextScenario() {
    if (nextLocked) return;
    current++;
    if (browsing && current <= results.length - 1) {
      // still browsing past answers
      renderScenario();
    } else if (current >= scenarios.length) {
      showResults();
    } else {
      // back to live edge
      current = results.length; // jump to first unanswered
      if (current >= scenarios.length) {
        showResults();
      } else {
        renderScenario();
      }
    }
  }

  function prevScenario() {
    if (current > 0) {
      current--;
      renderScenario();
    }
  }

  function showFeedbackReadOnly(r, s) {
    const fb = $('#feedback-area');
    let cls = 'cli-feedback';
    let icon = '';

    if (r.correct) {
      cls += ' correct';
      icon = '✓ Correct!';
    } else if (r.skipped) {
      cls += ' skipped';
      icon = '» Skipped';
    } else {
      cls += ' wrong';
      icon = '✗ Incorrect';
    }

    fb.className = cls;

    let body = '';
    if (!r.correct && !r.skipped && r.userAnswer) {
      const closest = findClosestExpected(r.userAnswer, s);
      const diff = buildDiffHTML(normalizeCmd(r.userAnswer), closest);
      body += `
        <div class="fb-diff">
          <div class="diff-line"><span class="diff-label">Yours:</span><code>${diff.userHTML}</code></div>
          <div class="diff-line"><span class="diff-label">Expected:</span><code>${diff.expHTML}</code></div>
        </div>`;
    } else {
      body += `<div class="fb-expected"><strong>Expected:</strong> <code>${escapeHTML(s.expected)}</code></div>`;
    }

    if (s.explanation) {
      body += `<div class="fb-explanation">${escapeHTML(s.explanation)}</div>`;
    }

    fb.innerHTML = `<div class="fb-header">${icon}</div>${body}`;
  }

  /* ── Results ── */
  function showResults() {
    $('#sim-panel').style.display = 'none';
    $('#result-panel').style.display = '';

    const total = scenarios.length;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;

    $('#res-pct').textContent = pct + '%';
    $('#res-score').textContent = `${score} / ${total}`;
    $('#res-skipped').textContent = skipped;

    // grade colour
    const pctEl = $('#res-pct');
    pctEl.className = 'cli-result-pct ' + (pct >= 80 ? 'grade-a' : pct >= 60 ? 'grade-b' : 'grade-c');

    // build review
    const reviewWrap = $('#review-list');
    reviewWrap.innerHTML = '';

    // filter pills
    const filterWrap = $('#review-filters');
    filterWrap.innerHTML = '';
    const filters = [
      { label: 'All', fn: () => true },
      { label: 'Correct', fn: r => r.correct },
      { label: 'Wrong', fn: r => !r.correct && !r.skipped },
      { label: 'Skipped', fn: r => r.skipped }
    ];
    filters.forEach(f => {
      const pill = document.createElement('button');
      pill.className = 'pill' + (f.label === 'All' ? ' active' : '');
      pill.textContent = f.label;
      pill.addEventListener('click', () => {
        filterWrap.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        renderReview(f.fn);
      });
      filterWrap.appendChild(pill);
    });

    renderReview(() => true);
  }

  function renderReview(filterFn) {
    const wrap = $('#review-list');
    wrap.innerHTML = '';

    const filtered = results.filter(filterFn);
    if (filtered.length === 0) {
      wrap.innerHTML = '<p style="color:var(--text-secondary);padding:12px 0">No scenarios match this filter.</p>';
      return;
    }

    filtered.forEach((r, i) => {
      const s = r.scenario;
      const card = document.createElement('div');
      card.className = 'cli-review-card ' + (r.correct ? 'correct' : r.skipped ? 'skipped' : 'wrong');

      const statusIcon = r.correct ? '✓' : r.skipped ? '»' : '✗';
      const statusLabel = r.correct ? 'Correct' : r.skipped ? 'Skipped' : 'Wrong';

      card.innerHTML = `
        <div class="review-header">
          <span class="review-status">${statusIcon} ${statusLabel}</span>
          <span class="review-badges">
            <span class="cli-badge diff-${s.difficulty}">${s.difficulty.toUpperCase()}</span>
            <span class="cli-badge">${s.category}</span>
          </span>
        </div>
        <div class="review-scenario">${escapeHTML(s.scenario)}</div>
        <div class="review-answers">
          <div class="review-row"><strong>Your answer:</strong> <code>${escapeHTML(r.userAnswer)}</code></div>
          <div class="review-row"><strong>Expected:</strong> <code>${escapeHTML(s.expected)}</code></div>
        </div>
        ${s.explanation ? `<div class="review-explanation">${escapeHTML(s.explanation)}</div>` : ''}
      `;
      wrap.appendChild(card);
    });
  }

  function restartSim() {
    $('#result-panel').style.display = 'none';
    $('#setup-panel').style.display = '';
    updateCount();
  }

  /* ── Helpers ── */
  function escapeHTML(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  /* ── Event Binding ── */
  document.addEventListener('DOMContentLoaded', () => {
    initSetup();

    const startBtn = $('#btn-start');
    if (startBtn) startBtn.addEventListener('click', startSim);

    const submitBtn = $('#btn-submit');
    if (submitBtn) submitBtn.addEventListener('click', submitAnswer);

    const skipBtn = $('#btn-skip');
    if (skipBtn) skipBtn.addEventListener('click', skipScenario);

    const nextBtn = $('#btn-next');
    if (nextBtn) nextBtn.addEventListener('click', nextScenario);

    const backBtn = $('#btn-back');
    if (backBtn) backBtn.addEventListener('click', prevScenario);

    const restartBtn = $('#btn-restart');
    if (restartBtn) restartBtn.addEventListener('click', restartSim);

    // select all / deselect all
    const selAll = $('#btn-select-all');
    if (selAll) selAll.addEventListener('click', () => {
      $$('#cat-grid .pill').forEach(p => p.classList.add('active'));
      updateCount();
    });
    const deselAll = $('#btn-deselect-all');
    if (deselAll) deselAll.addEventListener('click', () => {
      $$('#cat-grid .pill').forEach(p => p.classList.remove('active'));
      updateCount();
    });
  });
})();
