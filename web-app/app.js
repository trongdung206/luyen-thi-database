/* ============================================
   DB STUDY - Application Logic
   ============================================ */

(function () {
  'use strict';

  // ============================================
  // State Management
  // ============================================
  const state = {
    currentSlide: null,
    currentTab: 'theory',
    quizMode: 'practice', // 'practice' or 'exam'
    currentQuestionIndex: 0,
    filteredQuestions: [],
    answers: {},        // { questionId: selectedOption(s) }
    revealed: {},       // { questionId: true }
    score: { correct: 0, wrong: 0 },
    examTimer: null,
    examSeconds: 0,
    progress: {},       // { slideId: { completed: Set of questionIds } }
    bookmarks: {},      // { slideId: Set of questionIds }
    isDarkMode: false,
  };

  // ============================================
  // DOM Elements
  // ============================================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const els = {
    loadingScreen: $('#loading-screen'),
    app: $('#app'),
    sidebar: $('#sidebar'),
    sidebarOverlay: $('#sidebar-overlay'),
    sidebarClose: $('#sidebar-close'),
    menuToggle: $('#menu-toggle'),
    slideList: $('#slide-list'),
    totalProgress: $('#total-progress'),
    totalQuestions: $('#total-questions'),
    currentSlideTitle: $('#current-slide-title'),
    currentSlideBadge: $('#current-slide-badge'),
    welcomeScreen: $('#welcome-screen'),
    contentArea: $('#content-area'),
    theoryContent: $('#theory-content'),
    essayContent: $('#essay-content'),
    quizCount: $('#quiz-count'),
    quizProgressFill: $('#quiz-progress-fill'),
    quizCounter: $('#quiz-counter'),
    quizScore: $('#quiz-score'),
    quizQuestionArea: $('#quiz-question-area'),
    btnPrev: $('#btn-prev'),
    btnNext: $('#btn-next'),
    quizPractice: $('#quiz-practice'),
    quizExam: $('#quiz-exam'),
    quizResults: $('#quiz-results'),
    examTimer: $('#exam-timer'),
    examQuestions: $('#exam-questions'),
    btnSubmitExam: $('#btn-submit-exam'),
    btnReview: $('#btn-review'),
    btnRetry: $('#btn-retry'),
    btnReset: $('#btn-reset'),
    btnDarkMode: $('#btn-dark-mode'),
    quizLevel: $('#quiz-level'),
    modePractice: $('#mode-practice'),
    modeExam: $('#mode-exam'),
    resultsCircleFill: $('#results-circle-fill'),
    resultsPercent: $('#results-percent'),
    resultsMessage: $('#results-message'),
    resultsCorrect: $('#results-correct'),
    resultsWrong: $('#results-wrong'),
    resultsSkipped: $('#results-skipped'),
  };

  // ============================================
  // Initialization
  // ============================================
  function init() {
    loadState();
    renderSidebar();
    updateStats();
    bindEvents();

    // Simulate loading
    setTimeout(() => {
      els.loadingScreen.classList.add('fade-out');
      els.app.classList.remove('hidden');
      setTimeout(() => els.loadingScreen.style.display = 'none', 500);
    }, 800);
  }

  // ============================================
  // State Persistence
  // ============================================
  function loadState() {
    try {
      const saved = localStorage.getItem('db-study-state');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.progress) {
          state.progress = {};
          for (const [key, val] of Object.entries(parsed.progress)) {
            state.progress[key] = { completed: new Set(val.completed || []) };
          }
        }
        if (parsed.bookmarks) {
          state.bookmarks = {};
          for (const [key, val] of Object.entries(parsed.bookmarks)) {
            state.bookmarks[key] = new Set(val || []);
          }
        }
        if (parsed.isDarkMode !== undefined) {
          state.isDarkMode = parsed.isDarkMode;
        }
      }
    } catch (e) { /* ignore */ }

    if (!state.isDarkMode) {
      document.body.classList.add('light-theme');
    }
  }

  function saveState() {
    try {
      const toSave = {
        isDarkMode: state.isDarkMode,
        progress: {},
        bookmarks: {},
      };
      for (const [key, val] of Object.entries(state.progress)) {
        toSave.progress[key] = { completed: Array.from(val.completed || []) };
      }
      for (const [key, val] of Object.entries(state.bookmarks)) {
        toSave.bookmarks[key] = Array.from(val || []);
      }
      localStorage.setItem('db-study-state', JSON.stringify(toSave));
    } catch (e) { /* ignore */ }
  }

  // ============================================
  // Simple Markdown Renderer
  // ============================================
  function renderMarkdown(md) {
    if (!md) return '<p style="color: var(--text-tertiary); text-align:center; padding: 40px;">Nội dung đang được biên soạn...</p>';

    let html = md
      // Escape HTML
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // Restore some safe HTML
      .replace(/&lt;br&gt;/g, '<br>')
      .replace(/&lt;br\/&gt;/g, '<br>')
      // Headers
      .replace(/^#### (.*$)/gm, '<h4>$1</h4>')
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      // Bold and Italic
      .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Inline code
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Horizontal rule
      .replace(/^---+$/gm, '<hr>')
      // Blockquotes
      .replace(/^&gt;\s*(.*$)/gm, '<blockquote><p>$1</p></blockquote>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');

    // Process tables
    html = processMarkdownTables(html);

    // Process lists and paragraphs
    html = processListsAndParagraphs(html);

    return html;
  }

  function processMarkdownTables(html) {
    const lines = html.split('\n');
    let result = [];
    let inTable = false;
    let tableRows = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('|') && line.endsWith('|')) {
        if (!inTable) {
          inTable = true;
          tableRows = [];
        }
        // Skip separator rows
        if (line.match(/^\|[\s\-:]+\|$/)) continue;
        tableRows.push(line);
      } else {
        if (inTable) {
          result.push(buildTable(tableRows));
          inTable = false;
          tableRows = [];
        }
        result.push(lines[i]);
      }
    }
    if (inTable) result.push(buildTable(tableRows));
    return result.join('\n');
  }

  function buildTable(rows) {
    if (rows.length === 0) return '';
    let html = '<table>';
    rows.forEach((row, idx) => {
      const cells = row.split('|').filter(c => c.trim() !== '');
      const tag = idx === 0 ? 'th' : 'td';
      html += '<tr>';
      cells.forEach(cell => {
        html += `<${tag}>${cell.trim()}</${tag}>`;
      });
      html += '</tr>';
    });
    html += '</table>';
    return html;
  }

  function processListsAndParagraphs(html) {
    const lines = html.split('\n');
    let result = [];
    let inList = false;
    let listType = '';

    for (const line of lines) {
      const trimmed = line.trim();

      // HTML tags pass through
      if (trimmed.startsWith('<h') || trimmed.startsWith('<hr') ||
        trimmed.startsWith('<table') || trimmed.startsWith('<blockquote') ||
        trimmed.startsWith('</')) {
        if (inList) { result.push(`</${listType}>`); inList = false; }
        result.push(line);
        continue;
      }

      // Unordered list
      const ulMatch = trimmed.match(/^[\*\-]\s+(.*)/);
      if (ulMatch) {
        if (!inList || listType !== 'ul') {
          if (inList) result.push(`</${listType}>`);
          result.push('<ul>');
          inList = true;
          listType = 'ul';
        }
        result.push(`<li>${ulMatch[1]}</li>`);
        continue;
      }

      // Ordered list
      const olMatch = trimmed.match(/^\d+\.\s+(.*)/);
      if (olMatch) {
        if (!inList || listType !== 'ol') {
          if (inList) result.push(`</${listType}>`);
          result.push('<ol>');
          inList = true;
          listType = 'ol';
        }
        result.push(`<li>${olMatch[1]}</li>`);
        continue;
      }

      // Close list if needed
      if (inList && trimmed === '') {
        result.push(`</${listType}>`);
        inList = false;
      }

      // Paragraph
      if (trimmed && !trimmed.startsWith('<')) {
        result.push(`<p>${trimmed}</p>`);
      } else if (trimmed) {
        result.push(line);
      }
    }

    if (inList) result.push(`</${listType}>`);
    return result.join('\n');
  }

  // ============================================
  // Sidebar Rendering
  // ============================================
  function renderSidebar() {
    els.slideList.innerHTML = '';
    APP_DATA.forEach((slide) => {
      const li = document.createElement('li');
      li.className = 'slide-item';
      li.dataset.slideId = slide.id;

      const progress = getSlideProgress(slide.id, slide.questions.length);

      li.innerHTML = `
        <a data-slide="${slide.id}">
          <span class="slide-num">${String(slide.id).padStart(2, '0')}</span>
          <span class="slide-name" title="${slide.name}">${slide.name}</span>
          <span class="slide-progress">
            <span class="slide-progress-fill" style="width: ${progress}%"></span>
          </span>
        </a>
      `;

      if (progress >= 100) li.classList.add('completed');
      els.slideList.appendChild(li);
    });
  }

  function getSlideProgress(slideId, totalQuestions) {
    if (!totalQuestions || totalQuestions === 0) return 0;
    const prog = state.progress[slideId];
    if (!prog) return 0;
    return Math.round((prog.completed.size / totalQuestions) * 100);
  }

  function updateStats() {
    const totalQ = APP_DATA.reduce((sum, s) => sum + s.questions.length, 0);
    els.totalQuestions.textContent = totalQ;

    let totalCompleted = 0;
    let totalPossible = 0;
    APP_DATA.forEach(s => {
      if (s.questions.length > 0) {
        totalPossible += s.questions.length;
        const prog = state.progress[s.id];
        if (prog) totalCompleted += prog.completed.size;
      }
    });

    const pct = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;
    els.totalProgress.textContent = pct + '%';
  }

  // ============================================
  // Slide Selection
  // ============================================
  function selectSlide(slideId) {
    const slide = APP_DATA.find(s => s.id === slideId);
    if (!slide) return;

    state.currentSlide = slide;
    state.currentQuestionIndex = 0;
    state.answers = {};
    state.revealed = {};
    state.score = { correct: 0, wrong: 0 };

    // Update sidebar active state
    $$('.slide-item').forEach(item => item.classList.remove('active'));
    const activeItem = $(`.slide-item[data-slide-id="${slideId}"]`);
    if (activeItem) activeItem.classList.add('active');

    // Update topbar
    els.currentSlideTitle.textContent = `Chương ${slideId}: ${slide.name}`;
    els.currentSlideBadge.textContent = `${slide.questions.length} câu trắc nghiệm`;

    // Show content area
    els.welcomeScreen.style.display = 'none';
    els.contentArea.classList.remove('hidden');

    // Render Theory
    els.theoryContent.innerHTML = renderMarkdown(slide.summary);

    // Render Essay
    els.essayContent.innerHTML = renderMarkdown(slide.essays);

    // Setup Quiz
    els.quizCount.textContent = slide.questions.length;
    filterQuestions();

    // Switch to theory tab by default
    switchTab('theory');

    // Close mobile sidebar
    closeSidebar();
  }

  // ============================================
  // Tab Management
  // ============================================
  function switchTab(tabName) {
    state.currentTab = tabName;

    $$('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    $$('.tab-content').forEach(content => {
      content.classList.remove('active');
    });

    const tabContent = $(`#tab-${tabName}`);
    if (tabContent) tabContent.classList.add('active');
  }

  // ============================================
  // Quiz Logic
  // ============================================
  function filterQuestions() {
    if (!state.currentSlide) return;

    const level = els.quizLevel.value;
    let questions = [...state.currentSlide.questions];

    if (level === 'bookmarked') {
      const bmarks = state.bookmarks[state.currentSlide.id] || new Set();
      questions = questions.filter(q => bmarks.has(q.id));
    } else if (level !== 'all') {
      const lvl = parseInt(level);
      const start = (lvl - 1) * 50 + 1;
      const end = lvl * 50;
      questions = questions.filter(q => q.id >= start && q.id <= end);
    }

    state.filteredQuestions = questions;
    state.currentQuestionIndex = 0;
    state.answers = {};
    state.revealed = {};
    state.score = { correct: 0, wrong: 0 };

    if (state.quizMode === 'practice') {
      renderPracticeQuestion();
    } else {
      renderExamMode();
    }
  }

  function renderPracticeQuestion() {
    const questions = state.filteredQuestions;
    if (questions.length === 0) {
      const isBmarkFilter = els.quizLevel.value === 'bookmarked';
      const msg = isBmarkFilter 
        ? 'Bạn chưa đánh dấu câu hỏi nào trong chương này. Hãy bấm vào biểu tượng bookmark ở góc mỗi câu hỏi để lưu lại ôn tập sau!'
        : 'Chưa có câu hỏi cho chương này.';
      els.quizQuestionArea.innerHTML = `
        <div style="text-align:center; padding:60px 20px; color:var(--text-tertiary);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom:12px;">
            ${isBmarkFilter 
              ? '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>'
              : '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
            }
          </svg>
          <p style="margin-top: 10px; font-size: 0.95rem; max-width: 400px; margin-left: auto; margin-right: auto; line-height: 1.5;">${msg}</p>
        </div>
      `;
      return;
    }

    const idx = state.currentQuestionIndex;
    const q = questions[idx];

    // Update progress bar
    els.quizProgressFill.style.width = `${((idx + 1) / questions.length) * 100}%`;
    els.quizCounter.textContent = `Câu ${idx + 1}/${questions.length}`;
    els.quizScore.textContent = `✅ ${state.score.correct} | ❌ ${state.score.wrong}`;

    // Navigation buttons
    els.btnPrev.disabled = idx === 0;
    els.btnNext.textContent = idx === questions.length - 1 ? '📊 Kết quả' : 'Tiếp →';

    const isRevealed = state.revealed[q.id];
    const userAnswer = state.answers[q.id];
    const isMultiple = q.isMultiple;
    const isFill = q.isFill;
    const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];

    const isBookmarked = state.bookmarks[state.currentSlide.id] && state.bookmarks[state.currentSlide.id].has(q.id);
    let bookmarkHtml = `
      <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" data-qid="${q.id}" title="${isBookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu ôn tập'}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isBookmarked ? 'var(--accent-amber)' : 'none'}" stroke="${isBookmarked ? 'var(--accent-amber)' : 'currentColor'}" stroke-width="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
      </button>
    `;

    let badgeHtml = '';
    if (isFill) {
      badgeHtml = '<span class="question-badge badge-fill">Điền vào chỗ trống</span>';
    } else if (isMultiple) {
      badgeHtml = '<span class="question-badge badge-multiple">Chọn nhiều đáp án</span>';
    } else {
      badgeHtml = '<span class="question-badge badge-single">Chọn 1 đáp án</span>';
    }

    let optionsHtml = '';
    if (isFill) {
      if (isRevealed) {
        optionsHtml = `
          <div class="fill-answer-area revealed">
            <div class="fill-user-answer">Câu trả lời của bạn: <strong style="color: var(--text-accent);">${escapeHtml(userAnswer || '(Trống)')}</strong></div>
            <div class="fill-correct-answer">Đáp án đúng: <strong>${escapeHtml(q.answer)}</strong></div>
          </div>
        `;
      } else {
        optionsHtml = `
          <div class="fill-answer-area">
            <input type="text" id="fill-input-${q.id}" class="fill-input" data-qid="${q.id}" placeholder="Nhập câu trả lời của bạn..." value="${escapeHtml(userAnswer || '')}">
            <button class="btn btn-primary btn-check-fill" data-qid="${q.id}">Kiểm tra</button>
          </div>
        `;
      }
    } else {
      optionsHtml = `<div class="options-list">` + q.options.map(opt => {
        let classes = 'option-item';
        if (isRevealed) {
          classes += ' disabled';
          if (correctAnswers.includes(opt.label)) classes += ' correct';
          if (userAnswer) {
            const userArr = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
            if (userArr.includes(opt.label) && !correctAnswers.includes(opt.label)) {
              classes += ' wrong';
            }
          }
        } else {
          if (userAnswer) {
            const userArr = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
            if (userArr.includes(opt.label)) classes += ' selected';
          }
        }

        return `
          <div class="${classes}" data-option="${opt.label}" data-qid="${q.id}">
            <span class="option-label">${opt.label}</span>
            <span class="option-text">${escapeHtml(opt.text)}</span>
          </div>
        `;
      }).join('') + `</div>`;
    }

    let explanationHtml = '';
    if (isRevealed && q.explanation) {
      explanationHtml = `
        <div class="explanation">
          <div class="explanation-title">💡 Giải thích</div>
          <div class="explanation-text">${escapeHtml(q.explanation)}</div>
        </div>
      `;
    }

    els.quizQuestionArea.innerHTML = `
      <div class="question-card">
        <div class="question-card-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          ${badgeHtml}
          ${bookmarkHtml}
        </div>
        <div class="question-text">${escapeHtml(q.question)}</div>
        ${optionsHtml}
        ${explanationHtml}
      </div>
    `;
  }

  function handleFillSubmit(qid, value) {
    const q = state.filteredQuestions.find(q => q.id === qid);
    if (!q || state.revealed[qid]) return;

    state.answers[qid] = value;
    state.revealed[qid] = true;

    const normalizedUser = value.toLowerCase().trim().replace(/\s+/g, ' ');
    const normalizedCorrect = q.answer.toLowerCase().trim().replace(/\s+/g, ' ');

    const isCorrect = normalizedUser === normalizedCorrect || 
                     (normalizedCorrect.includes(normalizedUser) && normalizedUser.length >= 3);

    if (isCorrect) {
      state.score.correct++;
    } else {
      state.score.wrong++;
    }

    if (!state.progress[state.currentSlide.id]) {
      state.progress[state.currentSlide.id] = { completed: new Set() };
    }
    state.progress[state.currentSlide.id].completed.add(qid);
    saveState();
    updateStats();
    updateSidebarProgress();

    renderPracticeQuestion();
  }

  function toggleBookmark(qid) {
    if (!state.currentSlide) return;
    const slideId = state.currentSlide.id;

    if (!state.bookmarks[slideId]) {
      state.bookmarks[slideId] = new Set();
    }

    const bmarks = state.bookmarks[slideId];
    if (bmarks.has(qid)) {
      bmarks.delete(qid);
    } else {
      bmarks.add(qid);
    }

    saveState();
    renderPracticeQuestion();
  }

  function handleOptionClick(optionEl) {
    const qid = parseInt(optionEl.dataset.qid);
    const option = optionEl.dataset.option;
    const q = state.filteredQuestions.find(q => q.id === qid);
    if (!q || state.revealed[qid]) return;

    if (q.isMultiple) {
      // Toggle multi-select
      let current = state.answers[qid] || [];
      if (!Array.isArray(current)) current = [current];
      const idx = current.indexOf(option);
      if (idx > -1) {
        current.splice(idx, 1);
      } else {
        current.push(option);
      }
      state.answers[qid] = current;
    } else {
      // Single select - auto reveal
      state.answers[qid] = option;
      revealAnswer(qid);
      return;
    }

    renderPracticeQuestion();
  }

  function revealAnswer(qid) {
    const q = state.filteredQuestions.find(q => q.id === qid);
    if (!q || state.revealed[qid]) return;

    state.revealed[qid] = true;
    const userAnswer = state.answers[qid];
    const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];

    let isCorrect = false;
    if (q.isMultiple) {
      const userArr = Array.isArray(userAnswer) ? [...userAnswer].sort() : [];
      isCorrect = JSON.stringify(userArr) === JSON.stringify([...correctAnswers].sort());
    } else {
      isCorrect = userAnswer === correctAnswers[0];
    }

    if (isCorrect) {
      state.score.correct++;
    } else {
      state.score.wrong++;
    }

    // Track progress
    if (!state.progress[state.currentSlide.id]) {
      state.progress[state.currentSlide.id] = { completed: new Set() };
    }
    state.progress[state.currentSlide.id].completed.add(qid);
    saveState();
    updateStats();
    updateSidebarProgress();

    renderPracticeQuestion();
  }

  function updateSidebarProgress() {
    if (!state.currentSlide) return;
    const slideId = state.currentSlide.id;
    const total = state.currentSlide.questions.length;
    const progress = getSlideProgress(slideId, total);

    const item = $(`.slide-item[data-slide-id="${slideId}"]`);
    if (item) {
      const fill = item.querySelector('.slide-progress-fill');
      if (fill) fill.style.width = `${progress}%`;
      item.classList.toggle('completed', progress >= 100);
    }
  }

  function nextQuestion() {
    const q = state.filteredQuestions[state.currentQuestionIndex];

    // If not revealed yet in multi-select, reveal first
    if (q && !state.revealed[q.id] && q.isMultiple && state.answers[q.id]) {
      revealAnswer(q.id);
      return;
    }

    if (state.currentQuestionIndex < state.filteredQuestions.length - 1) {
      state.currentQuestionIndex++;
      renderPracticeQuestion();
    } else {
      showResults();
    }
  }

  function prevQuestion() {
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex--;
      renderPracticeQuestion();
    }
  }

  // ============================================
  // Exam Mode
  // ============================================
  function renderExamMode() {
    els.quizPractice.classList.add('hidden');
    els.quizResults.classList.add('hidden');
    els.quizExam.classList.remove('hidden');

    const questions = state.filteredQuestions;
    if (questions.length === 0) {
      els.examQuestions.innerHTML = '<p style="text-align:center; padding:40px; color:var(--text-tertiary);">Chưa có câu hỏi.</p>';
      return;
    }

    state.answers = {};
    state.examSeconds = 0;
    startExamTimer();

    let html = '';
    questions.forEach((q, idx) => {
      const isMultiple = q.isMultiple;
      const isFill = q.isFill;
      
      let badge = '';
      if (isFill) {
        badge = '<span class="question-badge badge-fill">Điền vào chỗ trống</span>';
      } else if (isMultiple) {
        badge = '<span class="question-badge badge-multiple">Chọn nhiều</span>';
      }

      let optionsHtml = '';
      if (isFill) {
        optionsHtml = `
          <div class="exam-fill-area" style="margin-top: 10px;">
            <input type="text" class="fill-input exam-fill-input" data-qid="${q.id}" placeholder="Nhập câu trả lời của bạn..." value="${escapeHtml(state.answers[q.id] || '')}">
          </div>
        `;
      } else {
        optionsHtml = `
          <div class="options-list">
            ${q.options.map(opt => {
              const userAnswer = state.answers[q.id];
              let classes = 'option-item exam-option';
              if (userAnswer) {
                const userArr = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
                if (userArr.includes(opt.label)) classes += ' selected';
              }
              return `
                <div class="${classes}" data-option="${opt.label}" data-qid="${q.id}" data-multiple="${isMultiple}">
                  <span class="option-label">${opt.label}</span>
                  <span class="option-text">${escapeHtml(opt.text)}</span>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      html += `
        <div class="exam-question" id="exam-q-${q.id}" style="margin-bottom: 30px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
          <div class="question-text">
            <strong>Câu ${idx + 1}.</strong> ${escapeHtml(q.question)}
            ${badge}
          </div>
          ${optionsHtml}
        </div>
      `;
    });

    els.examQuestions.innerHTML = html;
  }

  function handleExamOptionClick(optionEl) {
    const qid = parseInt(optionEl.dataset.qid);
    const option = optionEl.dataset.option;
    const isMultiple = optionEl.dataset.multiple === 'true';

    if (isMultiple) {
      let current = state.answers[qid] || [];
      if (!Array.isArray(current)) current = [current];
      const idx = current.indexOf(option);
      if (idx > -1) current.splice(idx, 1);
      else current.push(option);
      state.answers[qid] = current;

      // Update UI
      const container = $(`#exam-q-${qid}`);
      container.querySelectorAll('.exam-option').forEach(el => {
        const isSelected = current.includes(el.dataset.option);
        el.classList.toggle('selected', isSelected);
      });
    } else {
      state.answers[qid] = option;

      // Update UI
      const container = $(`#exam-q-${qid}`);
      container.querySelectorAll('.exam-option').forEach(el => {
        el.classList.toggle('selected', el.dataset.option === option);
      });
    }
  }

  function startExamTimer() {
    if (state.examTimer) clearInterval(state.examTimer);
    state.examTimer = setInterval(() => {
      state.examSeconds++;
      const min = Math.floor(state.examSeconds / 60).toString().padStart(2, '0');
      const sec = (state.examSeconds % 60).toString().padStart(2, '0');
      els.examTimer.textContent = `⏱️ ${min}:${sec}`;
    }, 1000);
  }

  function submitExam() {
    if (state.examTimer) clearInterval(state.examTimer);

    let correct = 0, wrong = 0, skipped = 0;

    state.filteredQuestions.forEach(q => {
      const userAnswer = state.answers[q.id];
      const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];

      if (!userAnswer || (typeof userAnswer === 'string' && userAnswer.trim() === '') || (Array.isArray(userAnswer) && userAnswer.length === 0)) {
        skipped++;
        return;
      }

      let isCorrect = false;
      if (q.isFill) {
        const normalizedUser = userAnswer.toLowerCase().trim().replace(/\s+/g, ' ');
        const normalizedCorrect = q.answer.toLowerCase().trim().replace(/\s+/g, ' ');
        isCorrect = normalizedUser === normalizedCorrect || 
                    (normalizedCorrect.includes(normalizedUser) && normalizedUser.length >= 3);
      } else if (q.isMultiple) {
        const userArr = Array.isArray(userAnswer) ? [...userAnswer].sort() : [];
        isCorrect = JSON.stringify(userArr) === JSON.stringify([...correctAnswers].sort());
      } else {
        isCorrect = userAnswer === correctAnswers[0];
      }

      if (isCorrect) correct++;
      else wrong++;

      // Track progress
      if (!state.progress[state.currentSlide.id]) {
        state.progress[state.currentSlide.id] = { completed: new Set() };
      }
      state.progress[state.currentSlide.id].completed.add(q.id);
    });

    state.score = { correct, wrong };
    saveState();
    updateStats();
    updateSidebarProgress();

    showResults(skipped);
  }

  // ============================================
  // Results
  // ============================================
  function showResults(skipped = 0) {
    els.quizPractice.classList.add('hidden');
    els.quizExam.classList.add('hidden');
    els.quizResults.classList.remove('hidden');

    const total = state.filteredQuestions.length;
    const correct = state.score.correct;
    const wrong = state.score.wrong;
    if (state.quizMode === 'practice') {
      skipped = total - correct - wrong;
    }
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Animate circle
    const circumference = 2 * Math.PI * 54; // r=54
    const offset = circumference - (pct / 100) * circumference;
    els.resultsCircleFill.style.transition = 'stroke-dashoffset 1s ease-out';
    setTimeout(() => {
      els.resultsCircleFill.style.strokeDashoffset = offset;
    }, 100);

    els.resultsPercent.textContent = pct + '%';
    els.resultsCorrect.textContent = correct;
    els.resultsWrong.textContent = wrong;
    els.resultsSkipped.textContent = skipped;

    // Message based on score
    if (pct >= 90) {
      els.resultsMessage.textContent = '🎉 Xuất sắc! Bạn đã nắm vững kiến thức!';
    } else if (pct >= 70) {
      els.resultsMessage.textContent = '👍 Tốt! Cần ôn thêm một chút nữa.';
    } else if (pct >= 50) {
      els.resultsMessage.textContent = '💪 Cố gắng thêm! Hãy xem lại lý thuyết.';
    } else {
      els.resultsMessage.textContent = '📖 Cần ôn tập lại kỹ hơn!';
    }
  }

  function retryQuiz() {
    els.quizResults.classList.add('hidden');
    state.answers = {};
    state.revealed = {};
    state.score = { correct: 0, wrong: 0 };
    state.currentQuestionIndex = 0;

    // Reset circle
    els.resultsCircleFill.style.transition = 'none';
    els.resultsCircleFill.style.strokeDashoffset = 339.29;

    if (state.quizMode === 'practice') {
      els.quizPractice.classList.remove('hidden');
      renderPracticeQuestion();
    } else {
      renderExamMode();
    }
  }

  function reviewAnswers() {
    // Switch to practice mode to review
    state.quizMode = 'practice';
    els.modePractice.classList.add('active');
    els.modeExam.classList.remove('active');
    els.quizResults.classList.add('hidden');

    // Mark all as revealed for review
    state.filteredQuestions.forEach(q => {
      state.revealed[q.id] = true;
    });
    state.currentQuestionIndex = 0;
    els.quizPractice.classList.remove('hidden');
    renderPracticeQuestion();
  }

  // ============================================
  // Quiz Mode Switching
  // ============================================
  function switchQuizMode(mode) {
    state.quizMode = mode;
    els.modePractice.classList.toggle('active', mode === 'practice');
    els.modeExam.classList.toggle('active', mode === 'exam');

    state.answers = {};
    state.revealed = {};
    state.score = { correct: 0, wrong: 0 };
    state.currentQuestionIndex = 0;

    // Reset circle
    els.resultsCircleFill.style.transition = 'none';
    els.resultsCircleFill.style.strokeDashoffset = 339.29;

    els.quizResults.classList.add('hidden');

    if (mode === 'practice') {
      els.quizExam.classList.add('hidden');
      els.quizPractice.classList.remove('hidden');
      renderPracticeQuestion();
    } else {
      els.quizPractice.classList.add('hidden');
      renderExamMode();
    }
  }

  // ============================================
  // Theme Toggle
  // ============================================
  function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;
    document.body.classList.toggle('light-theme', !state.isDarkMode);
    saveState();
  }

  // ============================================
  // Reset Progress
  // ============================================
  function resetProgress() {
    if (!confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ? Hành động này không thể hoàn tác.')) return;
    state.progress = {};
    state.bookmarks = {};
    saveState();
    renderSidebar();
    updateStats();
  }

  // ============================================
  // Sidebar Mobile
  // ============================================
  function openSidebar() {
    els.sidebar.classList.add('open');
    els.sidebarOverlay.classList.add('active');
  }

  function closeSidebar() {
    els.sidebar.classList.remove('open');
    els.sidebarOverlay.classList.remove('active');
  }

  // ============================================
  // Utility
  // ============================================
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ============================================
  // Event Bindings
  // ============================================
  function bindEvents() {
    // Sidebar navigation
    els.slideList.addEventListener('click', (e) => {
      const link = e.target.closest('[data-slide]');
      if (link) selectSlide(parseInt(link.dataset.slide));
    });

    // Tab switching
    $$('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Quiz option / check-fill / bookmark click (practice mode)
    els.quizQuestionArea.addEventListener('click', (e) => {
      const bookmarkBtn = e.target.closest('.bookmark-btn');
      if (bookmarkBtn) {
        const qid = parseInt(bookmarkBtn.dataset.qid);
        toggleBookmark(qid);
        return;
      }

      const option = e.target.closest('.option-item:not(.disabled)');
      if (option) {
        handleOptionClick(option);
        return;
      }

      const checkBtn = e.target.closest('.btn-check-fill');
      if (checkBtn) {
        const qid = parseInt(checkBtn.dataset.qid);
        const inputVal = $(`#fill-input-${qid}`).value.trim();
        handleFillSubmit(qid, inputVal);
      }
    });

    // Enter key inside fill input
    els.quizQuestionArea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.classList.contains('fill-input')) {
        const qid = parseInt(e.target.dataset.qid);
        const inputVal = e.target.value.trim();
        handleFillSubmit(qid, inputVal);
      }
    });

    // Exam option click
    els.examQuestions.addEventListener('click', (e) => {
      const option = e.target.closest('.exam-option');
      if (option) handleExamOptionClick(option);
    });

    // Exam fill input typing
    els.examQuestions.addEventListener('input', (e) => {
      if (e.target.classList.contains('exam-fill-input')) {
        const qid = parseInt(e.target.dataset.qid);
        state.answers[qid] = e.target.value.trim();
      }
    });

    // Navigation
    els.btnNext.addEventListener('click', nextQuestion);
    els.btnPrev.addEventListener('click', prevQuestion);

    // Quiz mode
    els.modePractice.addEventListener('click', () => switchQuizMode('practice'));
    els.modeExam.addEventListener('click', () => switchQuizMode('exam'));

    // Quiz filter
    els.quizLevel.addEventListener('change', filterQuestions);

    // Exam submit
    els.btnSubmitExam.addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn nộp bài thi?')) submitExam();
    });

    // Results actions
    els.btnRetry.addEventListener('click', retryQuiz);
    els.btnReview.addEventListener('click', reviewAnswers);

    // Theme
    els.btnDarkMode.addEventListener('click', toggleTheme);

    // Reset
    els.btnReset.addEventListener('click', resetProgress);

    // Mobile sidebar
    els.menuToggle.addEventListener('click', openSidebar);
    els.sidebarClose.addEventListener('click', closeSidebar);
    els.sidebarOverlay.addEventListener('click', closeSidebar);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (state.currentTab !== 'quiz' || state.quizMode !== 'practice') return;
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === 'Enter') nextQuestion();
      if (e.key === 'ArrowLeft') prevQuestion();
      if (['a', 'b', 'c', 'd', 'e'].includes(e.key.toLowerCase())) {
        const option = $(`.option-item[data-option="${e.key.toUpperCase()}"]:not(.disabled)`);
        if (option) handleOptionClick(option);
      }
    });
  }

  // ============================================
  // Start
  // ============================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
