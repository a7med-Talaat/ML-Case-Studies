(function () {
  const ORIGINAL_CASES = window.CASE_STUDIES || [];
  const ORIGINAL_ESSAYS = window.ESSAY_QUESTIONS || [];
  let cases = [...ORIGINAL_CASES];
  let activeFormat = "all"; // 'all' | 'mcq' | 'essay'
  let activeType = "All";
  let langMode = localStorage.getItem("ml-cs-lang") || "both";
  let userAnswers = {};
  let essayDrafts = {};
  let essayRevealed = {};
  let essayChecks = {};

  try { userAnswers = JSON.parse(localStorage.getItem("ml-cs-answers") || "{}") || {}; } catch {}
  try { essayDrafts = JSON.parse(localStorage.getItem("ml-cs-essays") || "{}") || {}; } catch {}
  try { essayRevealed = JSON.parse(localStorage.getItem("ml-cs-revealed") || "{}") || {}; } catch {}
  try { essayChecks = JSON.parse(localStorage.getItem("ml-cs-checks") || "{}") || {}; } catch {}

  const TYPES = [
    { key: "All", en: "All", ar: "الكل" },
    { key: "Choose Model", en: "Choose Model", ar: "اختيار الموديل" },
    { key: "Find the Bug", en: "Find the Bug", ar: "طلع الغلطة" },
    { key: "Read the Code", en: "Read the Code", ar: "اقرا الكود" },
    { key: "Read the Output", en: "Read the Output", ar: "افهم النتيجة" },
    { key: "Hyperparameter Impact", en: "Hyperparameters", ar: "تأثير الإعدادات" },
    { key: "Preprocessing", en: "Preprocessing", ar: "تجهيز الداتا" },
  ];

  const LETTERS = ["A", "B", "C", "D"];

  const statAnswered = document.getElementById("statAnswered");
  const statCorrect = document.getElementById("statCorrect");
  const statEssay = document.getElementById("statEssay");
  const progressFill = document.getElementById("progressFill");
  const formatBar = document.getElementById("formatBar");
  const filterBar = document.getElementById("filterBar");
  const casesList = document.getElementById("casesList");
  const finishBanner = document.getElementById("finishBanner");
  const shuffleBtn = document.getElementById("shuffleBtn");
  const resetBtn = document.getElementById("resetBtn");
  const themeBtn = document.getElementById("themeBtn");
  const langButtons = document.querySelectorAll(".lang-btn");
  const cheatBtn = document.getElementById("cheatBtn");
  const cheatModal = document.getElementById("cheatModal");
  const closeCheatBtn = document.getElementById("closeCheatBtn");
  const cheatBody = document.getElementById("cheatBody");

  // Theme
  const savedTheme = localStorage.getItem("ml-cs-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ml-cs-theme", next);
  });

  // Language
  function syncLang() {
    langButtons.forEach((b) => b.classList.toggle("active", b.dataset.lang === langMode));
    document.querySelector(".hero-en").classList.toggle("hidden", langMode === "ar");
    document.querySelector(".hero-ar").classList.toggle("hidden", langMode === "en");
  }
  langButtons.forEach((b) => {
    b.addEventListener("click", () => {
      langMode = b.dataset.lang;
      localStorage.setItem("ml-cs-lang", langMode);
      syncLang();
      render();
      renderCheatSheet();
    });
  });

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmt(text) {
    return esc(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  // Python syntax highlighter
  const PY_KW = new Set([
    "import", "from", "as", "def", "return", "for", "in", "if", "elif", "else",
    "and", "or", "not", "True", "False", "None", "print", "len", "round", "set", "list"
  ]);
  const TOK_RE = /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\())|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gm;

  function highlight(code) {
    return code.replace(TOK_RE, (m, com, str, num, fn, word) => {
      if (com) return `<span class="tok-com">${esc(com)}</span>`;
      if (str) return `<span class="tok-str">${esc(str)}</span>`;
      if (num) return `<span class="tok-num">${esc(num)}</span>`;
      if (fn) return PY_KW.has(fn) ? `<span class="tok-kw">${esc(fn)}</span>` : `<span class="tok-fn">${esc(fn)}</span>`;
      if (word && PY_KW.has(word)) return `<span class="tok-kw">${esc(word)}</span>`;
      return esc(m);
    });
  }

  function renderCode(code, bugLine, isAnswered) {
    const lines = code.split("\n");
    return `
      <div class="code-wrap">
        ${lines
          .map((l, i) => {
            const isBug = isAnswered && bugLine === i + 1;
            return `<div class="code-line ${isBug ? "bug-highlight" : ""}"><span class="ln">${i + 1}</span><span>${highlight(l) || " "}</span></div>`;
          })
          .join("")}
      </div>`;
  }

  function bilingual(en, ar, extraCls = "") {
    const enHtml = `<p class="${extraCls}">${fmt(en)}</p>`;
    const arHtml = `<p class="${extraCls} ar-text">${fmt(ar)}</p>`;
    if (langMode === "en") return enHtml;
    if (langMode === "ar") return arHtml;
    return enHtml + arHtml;
  }

  function updateScoreboard() {
    const mcqTotal = ORIGINAL_CASES.length;
    const essayTotal = ORIGINAL_ESSAYS.length;
    let mcqDone = 0;
    let mcqRight = 0;
    ORIGINAL_CASES.forEach((c) => {
      if (userAnswers[c.id] !== undefined) {
        mcqDone++;
        if (userAnswers[c.id] === c.answer) mcqRight++;
      }
    });
    let essayDone = 0;
    ORIGINAL_ESSAYS.forEach((q) => {
      if (essayRevealed[q.id] || (essayDrafts[q.id] || "").trim().length > 0) essayDone++;
    });
    const totalAll = mcqTotal + essayTotal;
    const doneAll = mcqDone + essayDone;
    statAnswered.textContent = `${mcqDone} / ${mcqTotal}`;
    statCorrect.textContent = `${mcqRight}`;
    statEssay.textContent = `${essayDone} / ${essayTotal}`;
    progressFill.style.width = `${totalAll ? (doneAll / totalAll) * 100 : 0}%`;

    if (doneAll === totalAll && totalAll > 0) {
      const pct = mcqTotal ? Math.round((mcqRight / mcqTotal) * 100) : 0;
      finishBanner.classList.remove("hidden");
      const msg = langMode === "ar"
        ? `عاش يا بطل! خلصت كل الـ MCQ (${mcqRight}/${mcqTotal} — ${pct}%) وكل الأسئلة المقالية! 💪`
        : `All done! MCQ: ${mcqRight}/${mcqTotal} (${pct}%) · Essays reviewed: ${essayDone}/${essayTotal} 💪`;
      finishBanner.innerHTML = `<h2>🎉 ${doneAll} / ${totalAll} Completed</h2><p>${msg}</p>`;
    } else {
      finishBanner.classList.add("hidden");
    }
  }

  function renderFormatBar() {
    formatBar.querySelectorAll(".fmt-btn").forEach((b) => {
      const f = b.dataset.fmt;
      b.classList.toggle("active", f === activeFormat);
      if (f === "all") b.textContent = langMode === "ar" ? `الكل (${ORIGINAL_CASES.length + ORIGINAL_ESSAYS.length})` : `All (${ORIGINAL_CASES.length + ORIGINAL_ESSAYS.length})`;
      if (f === "mcq") b.textContent = langMode === "ar" ? `اختياري MCQ (${ORIGINAL_CASES.length})` : `MCQ Only (${ORIGINAL_CASES.length})`;
      if (f === "essay") b.textContent = langMode === "ar" ? `مقالي Essay (${ORIGINAL_ESSAYS.length})` : `Essay Only (${ORIGINAL_ESSAYS.length})`;
    });
  }

  formatBar.querySelectorAll(".fmt-btn").forEach((b) => {
    b.addEventListener("click", () => {
      activeFormat = b.dataset.fmt;
      render();
    });
  });

  function renderFilters() {
    filterBar.classList.toggle("hidden", activeFormat === "essay");
    filterBar.innerHTML = TYPES.map((t) => {
      const label = langMode === "ar" ? t.ar : langMode === "en" ? t.en : `${t.en} · ${t.ar}`;
      return `<button class="pill ${activeType === t.key ? "active" : ""}" data-type="${esc(t.key)}">${esc(label)}</button>`;
    }).join("");

    filterBar.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeType = btn.dataset.type;
        render();
      });
    });
  }

  function buildEssayCard(q, idx) {
    const isRev = !!essayRevealed[q.id];
    const draft = essayDrafts[q.id] || "";
    const checks = essayChecks[q.id] || {};
    const checkedCount = (q.rubric || []).filter((_, ri) => checks[ri]).length;
    const diffCls = q.difficulty.toLowerCase();

    const titleHtml = langMode === "ar"
      ? `<h2 class="case-title ar-text">${esc(q.title_ar)}</h2>`
      : langMode === "en"
      ? `<h2 class="case-title">${esc(q.title)}</h2>`
      : `<h2 class="case-title">${esc(q.title)}</h2><div class="case-title-ar ar-text">${esc(q.title_ar)}</div>`;

    const rubricHtml = (q.rubric || [])
      .map((r, ri) => {
        const text = langMode === "ar"
          ? `<span class="ar-text">${esc(r.ar)}</span>`
          : langMode === "en"
          ? `<span>${esc(r.en)}</span>`
          : `<span>${esc(r.en)}</span><span class="ar-text" style="color:var(--text-muted);font-size:12px">${esc(r.ar)}</span>`;
        return `
          <label class="rubric-item">
            <input type="checkbox" data-essay-check="${q.id}" data-ridx="${ri}" ${checks[ri] ? "checked" : ""} />
            <span class="rubric-item-text">${text}</span>
          </label>`;
      })
      .join("");

    const answerBlock = isRev
      ? `
        <div class="model-answer-box">
          <div class="ma-label">${langMode === "ar" ? "✅ الإجابة النموذجية" : "✅ Model Answer"}</div>
          ${bilingual(q.model_answer.en, q.model_answer.ar)}
          <div class="rubric-box">
            <div class="rubric-title">
              <span>${langMode === "ar" ? "نقاط التصحيح (علم على اللي كتبته)" : "Self-Check Rubric"}</span>
              <span>${checkedCount} / ${q.rubric.length}</span>
            </div>
            ${rubricHtml}
          </div>
          <div class="trap-box">
            <span class="trap-label">${langMode === "ar" ? "⚠️ فخ الامتحان" : "⚠️ Exam Trap"}</span>
            ${bilingual(q.trap.en, q.trap.ar)}
          </div>
        </div>`
      : "";

    const placeholder = langMode === "ar"
      ? "اكتب إجابتك هنا عشان تختبر نفسك قبل ما تشوف الإجابة النموذجية..."
      : "Write your answer here to test yourself before revealing the model answer...";

    return `
      <article class="case-card ${isRev ? "answered-correct" : ""}" id="essay-${q.id}">
        <div class="case-top">
          <div class="badges">
            <span class="badge num">Essay #${idx + 1}</span>
            <span class="badge">${esc(q.lab)}</span>
            <span class="badge essay-badge">${langMode === "ar" ? "مقالي" : "Essay"}</span>
            <span class="badge pts-badge">${q.points} pts</span>
          </div>
          <span class="badge ${diffCls}">${esc(q.difficulty)}</span>
        </div>
        <div>${titleHtml}</div>
        <div class="scenario-box">${bilingual(q.scenario, q.scenario_ar)}</div>
        ${q.code ? renderCode(q.code, null, false) : ""}
        <div class="question-box">${bilingual(q.question, q.question_ar)}</div>
        <textarea class="essay-textarea" data-essay-input="${q.id}" placeholder="${placeholder}">${esc(draft)}</textarea>
        <div class="essay-actions">
          <button class="reveal-btn" data-essay-toggle="${q.id}">
            ${
              isRev
                ? (langMode === "ar" ? "إخفاء الإجابة النموذجية" : "Hide Model Answer")
                : (langMode === "ar" ? "👁 ورّيني الإجابة النموذجية" : "👁 Show Model Answer")
            }
          </button>
          <span class="saved-note">${draft.trim() ? (langMode === "ar" ? "تم الحفظ تلقائياً ✓" : "Auto-saved ✓") : ""}</span>
        </div>
        ${answerBlock}
      </article>`;
  }

  function renderCases() {
    let html = "";

    if (activeFormat === "all" || activeFormat === "mcq") {
      const filtered = activeType === "All" ? cases : cases.filter((c) => c.type === activeType);
      if (activeFormat === "all") {
        html += `<div class="section-divider-title">📝 ${langMode === "ar" ? "الأسئلة الاختيارية (MCQ)" : "Multiple Choice Questions (MCQ)"} — ${filtered.length}</div>`;
      }
      html += filtered
        .map((c) => {
          const picked = userAnswers[c.id];
          const isAnswered = picked !== undefined;
          const isCorrect = isAnswered && picked === c.answer;
          const cardCls = isAnswered ? (isCorrect ? "answered-correct" : "answered-wrong") : "";
          const diffCls = c.difficulty.toLowerCase();
          const typeLabel = langMode === "ar" ? c.type_ar : c.type;

          const titleHtml = langMode === "ar"
            ? `<h2 class="case-title ar-text">${esc(c.title_ar)}</h2>`
            : langMode === "en"
            ? `<h2 class="case-title">${esc(c.title)}</h2>`
            : `<h2 class="case-title">${esc(c.title)}</h2><div class="case-title-ar ar-text">${esc(c.title_ar)}</div>`;

          const optionsHtml = c.options
            .map((opt, oi) => {
              let cls = "";
              if (isAnswered) {
                if (oi === c.answer) cls = "correct";
                else if (oi === picked) cls = "wrong";
              }
              const optBody = langMode === "ar"
                ? `<span class="ar-text">${fmt(opt.ar)}</span>`
                : langMode === "en"
                ? `<span>${fmt(opt.en)}</span>`
                : `<span>${fmt(opt.en)}</span><span class="ar-text" style="color:var(--text-muted);font-size:12.5px">${fmt(opt.ar)}</span>`;
              return `
                <button class="opt-btn ${cls}" data-case="${c.id}" data-opt="${oi}" ${isAnswered ? "disabled" : ""}>
                  <span class="opt-letter">${LETTERS[oi]}</span>
                  <span class="opt-content">${optBody}</span>
                </button>`;
            })
            .join("");

          const fbHtml = isAnswered
            ? `
              <div class="feedback ${isCorrect ? "ok" : "bad"}">
                <div class="fb-status">
                  ${
                    isCorrect
                      ? (langMode === "ar" ? "✅ إجابة صح!" : "✅ Correct!")
                      : (langMode === "ar"
                          ? `❌ مش دي — الإجابة الصح هي ${LETTERS[c.answer]}`
                          : `❌ Not quite — correct answer is ${LETTERS[c.answer]}`)
                  }
                </div>
                ${bilingual(c.explanation.en, c.explanation.ar)}
                <div class="trap-box">
                  <span class="trap-label">${langMode === "ar" ? "⚠️ فخ الامتحان" : "⚠️ Exam Trap"}</span>
                  ${bilingual(c.trap.en, c.trap.ar)}
                </div>
              </div>`
            : "";

          return `
            <article class="case-card ${cardCls}" id="case-${c.id}">
              <div class="case-top">
                <div class="badges">
                  <span class="badge num">MCQ #${c.id}</span>
                  <span class="badge">${esc(c.lab)}</span>
                  <span class="badge type">${esc(typeLabel)}</span>
                </div>
                <span class="badge ${diffCls}">${esc(c.difficulty)}</span>
              </div>
              <div>${titleHtml}</div>
              <div class="scenario-box">${bilingual(c.scenario, c.scenario_ar)}</div>
              ${c.code ? renderCode(c.code, c.bugLine, isAnswered) : ""}
              <div class="question-box">${bilingual(c.question, c.question_ar)}</div>
              <div class="options-grid">${optionsHtml}</div>
              ${fbHtml}
            </article>`;
        })
        .join("");
    }

    if (activeFormat === "all" || activeFormat === "essay") {
      html += `<div class="section-divider-title">✍️ ${langMode === "ar" ? "الأسئلة المقالية (Essay Case Studies)" : "Essay Case Studies"} — ${ORIGINAL_ESSAYS.length}</div>`;
      html += ORIGINAL_ESSAYS.map((q, i) => buildEssayCard(q, i)).join("");
    }

    casesList.innerHTML = html;

    // MCQ handlers
    casesList.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = Number(btn.dataset.case);
        const oid = Number(btn.dataset.opt);
        if (userAnswers[cid] !== undefined) return;
        userAnswers[cid] = oid;
        try { localStorage.setItem("ml-cs-answers", JSON.stringify(userAnswers)); } catch {}
        render();
      });
    });

    // Essay auto-save textarea
    casesList.querySelectorAll("[data-essay-input]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const eid = ta.dataset.essayInput;
        essayDrafts[eid] = ta.value;
        try { localStorage.setItem("ml-cs-essays", JSON.stringify(essayDrafts)); } catch {}
        updateScoreboard();
      });
    });

    // Essay toggle model answer
    casesList.querySelectorAll("[data-essay-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const eid = btn.dataset.essayToggle;
        essayRevealed[eid] = !essayRevealed[eid];
        try { localStorage.setItem("ml-cs-revealed", JSON.stringify(essayRevealed)); } catch {}
        render();
      });
    });

    // Essay rubric checkboxes
    casesList.querySelectorAll("[data-essay-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const eid = cb.dataset.essayCheck;
        const ridx = cb.dataset.ridx;
        if (!essayChecks[eid]) essayChecks[eid] = {};
        essayChecks[eid][ridx] = cb.checked;
        try { localStorage.setItem("ml-cs-checks", JSON.stringify(essayChecks)); } catch {}
        render();
      });
    });
  }

  function renderCheatSheet() {
    const isAr = langMode === "ar";
    cheatBody.innerHTML = isAr
      ? `
      <div class="cheat-section">
        <h3 class="ar-text">1. إمتى تختار أنهي موديل؟</h3>
        <ul class="ar-text">
          <li><strong>توقع رقم من X واحد:</strong> <code>Simple Linear Regression</code></li>
          <li><strong>توقع رقم من أكتر من X:</strong> <code>Multiple Linear Regression</code></li>
          <li><strong>توقع رقم بعلاقة منحنية (Curve):</strong> <code>Polynomial Regression</code></li>
          <li><strong>حل Overfitting في Regression:</strong> <code>Ridge</code> (L2) أو <code>Lasso</code> (L1 — بيصفّر الأوزان الضعيفة)</li>
          <li><strong>تصنيف سريع Yes/No أو متعدد:</strong> <code>Logistic Regression</code></li>
          <li><strong>حدود فصل معقدة (بعد Scaling):</strong> <code>SVM</code></li>
          <li><strong>قواعد واضحة if/else تتشرح:</strong> <code>Decision Tree</code> (أعلى دقة → <code>Random Forest</code>)</li>
          <li><strong>نصوص وفلترة سبام:</strong> <code>CountVectorizer</code> + <code>MultinomialNB</code></li>
          <li><strong>من غير Labels (Clustering):</strong> <code>K-Means</code> (سريع ومدور) · <code>DBSCAN</code> (أشكال غريبة + Outliers <code>-1</code>) · <code>Hierarchical</code> (شجرة Dendrogram)</li>
        </ul>
      </div>
      <div class="cheat-section">
        <h3 class="ar-text">2. Scaling — مين محتاجه ومين لأ؟</h3>
        <ul class="ar-text">
          <li><strong>لازم Scaling:</strong> SVM، KNN، Ridge/Lasso، K-Means، DBSCAN</li>
          <li><strong>مش محتاج Scaling:</strong> Decision Tree، Random Forest، Naive Bayes</li>
          <li><strong>القاعدة الذهبية:</strong> <code>fit_transform</code> على Train، و <code>transform</code> بس على Test!</li>
          <li><strong>لو فيه Outliers كتير:</strong> استخدم <code>RobustScaler</code></li>
        </ul>
      </div>
      <div class="cheat-section">
        <h3 class="ar-text">3. مقاييس التقييم (Metrics)</h3>
        <ul class="ar-text">
          <li><strong>Regression:</strong> <code>MAE</code>, <code>MSE</code>, <code>RMSE</code> (الأقل أحسن) · <code>R²</code> (الأقرب لـ 1 أحسن)</li>
          <li><strong>Classification:</strong> <code>Accuracy</code> (لو الداتا متوازنة) · <code>Recall</code> (أمراض/نصب) · <code>Precision</code> (سبام) · <code>F1</code></li>
          <li><strong>Clustering:</strong> <code>Inertia / Elbow</code> و <code>Silhouette Score</code> (من -1 لـ +1)</li>
        </ul>
      </div>
      <div class="cheat-section">
        <h3 class="ar-text">4. أشهر أفخاخ الامتحان</h3>
        <ul class="ar-text">
          <li><strong>Train عالي + Test ضعيف</strong> = Overfitting | <strong>الاتنين ضعاف</strong> = Underfitting</li>
          <li><strong>SVM/Logistic:</strong> زيادة <code>C</code> = موديل أعقد (Overfitting) | <strong>Ridge/Lasso:</strong> زيادة <code>alpha</code> = موديل أبسط</li>
          <li><strong>KNN:</strong> <code>K=1</code> = Overfitting | <code>K</code> ضخمة = Underfitting</li>
          <li><strong>GridSearchCV:</strong> عدد التدريبات = حاصل ضرب أطوال القوائم × <code>cv</code></li>
        </ul>
      </div>`
      : `
      <div class="cheat-section">
        <h3>1. Which Model Should I Pick?</h3>
        <ul>
          <li><strong>Continuous number (1 feature):</strong> <code>Simple Linear Regression</code></li>
          <li><strong>Continuous number (2+ features):</strong> <code>Multiple Linear Regression</code></li>
          <li><strong>Curved relationship:</strong> <code>Polynomial Regression</code></li>
          <li><strong>Overfit linear model:</strong> <code>Ridge</code> (L2) or <code>Lasso</code> (L1 — zeros weak features)</li>
          <li><strong>Fast baseline classifier:</strong> <code>Logistic Regression</code></li>
          <li><strong>Complex boundaries (scaled):</strong> <code>SVM</code> (<code>kernel='rbf'</code>)</li>
          <li><strong>Readable if/else rules:</strong> <code>Decision Tree</code> (max accuracy → <code>Random Forest</code>)</li>
          <li><strong>Text / Spam filtering:</strong> <code>CountVectorizer</code> + <code>MultinomialNB</code></li>
          <li><strong>Unlabeled data (Clustering):</strong> <code>K-Means</code> (fast/round) · <code>DBSCAN</code> (shapes + <code>-1</code> outliers) · <code>Hierarchical</code> (dendrogram tree)</li>
        </ul>
      </div>
      <div class="cheat-section">
        <h3>2. Scaling Rules</h3>
        <ul>
          <li><strong>NEED scaling:</strong> SVM, KNN, Ridge/Lasso, K-Means, DBSCAN</li>
          <li><strong>NO scaling needed:</strong> Decision Tree, Random Forest, Naive Bayes</li>
          <li><strong>Golden rule:</strong> <code>fit_transform(X_train)</code>, only <code>transform(X_test)</code>!</li>
          <li><strong>Heavy outliers:</strong> use <code>RobustScaler</code> (median &amp; IQR)</li>
        </ul>
      </div>
      <div class="cheat-section">
        <h3>3. Metrics &amp; Exam Traps</h3>
        <ul>
          <li><strong>Regression:</strong> <code>MAE</code>, <code>MSE</code>, <code>RMSE</code> (lower = better), <code>R²</code> (closer to 1 = better)</li>
          <li><strong>Classification:</strong> <code>Accuracy</code> (balanced) · <code>Recall</code> (medical/fraud) · <code>Precision</code> (spam) · <code>F1</code></li>
          <li><strong>Clustering:</strong> <code>Elbow / Inertia</code> &amp; <code>Silhouette Score</code> (-1 to +1)</li>
          <li><strong>Big <code>C</code> (SVM)</strong> = more complex; <strong>Big <code>alpha</code> (Ridge/Lasso)</strong> = simpler!</li>
          <li><strong><code>GridSearchCV</code> fits</strong> = product of param list lengths × <code>cv</code></li>
        </ul>
      </div>`;
  }

  function render() {
    updateScoreboard();
    renderFormatBar();
    renderFilters();
    renderCases();
  }

  shuffleBtn.addEventListener("click", () => {
    cases = [...ORIGINAL_CASES].sort(() => Math.random() - 0.5);
    render();
  });

  resetBtn.addEventListener("click", () => {
    userAnswers = {};
    essayDrafts = {};
    essayRevealed = {};
    essayChecks = {};
    cases = [...ORIGINAL_CASES];
    try {
      localStorage.removeItem("ml-cs-answers");
      localStorage.removeItem("ml-cs-essays");
      localStorage.removeItem("ml-cs-revealed");
      localStorage.removeItem("ml-cs-checks");
    } catch {}
    render();
  });

  cheatBtn.addEventListener("click", () => {
    renderCheatSheet();
    cheatModal.classList.remove("hidden");
  });
  closeCheatBtn.addEventListener("click", () => cheatModal.classList.add("hidden"));
  cheatModal.addEventListener("click", (e) => {
    if (e.target === cheatModal) cheatModal.classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cheatModal.classList.add("hidden");
  });

  syncLang();
  renderCheatSheet();
  render();
})();
