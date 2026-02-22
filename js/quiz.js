/* ═══════════════════════════════════════════
   Capstone Quiz Engine — Refined
   ═══════════════════════════════════════════ */
(function () {
  "use strict";

  let questions = [];
  let currentIndex = 0;
  let score = 0;
  let answered = [];
  let mode = "practice";
  let timer = null;
  let timeLeft = 0;
  let totalTime = 0;
  let questionCount = 25;
  let timerMinutes = 30;
  let includeInput = true;
  let weightedScore = 0;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ── Markdown-lite renderer (tables, line breaks, inline code) ── */
  function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderMarkdown(text) {
    if (!text) return "";
    // Split into lines
    const lines = text.split("\n");
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      // Detect markdown table (line starts with |)
      if (/^\s*\|/.test(line)) {
        const tableLines = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) {
          tableLines.push(lines[i]);
          i++;
        }
        blocks.push(parseTable(tableLines));
      } else {
        // Regular text line
        const escaped = escapeHTML(line);
        if (escaped.trim() === "") {
          blocks.push(""); // empty line = paragraph break
        } else {
          blocks.push(escaped);
        }
        i++;
      }
    }

    // Join blocks: consecutive non-empty text lines into paragraphs
    let html = "";
    let paragraph = [];
    for (const b of blocks) {
      if (b === "") {
        if (paragraph.length > 0) {
          html += `<p>${paragraph.join("<br>")}</p>`;
          paragraph = [];
        }
      } else if (b.startsWith("<div class=\"table-scroll\">")) {
        if (paragraph.length > 0) {
          html += `<p>${paragraph.join("<br>")}</p>`;
          paragraph = [];
        }
        html += b;
      } else {
        paragraph.push(b);
      }
    }
    if (paragraph.length > 0) {
      html += `<p>${paragraph.join("<br>")}</p>`;
    }

    // Inline code: `code`
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    return html;
  }

  function parseTable(lines) {
    // Filter out separator rows (| :--- | --- | etc.)
    const dataLines = lines.filter(l => !/^\s*\|[\s:\-|]+\|\s*$/.test(l));
    if (dataLines.length === 0) return "";

    const parseRow = (line) =>
      line.split("|").slice(1, -1).map(c => c.trim());

    const headerCells = parseRow(dataLines[0]);
    let html = '<div class="table-scroll"><table class="q-table"><thead><tr>';
    headerCells.forEach(c => { html += `<th>${escapeHTML(c)}</th>`; });
    html += '</tr></thead><tbody>';

    for (let r = 1; r < dataLines.length; r++) {
      const cells = parseRow(dataLines[r]);
      html += '<tr>';
      cells.forEach(c => { html += `<td>${escapeHTML(c)}</td>`; });
      html += '</tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  /* ── Setup Page ── */
  function initSetup() {
    const page = $("#quiz-setup-page");
    if (!page) return;

    // Build category pills
    const cats = [...new Set(QUIZ_DATA.map((q) => q.category))];
    const catWrap = $("#category-pills");
    if (catWrap) {
      cats.forEach((c) => {
        const btn = document.createElement("button");
        btn.className = "pill active";
        btn.textContent = c;
        btn.dataset.value = c;
        btn.addEventListener("click", () => {
          btn.classList.toggle("active");
          syncCount();
        });
        catWrap.appendChild(btn);
      });
    }

    // Difficulty pills
    $$(".diff-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.classList.toggle("active");
        syncCount();
      });
    });

    // Mode radios
    $$('input[name="mode"]').forEach((r) =>
      r.addEventListener("change", () => {
        const timerRow = $("#timer-row");
        const settingsCard = $("#settings-card");
        const inputToggleRow = $("#input-toggle-row");
        const categoriesCard = $("#categories-card");
        const difficultyCard = $("#difficulty-card");
        const finalDesc = $("#final-desc");
        const isFinal = r.value === "final";
        if (isFinal) {
          // Final exam: hide custom settings, categories, difficulty
          settingsCard.style.display = "none";
          if (categoriesCard) categoriesCard.style.display = "none";
          if (difficultyCard) difficultyCard.style.display = "none";
          if (finalDesc) finalDesc.style.display = "";
        } else {
          settingsCard.style.display = "";
          if (categoriesCard) categoriesCard.style.display = "";
          if (difficultyCard) difficultyCard.style.display = "";
          if (finalDesc) finalDesc.style.display = "none";
          if (timerRow) timerRow.style.display = r.value === "exam" ? "" : "none";
          if (inputToggleRow) inputToggleRow.style.display = "";
        }
        syncCount();
      })
    );

    // Input-type toggle
    const inputToggle = $("#include-input");
    if (inputToggle) {
      inputToggle.addEventListener("change", () => {
        includeInput = inputToggle.checked;
        syncCount();
      });
    }

    // Question count stepper
    const countVal = $("#count-value");
    $("#count-minus").addEventListener("click", () => {
      questionCount = Math.max(5, questionCount - 5);
      countVal.textContent = questionCount;
    });
    $("#count-plus").addEventListener("click", () => {
      const max = getFilteredQuestions().length;
      questionCount = Math.min(max, questionCount + 5);
      countVal.textContent = questionCount;
    });

    // Timer stepper
    const timeVal = $("#time-value");
    $("#time-minus").addEventListener("click", () => {
      timerMinutes = Math.max(5, timerMinutes - 5);
      timeVal.textContent = timerMinutes;
    });
    $("#time-plus").addEventListener("click", () => {
      timerMinutes = Math.min(120, timerMinutes + 5);
      timeVal.textContent = timerMinutes;
    });

    syncCount();

    $("#start-quiz").addEventListener("click", startQuiz);
  }

  function getFilteredQuestions() {
    const activeCats = [...$$("#category-pills .pill.active")].map(
      (b) => b.dataset.value
    );
    const activeDiffs = [...$$(".diff-pill.active")].map((b) =>
      b.dataset.value.toLowerCase()
    );
    return QUIZ_DATA.filter(
      (q) =>
        activeCats.includes(q.category) &&
        activeDiffs.includes(q.difficulty) &&
        (includeInput || q.type !== "input")
    );
  }

  function syncCount() {
    const filtered = getFilteredQuestions();
    const el = $("#available-count");
    if (el) el.textContent = filtered.length;
    if (questionCount > filtered.length) {
      questionCount = filtered.length || 5;
      const cv = $("#count-value");
      if (cv) cv.textContent = questionCount;
    }
  }

  function startQuiz() {
    const modeInput = $('input[name="mode"]:checked');
    mode = modeInput ? modeInput.value : "practice";

    if (mode === "final") {
      // ── Final Exam: 24 test questions + 1 open-ended, 50 minutes ──
      const testPool = QUIZ_DATA.filter((q) => q.type !== "input");
      const inputPool = QUIZ_DATA.filter((q) => q.type === "input");
      if (testPool.length < 24 || inputPool.length < 1) {
        alert("Not enough questions for a Final Exam (need 24 test + 1 open-ended).");
        return;
      }
      const testQs = shuffle(testPool).slice(0, 24);
      const inputQ = shuffle(inputPool).slice(0, 1);
      questions = [...testQs, ...inputQ]; // open-ended always last

      timerMinutes = 50;
      timeLeft = timerMinutes * 60;
      totalTime = timeLeft;
    } else {
      const filtered = getFilteredQuestions();
      if (filtered.length === 0) {
        alert("No questions match your filters.");
        return;
      }

      const count = Math.min(questionCount, filtered.length);
      questions = shuffle(filtered).slice(0, count);

      if (mode === "exam") {
        timeLeft = timerMinutes * 60;
        totalTime = timeLeft;
      } else {
        timeLeft = 0;
        totalTime = 0;
      }
    }

    // Shuffle options per question (skip for input-type — they have no options)
    questions = questions.map((q) => {
      if (q.type === "input") return { ...q };
      const indices = q.options.map((_, i) => i);
      const shuffled = shuffle(indices);
      return {
        ...q,
        options: shuffled.map((i) => q.options[i]),
        correct: q.correct.map((c) => shuffled.indexOf(c)),
      };
    });

    currentIndex = 0;
    score = 0;
    weightedScore = 0;
    answered = new Array(questions.length).fill(null);

    sessionStorage.setItem(
      "quizState",
      JSON.stringify({ questions, mode, timeLeft, totalTime, currentIndex, score, weightedScore, answered })
    );
    window.location.href = "quiz.html";
  }

  /* ── Quiz Page ── */
  function initQuiz() {
    if (!$("#quiz-page")) return;

    const state = JSON.parse(sessionStorage.getItem("quizState"));
    if (!state) { window.location.href = "quiz-setup.html"; return; }

    questions = state.questions;
    mode = state.mode;
    timeLeft = state.timeLeft;
    totalTime = state.totalTime;
    currentIndex = state.currentIndex;
    score = state.score;
    weightedScore = state.weightedScore || 0;
    answered = state.answered;

    if ((mode === "exam" || mode === "final") && timeLeft > 0) startCountdown();

    renderQuestion();
    updateProgress();

    $("#prev-btn").addEventListener("click", prevQuestion);
    $("#next-btn").addEventListener("click", nextQuestion);
    $("#finish-btn").addEventListener("click", finishQuiz);
  }

  function renderQuestion() {
    const q = questions[currentIndex];
    if (!q) return;

    $("#q-number").textContent = `${currentIndex + 1} / ${questions.length}`;
    $("#q-category").textContent = q.category;

    const diffTag = $("#q-difficulty");
    diffTag.textContent = q.difficulty;
    diffTag.className = `tag tag-${q.difficulty}`;

    $("#q-text").innerHTML = renderMarkdown(q.question);

    // Type badge + True/False detection
    const typeEl = $("#q-type");
    const qText = $("#q-text");
    const tfPrefix = /^True or False:\s*/i;
    if (q.type === "input") {
      typeEl.textContent = "Type Answer";
    } else if (tfPrefix.test(q.question)) {
      typeEl.textContent = "True or False";
      qText.innerHTML = renderMarkdown(q.question.replace(tfPrefix, ''));
    } else if (q.type === "multi") {
      const count = q.selectCount || q.correct.length;
      typeEl.textContent = `Select ${count}`;
    } else {
      typeEl.textContent = "Select 1";
    }
    typeEl.style.display = "";

    // Options / Input field
    const wrap = $("#options");
    wrap.innerHTML = "";
    const isAnswered = answered[currentIndex] !== null;

    if (q.type === "input") {
      // ── Text-input question ──
      if (isAnswered) {
        const ua = answered[currentIndex];
        const isCorrect = ua._correct;

        // Show user's answer
        const userDiv = document.createElement("div");
        userDiv.className = "quiz-input-result " + (isCorrect ? "correct" : "incorrect");
        userDiv.innerHTML = `<span class="input-label">${isCorrect ? "✓" : "✗"} Your answer:</span> <span class="input-value">${ua.text}</span>`;
        wrap.appendChild(userDiv);

        // If wrong, show accepted answers
        if (!isCorrect) {
          const acceptDiv = document.createElement("div");
          acceptDiv.className = "quiz-input-result correct";
          acceptDiv.innerHTML = `<span class="input-label">✓ Accepted:</span> <span class="input-value">${q.acceptedAnswers[0]}</span>`;
          wrap.appendChild(acceptDiv);
        }
      } else {
        const inputWrap = document.createElement("div");
        inputWrap.className = "quiz-input-wrap";

        const input = document.createElement("input");
        input.type = "text";
        input.className = "quiz-text-input";
        input.placeholder = "Type your answer…";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.id = "answer-input";

        const submitBtn = document.createElement("button");
        submitBtn.className = "btn btn-primary quiz-submit-btn";
        submitBtn.textContent = "Submit";
        submitBtn.addEventListener("click", () => submitInput(q));

        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") submitBtn.click();
        });

        inputWrap.appendChild(input);
        inputWrap.appendChild(submitBtn);
        wrap.appendChild(inputWrap);

        // Auto-focus the input
        requestAnimationFrame(() => input.focus());
      }
    } else {
      // ── Multiple-choice question (single / multi) ──
      q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.dataset.index = i;

      const indicator = document.createElement("span");
      indicator.className = "option-indicator";
      indicator.setAttribute("data-type", q.type);
      indicator.innerHTML = q.type === "multi"
        ? `<svg width="16" height="16" viewBox="0 0 16 16"><rect class="cb-box" x="1.5" y="1.5" width="13" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path class="cb-check" d="M4.5 8.5l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg>`
        : `<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle class="rb-dot" cx="8" cy="8" r="0" fill="currentColor"/></svg>`;

      const text = document.createElement("span");
      text.className = "option-text";
      text.textContent = opt;

      btn.appendChild(indicator);
      btn.appendChild(text);

      if (isAnswered) {
        const ua = answered[currentIndex];
        if (q.correct.includes(i)) btn.classList.add("correct");
        if (ua.includes(i) && !q.correct.includes(i)) btn.classList.add("incorrect");
        if (ua.includes(i)) btn.classList.add("selected");
        btn.disabled = true;
      } else {
        btn.addEventListener("click", () => selectOption(btn, i, q));
      }

      wrap.appendChild(btn);
    });
    } // end else (multiple-choice)

    // Hint — ONLY in practice mode, NEVER in exam/final
    const hintWrap = $("#hint-wrap");
    const hintText = $("#hint-text");
    const hintBtn = $("#hint-btn");
    if (mode === "practice" && !isAnswered) {
      hintWrap.style.display = "";
      if (q.hint) {
        hintBtn.style.display = "";
        hintText.style.display = "none";
        hintText.textContent = q.hint;
        // Clone to remove old listeners
        const newBtn = hintBtn.cloneNode(true);
        newBtn.id = "hint-btn";
        hintBtn.parentNode.replaceChild(newBtn, hintBtn);
        newBtn.addEventListener("click", () => {
          hintText.style.display = "";
          newBtn.style.display = "none";
        });
      } else {
        hintBtn.style.display = "none";
        hintText.style.display = "";
        hintText.textContent = "No hint available for this question.";
      }
    } else {
      hintWrap.style.display = "none";
    }

    // Explanation — ONLY in practice mode after answering
    const explWrap = $("#explanation-wrap");
    if (mode === "practice" && isAnswered && q.explanation) {
      explWrap.style.display = "";
      $("#explanation-text").innerHTML = renderMarkdown(q.explanation);
    } else {
      explWrap.style.display = "none";
    }

    // Nav
    $("#prev-btn").disabled = currentIndex === 0;
    $("#next-btn").style.display = currentIndex < questions.length - 1 ? "" : "none";
    const allDone = answered.every((a) => a !== null);
    $("#finish-btn").style.display =
      currentIndex === questions.length - 1 || allDone ? "" : "none";
  }

  let selectedOptions = [];

  function selectOption(btn, index, q) {
    if (q.type === "single") {
      answered[currentIndex] = [index];
      if (q.correct.length === 1 && q.correct[0] === index) {
        score++;
        weightedScore += 1;
      }
      selectedOptions = [];
      saveState();
      renderQuestion();
      updateProgress();
    } else {
      const needed = q.selectCount || q.correct.length;
      if (btn.classList.contains("selected")) {
        btn.classList.remove("selected");
        selectedOptions = selectedOptions.filter((i) => i !== index);
      } else if (selectedOptions.length < needed) {
        btn.classList.add("selected");
        selectedOptions.push(index);
      }
      if (selectedOptions.length === needed) {
        answered[currentIndex] = [...selectedOptions];
        const correct =
          selectedOptions.length === q.correct.length &&
          selectedOptions.every((s) => q.correct.includes(s));
        if (correct) {
          score++;
          weightedScore += 1;
        }
        selectedOptions = [];
        saveState();
        renderQuestion();
        updateProgress();
      }
    }
  }

  /* ── Fuzzy matching for text-input questions ── */
  function normalize(str) {
    // Strip everything except letters, digits, and spaces; lowercase; collapse whitespace; trim
    return str.replace(/[^a-zA-Z0-9\s]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function fuzzyMatch(userInput, acceptedAnswers) {
    const norm = normalize(userInput);
    if (!norm) return false;
    for (const ans of acceptedAnswers) {
      const target = normalize(ans);
      // Exact match after normalization
      if (norm === target) return true;
      // Levenshtein tolerance: allow ~20% character errors (min 1)
      const maxDist = Math.max(1, Math.floor(target.length * 0.2));
      if (levenshtein(norm, target) <= maxDist) return true;
    }
    return false;
  }

  function submitInput(q) {
    const input = $("#answer-input");
    if (!input) return;
    const text = input.value.trim();
    if (!text) { input.focus(); return; }

    const isCorrect = fuzzyMatch(text, q.acceptedAnswers);
    if (isCorrect) {
      score++;
      weightedScore += (mode === "final") ? 6 : 1;
    }

    answered[currentIndex] = { text, _correct: isCorrect };
    saveState();
    renderQuestion();
    updateProgress();
  }

  function prevQuestion() {
    if (currentIndex > 0) { currentIndex--; selectedOptions = []; saveState(); renderQuestion(); updateProgress(); }
  }
  function nextQuestion() {
    if (currentIndex < questions.length - 1) { currentIndex++; selectedOptions = []; saveState(); renderQuestion(); updateProgress(); }
  }

  function updateProgress() {
    const bar = $("#progress-fill");
    if (bar) bar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
    const cnt = answered.filter((a) => a !== null).length;
    const el = $("#answered-count");
    if (el) el.textContent = `${cnt}/${questions.length}`;
  }

  function startCountdown() {
    const el = $("#timer");
    if (!el) return;
    el.style.display = "";
    function tick() {
      if (timeLeft <= 0) { clearInterval(timer); finishQuiz(); return; }
      timeLeft--;
      const m = Math.floor(timeLeft / 60);
      const s = timeLeft % 60;
      el.textContent = `${m}:${s.toString().padStart(2, "0")}`;
      if (timeLeft < 60) el.classList.add("timer-warning");
      saveState();
    }
    tick();
    timer = setInterval(tick, 1000);
  }

  function saveState() {
    sessionStorage.setItem(
      "quizState",
      JSON.stringify({ questions, mode, timeLeft, totalTime, currentIndex, score, weightedScore, answered })
    );
  }

  function finishQuiz() {
    if (timer) clearInterval(timer);
    const total = questions.length;

    // For final exam: total weighted points = 24 * 1 + 1 * 6 = 30
    let totalWeighted, scoredWeighted;
    if (mode === "final") {
      totalWeighted = 0;
      scoredWeighted = 0;
      questions.forEach((q, i) => {
        const w = q.type === "input" ? 6 : 1;
        totalWeighted += w;
        if (answered[i] !== null) {
          let ok;
          if (q.type === "input") ok = answered[i]._correct;
          else ok = answered[i].length === q.correct.length && answered[i].every((s) => q.correct.includes(s));
          if (ok) scoredWeighted += w;
        }
      });
    } else {
      totalWeighted = total;
      scoredWeighted = score;
    }

    const pct = totalWeighted > 0 ? Math.round((scoredWeighted / totalWeighted) * 100) : 0;
    const catStats = {};
    questions.forEach((q, i) => {
      if (!catStats[q.category]) catStats[q.category] = { total: 0, correct: 0 };
      catStats[q.category].total++;
      if (answered[i] !== null) {
        let ok;
        if (q.type === "input") {
          ok = answered[i]._correct;
        } else {
          ok = answered[i].length === q.correct.length && answered[i].every((s) => q.correct.includes(s));
        }
        if (ok) catStats[q.category].correct++;
      }
    });
    const resultObj = {
      score: scoredWeighted, total: totalWeighted, rawScore: score, rawTotal: total,
      pct, mode, catStats, timeUsed: totalTime - timeLeft
    };
    sessionStorage.setItem("quizResult", JSON.stringify(resultObj));
    // Keep quizState in sessionStorage for review page

    // Persist to localStorage for home page summary
    const history = JSON.parse(localStorage.getItem("quizHistory") || "[]");
    history.push({ pct, mode, date: new Date().toISOString().slice(0, 10) });
    // Keep last 100 entries
    if (history.length > 100) history.splice(0, history.length - 100);
    localStorage.setItem("quizHistory", JSON.stringify(history));

    window.location.href = "quiz-result.html";
  }

  /* ── Result Page ── */
  function initResult() {
    if (!$("#result-page")) return;
    const result = JSON.parse(sessionStorage.getItem("quizResult"));
    if (!result) { window.location.href = "quiz-setup.html"; return; }

    $("#result-pct").textContent = `${result.pct}%`;
    $("#result-label").textContent = `${result.score} / ${result.total}`;

    const color = result.pct >= 80 ? "var(--green)" : result.pct >= 50 ? "var(--yellow)" : "var(--red)";
    $("#result-pct").style.color = color;
    const block = $("#result-score-block");
    if (block) block.style.setProperty("--accent-bar", color);

    // Stats
    const sg = $("#result-stats");
    if (sg) {
      let h = "";
      if ((result.mode === "exam" || result.mode === "final") && result.timeUsed) {
        const m = Math.floor(result.timeUsed / 60);
        const s = result.timeUsed % 60;
        h += `<div class="stat-card"><div class="stat-value">${m}:${s.toString().padStart(2,"0")}</div><div class="stat-label">Time</div></div>`;
      }
      h += `<div class="stat-card"><div class="stat-value">${result.score}</div><div class="stat-label">Points</div></div>`;
      h += `<div class="stat-card"><div class="stat-value">${result.total - result.score}</div><div class="stat-label">Lost</div></div>`;
      const modeLabel = result.mode === "final" ? "Final Exam" : result.mode;
      h += `<div class="stat-card"><div class="stat-value" style="font-size:16px">${modeLabel}</div><div class="stat-label">Mode</div></div>`;
      sg.innerHTML = h;
    }

    // Breakdown
    const bd = $("#category-breakdown");
    if (bd && result.catStats) {
      let h = "";
      for (const [cat, s] of Object.entries(result.catStats)) {
        const p = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
        h += `<div class="breakdown-row"><span class="breakdown-cat">${cat}</span><div class="breakdown-bar-wrap"><div class="breakdown-bar" style="width:${p}%"></div></div><span class="breakdown-pct">${s.correct}/${s.total}</span></div>`;
      }
      bd.innerHTML = h;
    }

    // Review functionality
    const reviewBtn = $("#review-btn");
    const reviewSection = $("#review-section");
    if (reviewBtn && reviewSection) {
      reviewBtn.addEventListener("click", () => {
        reviewSection.style.display = reviewSection.style.display === "none" ? "" : "none";
        reviewBtn.textContent = reviewSection.style.display === "none" ? "Review Answers" : "Hide Review";
        if (reviewSection.style.display !== "none") buildReview("all");
      });

      // Filter pills
      const filterBtns = { all: $("#review-all"), correct: $("#review-correct"), wrong: $("#review-wrong"), skipped: $("#review-skipped") };
      Object.entries(filterBtns).forEach(([key, btn]) => {
        if (!btn) return;
        btn.addEventListener("click", () => {
          Object.values(filterBtns).forEach((b) => b && b.classList.remove("active"));
          btn.classList.add("active");
          buildReview(key);
        });
      });
    }

    $("#retry-btn").addEventListener("click", () => (window.location.href = "quiz-setup.html"));
    $("#home-btn").addEventListener("click", () => (window.location.href = "index.html"));
  }

  function buildReview(filter) {
    const state = JSON.parse(sessionStorage.getItem("quizState"));
    if (!state) return;
    const qs = state.questions;
    const ans = state.answered;
    const list = $("#review-list");
    if (!list) return;
    list.innerHTML = "";

    qs.forEach((q, i) => {
      const a = ans[i];
      let status;
      if (a === null) {
        status = "skipped";
      } else if (q.type === "input") {
        status = a._correct ? "correct" : "wrong";
      } else {
        const ok = a.length === q.correct.length && a.every((s) => q.correct.includes(s));
        status = ok ? "correct" : "wrong";
      }

      if (filter !== "all" && status !== filter) return;

      const card = document.createElement("div");
      card.className = `card review-card review-${status}`;

      // Header
      let headerHTML = `<div class="review-header">`;
      headerHTML += `<span class="review-num">#${i + 1}</span>`;
      headerHTML += `<span class="badge">${q.category}</span>`;
      headerHTML += `<span class="tag tag-${q.difficulty}">${q.difficulty}</span>`;
      const statusIcon = status === "correct" ? "✓" : status === "wrong" ? "✗" : "—";
      headerHTML += `<span class="review-status review-status-${status}">${statusIcon}</span>`;
      headerHTML += `</div>`;

      // Question text
      headerHTML += `<div class="review-question">${renderMarkdown(q.question)}</div>`;

      // Answer display
      if (q.type === "input") {
        if (a !== null) {
          headerHTML += `<div class="quiz-input-result ${status === "correct" ? "correct" : "incorrect"}"><span class="input-label">${status === "correct" ? "✓" : "✗"} Your answer:</span> <span class="input-value">${a.text}</span></div>`;
          if (status !== "correct") {
            headerHTML += `<div class="quiz-input-result correct"><span class="input-label">✓ Accepted:</span> <span class="input-value">${q.acceptedAnswers[0]}</span></div>`;
          }
        } else {
          headerHTML += `<div class="quiz-input-result incorrect"><span class="input-label">— Skipped</span></div>`;
          headerHTML += `<div class="quiz-input-result correct"><span class="input-label">✓ Accepted:</span> <span class="input-value">${q.acceptedAnswers[0]}</span></div>`;
        }
      } else {
        headerHTML += `<div class="review-options">`;
        q.options.forEach((opt, j) => {
          let cls = "review-opt";
          if (q.correct.includes(j)) cls += " review-opt-correct";
          if (a !== null && a.includes(j) && !q.correct.includes(j)) cls += " review-opt-incorrect";
          if (a !== null && a.includes(j)) cls += " review-opt-selected";
          headerHTML += `<div class="${cls}">${opt}</div>`;
        });
        headerHTML += `</div>`;
      }

      // Explanation
      if (q.explanation) {
        headerHTML += `<div class="review-explanation"><strong>Explanation:</strong> ${renderMarkdown(q.explanation)}</div>`;
      }

      card.innerHTML = headerHTML;
      list.appendChild(card);
    });

    if (list.children.length === 0) {
      list.innerHTML = `<div class="card" style="text-align:center;padding:24px;color:var(--text-secondary)">No questions match this filter.</div>`;
    }
  }

  /* ── Init ── */
  document.addEventListener("DOMContentLoaded", () => {
    if ($("#quiz-setup-page")) initSetup();
    if ($("#quiz-page")) initQuiz();
    if ($("#result-page")) initResult();
  });
})();
