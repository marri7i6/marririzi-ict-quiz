/**
 * Marririzi — Application of ICT Objective Quiz Engine
 * Handles setup, shuffling, Exam/Practice modes, timer, keyboard shortcuts,
 * UMT GPA estimate grading, unit breakdown, review filters, and CSV export.
 */

(() => {
  const STORAGE_KEY = 'marririzi_ict_history_v1';
  const PROFILE_KEY = 'marririzi_ict_profile_v1';
  const THEME_KEY = 'marririzi_theme_v1';
  // Paste your deployed Google Apps Script Web App URL (ending in /exec) below to auto-save class scores:
  const GOOGLE_SHEET_URL = '';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const state = {
    selectedUnits: new Set(ICT_UNITS.map(u => u.id)),
    mode: 'exam',
    quiz: null,
    reviewFilter: 'all',
    lastResult: null
  };

  const $ = (id) => document.getElementById(id);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function formatTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getUmtGrade(pct) {
    if (pct >= 86) return { grade: 'A', gpa: '4.00' };
    if (pct >= 82) return { grade: 'A-', gpa: '3.70' };
    if (pct >= 78) return { grade: 'B+', gpa: '3.30' };
    if (pct >= 74) return { grade: 'B', gpa: '3.00' };
    if (pct >= 70) return { grade: 'B-', gpa: '2.70' };
    if (pct >= 66) return { grade: 'C+', gpa: '2.30' };
    if (pct >= 62) return { grade: 'C', gpa: '2.00' };
    if (pct >= 58) return { grade: 'C-', gpa: '1.70' };
    if (pct >= 54) return { grade: 'D+', gpa: '1.30' };
    if (pct >= 50) return { grade: 'D', gpa: '1.00' };
    return { grade: 'F', gpa: '0.00' };
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  }

  function saveHistory(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 150))); }
    catch {}
    updateHistoryCounters();
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
    const icon = $('themeIcon');
    if (icon) {
      icon.innerHTML = theme === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  function updateHistoryCounters() {
    const count = loadHistory().length;
    $('statAttempts').textContent = count;
    const badge = $('historyCountBadge');
    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function getUnitById(id) {
    return ICT_UNITS.find(u => u.id === id) || ICT_UNITS[0];
  }

  function getFilteredPool() {
    const typeVal = $('typeSelect').value;
    return QUESTION_BANK.filter(q =>
      state.selectedUnits.has(q.unit) &&
      (typeVal === 'all' || q.type === typeVal)
    );
  }

  function switchView(id) {
    ['viewSetup', 'viewQuiz', 'viewResults'].forEach(v => $(v).classList.add('hidden'));
    $(id).classList.remove('hidden');
    const inQuiz = id === 'viewQuiz';
    $('headerQuizMeta').classList.toggle('hidden', !inQuiz);
    $('headerHomeMeta').classList.toggle('hidden', inQuiz);
    $('topProgress').classList.toggle('hidden', !inQuiz);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // SETUP VIEW
  // =========================================================================
  function renderUnitGrid() {
    const grid = $('unitGrid');
    grid.innerHTML = '';
    ICT_UNITS.forEach(u => {
      const count = QUESTION_BANK.filter(q => q.unit === u.id).length;
      const active = state.selectedUnits.has(u.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `unit-card${active ? ' active' : ''}`;
      btn.innerHTML = `
        <div>
          <div class="unit-code">${u.code}</div>
          <div class="unit-title">${escapeHtml(u.name)}</div>
        </div>
        <span class="unit-count tabular">${count}</span>
      `;
      btn.addEventListener('click', () => {
        if (state.selectedUnits.has(u.id)) state.selectedUnits.delete(u.id);
        else state.selectedUnits.add(u.id);
        renderUnitGrid();
        updatePoolLabel();
      });
      grid.appendChild(btn);
    });
  }

  function updateModeUI() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    $('modeDesc').textContent = state.mode === 'exam'
      ? 'Answers stay hidden until you submit. Best for real class quizzes.'
      : 'Instant right/wrong feedback and explanations after each choice.';
  }

  function updatePoolLabel() {
    const n = getFilteredPool().length;
    $('matchingPoolCount').textContent = `${n} question${n === 1 ? '' : 's'}`;
    $('setupWarning').classList.add('hidden');
  }

  // =========================================================================
  // QUIZ ENGINE
  // =========================================================================
  function startQuiz() {
    const pool = getFilteredPool();
    if (pool.length === 0) {
      $('setupWarning').textContent = 'Select at least one syllabus unit with matching questions.';
      $('setupWarning').classList.remove('hidden');
      return;
    }

    const name = $('studentName').value.trim();
    const roll = $('studentRoll').value.trim();
    const section = $('studentSection').value.trim();
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify({ name, roll, section })); } catch {}

    const doShuffle = $('shuffleToggle').checked;
    let chosen = doShuffle ? shuffle(pool) : pool.slice();
    const countVal = $('countSelect').value;
    if (countVal !== 'all') chosen = chosen.slice(0, Math.min(Number(countVal), chosen.length));

    const prepared = chosen.map(q => {
      if (doShuffle && q.type === 'mcq') {
        const indexed = q.options.map((text, idx) => ({ text, isAnswer: idx === q.answer }));
        const mixed = shuffle(indexed);
        return { ...q, options: mixed.map(o => o.text), answer: mixed.findIndex(o => o.isAnswer) };
      }
      return { ...q, options: q.options.slice() };
    });

    const timerVal = $('timerSelect').value;
    const timeLimitSec = timerVal === 'auto' ? prepared.length * 60 : Number(timerVal) * 60;

    if (state.quiz?.timerId) clearInterval(state.quiz.timerId);

    state.quiz = {
      questions: prepared,
      answers: new Array(prepared.length).fill(null),
      flagged: new Set(),
      currentIndex: 0,
      mode: state.mode,
      student: { name: name || 'Student', roll: roll || '—', section: section || '—' },
      startedAt: Date.now(),
      timeLimitSec,
      endTime: timeLimitSec > 0 ? Date.now() + timeLimitSec * 1000 : null,
      timerId: null,
      finished: false
    };

    const timerBadge = $('timerBadge');
    if (timeLimitSec > 0) {
      timerBadge.classList.remove('hidden');
      tickTimer();
      state.quiz.timerId = setInterval(tickTimer, 500);
    } else {
      timerBadge.classList.add('hidden');
    }

    switchView('viewQuiz');
    renderQuestion();
    renderNavigator();
  }

  function tickTimer() {
    if (!state.quiz || state.quiz.finished || !state.quiz.endTime) return;
    const remain = Math.max(0, Math.ceil((state.quiz.endTime - Date.now()) / 1000));
    $('timerValue').textContent = formatTime(remain);
    const badge = $('timerBadge');
    badge.classList.toggle('danger', remain <= 60);
    badge.classList.toggle('warn', remain > 60 && remain <= 180);
    if (remain <= 0) {
      clearInterval(state.quiz.timerId);
      showToast('Time is up! Submitting quiz...');
      finishQuiz();
    }
  }

  function renderQuestion() {
    const qz = state.quiz;
    const i = qz.currentIndex;
    const total = qz.questions.length;
    const q = qz.questions[i];
    const unit = getUnitById(q.unit);
    const selected = qz.answers[i];
    const revealPractice = qz.mode === 'practice' && selected !== null;

    $('headerProgressText').textContent = `Q ${i + 1} / ${total}`;
    $('qNumberBadge').textContent = `Question ${i + 1} of ${total}`;
    $('qUnitBadge').textContent = `${unit.code} · ${unit.shortName}`;
    $('qDiffBadge').textContent = q.difficulty;
    $('qText').textContent = q.question;

    if (q.snippet) {
      $('qSnippet').textContent = q.snippet;
      $('qSnippet').classList.remove('hidden');
    } else {
      $('qSnippet').classList.add('hidden');
    }

    const flagged = qz.flagged.has(i);
    $('flagBtn').classList.toggle('flagged', flagged);
    $('flagBtnLabel').textContent = flagged ? 'Flagged' : 'Flag';

    const container = $('optionsContainer');
    container.innerHTML = '';
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(selected === idx));

      let cls = 'opt-btn';
      let tag = '';
      if (revealPractice) {
        if (idx === q.answer) { cls += ' correct'; tag = '<span class="opt-tag">Correct</span>'; }
        else if (idx === selected) { cls += ' wrong'; tag = '<span class="opt-tag">Your pick</span>'; }
      } else if (selected === idx) {
        cls += ' selected';
      }

      btn.className = cls;
      btn.innerHTML = `
        <span class="opt-letter">${LETTERS[idx] || idx + 1}</span>
        <span class="opt-text">${escapeHtml(optText)}</span>
        ${tag}
      `;
      btn.addEventListener('click', () => selectOption(idx));
      container.appendChild(btn);
    });

    const fb = $('practiceFeedback');
    if (revealPractice) {
      const ok = selected === q.answer;
      fb.className = `practice-feedback ${ok ? 'ok' : 'no'}`;
      $('practiceFeedbackTitle').textContent = ok
        ? 'Correct!'
        : `Incorrect — Correct answer is ${LETTERS[q.answer]}: ${q.options[q.answer]}`;
      $('practiceFeedbackText').textContent = q.explanation;
      fb.classList.remove('hidden');
    } else {
      fb.classList.add('hidden');
    }

    $('prevBtn').disabled = i === 0;
    $('nextBtn').textContent = i === total - 1 ? 'Review & Submit' : 'Next →';
    $('clearChoiceBtn').style.visibility = selected === null ? 'hidden' : 'visible';

    const answered = qz.answers.filter(a => a !== null).length;
    $('topProgressFill').style.width = `${Math.round((answered / total) * 100)}%`;
    $('navAnsweredSummary').textContent = `${answered} / ${total} answered`;
  }

  function selectOption(idx) {
    if (!state.quiz || state.quiz.finished) return;
    state.quiz.answers[state.quiz.currentIndex] = idx;
    renderQuestion();
    renderNavigator();
  }

  function renderNavigator() {
    const qz = state.quiz;
    const grid = $('navGrid');
    grid.innerHTML = '';
    qz.questions.forEach((_, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = idx + 1;
      const cls = ['nav-pill', 'tabular'];
      if (qz.flagged.has(idx)) cls.push('flagged');
      else if (qz.answers[idx] !== null) cls.push('answered');
      if (idx === qz.currentIndex) cls.push('current');
      btn.className = cls.join(' ');
      btn.addEventListener('click', () => {
        qz.currentIndex = idx;
        renderQuestion();
        renderNavigator();
      });
      grid.appendChild(btn);
    });
  }

  function openSubmitModal() {
    const qz = state.quiz;
    const total = qz.questions.length;
    const unanswered = qz.answers.filter(a => a === null).length;
    const flagged = qz.flagged.size;
    const parts = [];
    if (unanswered > 0) parts.push(`<strong>${unanswered}</strong> unanswered question${unanswered === 1 ? '' : 's'}`);
    if (flagged > 0) parts.push(`<strong>${flagged}</strong> flagged for review`);
    $('submitModalText').innerHTML = parts.length === 0
      ? `You have answered all <strong>${total}</strong> questions. Ready to submit and view your graded result slip?`
      : `You still have ${parts.join(' and ')} out of ${total}. Submit anyway?`;
    $('submitModal').classList.remove('hidden');
  }

  // =========================================================================
  // RESULTS & REVIEW
  // =========================================================================
  function finishQuiz() {
    const qz = state.quiz;
    if (!qz || qz.finished) return;
    qz.finished = true;
    if (qz.timerId) clearInterval(qz.timerId);
    $('submitModal').classList.add('hidden');

    const elapsedSec = Math.round((Date.now() - qz.startedAt) / 1000);
    const total = qz.questions.length;
    let correct = 0, wrong = 0, blank = 0;
    const unitStats = {};

    qz.questions.forEach((q, idx) => {
      if (!unitStats[q.unit]) unitStats[q.unit] = { total: 0, correct: 0 };
      unitStats[q.unit].total += 1;
      const a = qz.answers[idx];
      if (a === null) blank++;
      else if (a === q.answer) { correct++; unitStats[q.unit].correct += 1; }
      else wrong++;
    });

    const pct = Math.round((correct / total) * 100);
    const gradeInfo = getUmtGrade(pct);

    const record = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      name: qz.student.name,
      roll: qz.student.roll,
      section: qz.student.section,
      mode: qz.mode,
      score: correct,
      total,
      percent: pct,
      grade: gradeInfo.grade,
      timeSec: elapsedSec
    };

    const history = loadHistory();
    history.unshift(record);
    saveHistory(history);

    state.lastResult = { correct, wrong, blank, total, pct, gradeInfo, elapsedSec, unitStats, record };
    state.reviewFilter = 'all';
    renderResults();
    switchView('viewResults');

    // Track quiz completion in Google Analytics (if loaded)
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'quiz_completed', {
        quiz_mode: record.mode,
        score_percent: record.percent,
        question_count: record.total
      });
    }

    syncResultToSheet(record, unitStats);
  }

  function syncResultToSheet(record, unitStats) {
    const statusEl = $('resSyncStatus');
    if (!GOOGLE_SHEET_URL) {
      if (statusEl) statusEl.classList.add('hidden');
      return;
    }

    const unitsSummary = ICT_UNITS
      .filter(u => unitStats[u.id])
      .map(u => `${u.shortName}: ${unitStats[u.id].correct}/${unitStats[u.id].total}`)
      .join(' | ');

    const payload = {
      name: record.name,
      roll: record.roll,
      section: record.section,
      mode: record.mode,
      score: record.score,
      total: record.total,
      percent: record.percent,
      grade: record.grade,
      timeSec: record.timeSec,
      units: unitsSummary
    };

    if (statusEl) {
      statusEl.textContent = 'Saving score to class sheet…';
      statusEl.style.color = 'var(--ink-muted)';
      statusEl.classList.remove('hidden');
    }

    // Use text/plain + no-cors so Google Apps Script accepts POST without CORS preflight errors
    fetch(GOOGLE_SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(() => {
        if (statusEl) {
          statusEl.textContent = '✓ Score sent to class sheet';
          statusEl.style.color = 'var(--success)';
        }
      })
      .catch(() => {
        if (statusEl) {
          statusEl.textContent = 'Could not sync to class sheet (saved locally on this device).';
          statusEl.style.color = 'var(--warning)';
        }
      });
  }

  function renderResults() {
    const r = state.lastResult;
    const rec = r.record;

    $('resHeadline').textContent = r.pct >= 80
      ? 'Excellent work!'
      : r.pct >= 60 ? 'Solid attempt — keep revising!' : 'Good practice — review the explanations below.';
    $('resStudentLine').textContent = `${rec.name} · Roll: ${rec.roll} · Section: ${rec.section} · ${rec.mode === 'exam' ? 'Exam Mode' : 'Practice Mode'} · ${rec.date}`;
    $('resScore').textContent = `${r.correct} / ${r.total}`;
    $('resPercent').textContent = `${r.pct}%`;
    $('resGrade').textContent = `${r.gradeInfo.grade} (${r.gradeInfo.gpa})`;
    $('resTime').textContent = formatTime(r.elapsedSec);
    $('resCorrectChip').textContent = `${r.correct} Correct`;
    $('resWrongChip').textContent = `${r.wrong} Wrong`;
    $('resBlankChip').textContent = `${r.blank} Unanswered`;

    const bd = $('unitBreakdown');
    bd.innerHTML = '';
    ICT_UNITS.forEach(u => {
      const s = r.unitStats[u.id];
      if (!s) return;
      const upct = Math.round((s.correct / s.total) * 100);
      const color = upct >= 75 ? 'var(--success)' : upct >= 50 ? 'var(--warning)' : 'var(--error)';
      const row = document.createElement('div');
      row.innerHTML = `
        <div class="bd-head">
          <span><strong>${u.code}:</strong> ${escapeHtml(u.name)}</span>
          <span class="tabular"><strong>${s.correct}/${s.total}</strong> (${upct}%)</span>
        </div>
        <div class="bd-track"><div class="bd-fill" style="width:${upct}%;background:${color};"></div></div>
      `;
      bd.appendChild(row);
    });

    updateFilterUI();
    renderReviewList();
  }

  function updateFilterUI() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === state.reviewFilter);
    });
  }

  function renderReviewList() {
    const qz = state.quiz;
    const list = $('reviewList');
    list.innerHTML = '';

    const items = qz.questions
      .map((q, idx) => ({ q, idx, userAns: qz.answers[idx], flagged: qz.flagged.has(idx) }))
      .filter(it => {
        if (state.reviewFilter === 'correct') return it.userAns === it.q.answer;
        if (state.reviewFilter === 'wrong') return it.userAns !== null && it.userAns !== it.q.answer;
        if (state.reviewFilter === 'unanswered') return it.userAns === null;
        if (state.reviewFilter === 'flagged') return it.flagged;
        return true;
      });

    if (items.length === 0) {
      list.innerHTML = '<div class="card" style="text-align:center;color:var(--ink-muted);font-size:0.84rem;">No questions match this filter.</div>';
      return;
    }

    items.forEach(({ q, idx, userAns, flagged }) => {
      const unit = getUnitById(q.unit);
      const isCorrect = userAns === q.answer;
      const isBlank = userAns === null;
      const statusText = isBlank ? 'Unanswered' : isCorrect ? 'Correct' : 'Incorrect';
      const statusColor = isBlank ? 'var(--ink-muted)' : isCorrect ? 'var(--success)' : 'var(--error)';

      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = `
        <div class="rev-meta">
          <div>
            <strong>Q${idx + 1}</strong> · <span style="color:var(--ink-muted);">${unit.code} · ${escapeHtml(unit.shortName)}</span>
            ${flagged ? ' · <span style="color:var(--warning);font-weight:700;">Flagged</span>' : ''}
          </div>
          <span style="color:${statusColor};font-weight:700;">${statusText}</span>
        </div>
        <p class="rev-q">${escapeHtml(q.question)}</p>
        ${q.snippet ? `<pre class="q-snippet">${escapeHtml(q.snippet)}</pre>` : ''}
        ${!isCorrect && !isBlank ? `<div class="rev-ans"><span class="text-err">Your answer:</span> ${LETTERS[userAns]}. ${escapeHtml(q.options[userAns])}</div>` : ''}
        <div class="rev-ans"><span class="text-ok">Correct answer:</span> ${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>
        <p class="rev-exp">${escapeHtml(q.explanation)}</p>
      `;
      list.appendChild(card);
    });
  }

  function copyResultSlip() {
    const r = state.lastResult;
    const rec = r.record;
    const text = [
      'MARRIRIZI — UMT Application of ICT Quiz Result',
      `Student: ${rec.name}`,
      `Roll No: ${rec.roll} | Section: ${rec.section}`,
      `Mode: ${rec.mode === 'exam' ? 'Exam' : 'Practice'} | Date: ${rec.date}`,
      `Score: ${r.correct}/${r.total} (${r.pct}%) | Est. Grade: ${r.gradeInfo.grade} (GPA ${r.gradeInfo.gpa})`,
      `Time: ${formatTime(r.elapsedSec)} | Correct: ${r.correct}, Wrong: ${r.wrong}, Blank: ${r.blank}`
    ].join('\n');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('Result slip copied!')).catch(() => showToast('Use Print / PDF to save.'));
    } else {
      showToast('Use Print / PDF to save.');
    }
  }

  // =========================================================================
  // MODALS: SYLLABUS & SCORES
  // =========================================================================
  function openSyllabusModal() {
    const list = $('syllabusList');
    list.innerHTML = '';
    ICT_UNITS.forEach(u => {
      const count = QUESTION_BANK.filter(q => q.unit === u.id).length;
      const div = document.createElement('div');
      div.className = 'syllabus-row';
      div.innerHTML = `
        <div class="syllabus-row-head">
          <span>${u.code} — ${escapeHtml(u.name)}</span>
          <span class="tabular" style="color:var(--ink-muted);font-weight:600;font-size:0.78rem;">${count} Qs</span>
        </div>
        <p>${escapeHtml(u.topics)}</p>
      `;
      list.appendChild(div);
    });
    $('syllabusModal').classList.remove('hidden');
  }

  function openHistoryModal() {
    const rows = loadHistory();
    const body = $('historyBody');
    if (rows.length === 0) {
      body.innerHTML = '<p style="font-size:0.84rem;color:var(--ink-muted);text-align:center;padding:1.5rem 0;">No quiz attempts saved yet. Finish a quiz to record class scores here.</p>';
    } else {
      body.innerHTML = `
        <table class="scores-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No</th>
              <th>Section</th>
              <th>Score</th>
              <th>Grade</th>
              <th>Mode</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td><strong>${escapeHtml(r.name)}</strong></td>
                <td class="tabular" style="color:var(--ink-muted);">${escapeHtml(r.roll)}</td>
                <td>${escapeHtml(r.section)}</td>
                <td class="tabular"><strong>${r.score}/${r.total}</strong> (${r.percent}%)</td>
                <td><strong>${escapeHtml(r.grade)}</strong></td>
                <td style="text-transform:capitalize;color:var(--ink-muted);">${escapeHtml(r.mode)}</td>
                <td style="color:var(--ink-muted);">${escapeHtml(r.date)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }
    $('historyModal').classList.remove('hidden');
  }

  function exportCsv() {
    const rows = loadHistory();
    if (rows.length === 0) { showToast('No scores to export yet.'); return; }
    const header = ['Name', 'RollNo', 'Section', 'Mode', 'Score', 'Total', 'Percent', 'Grade', 'TimeSec', 'Date'];
    const csv = [
      header.join(','),
      ...rows.map(r => [r.name, r.roll, r.section, r.mode, r.score, r.total, r.percent, r.grade, r.timeSec, r.date]
        .map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'marririzi-ict-class-scores.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV downloaded!');
  }

  // =========================================================================
  // INIT
  // =========================================================================
  function init() {
    let savedTheme = 'light';
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    } catch {}
    applyTheme(savedTheme);

    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
      if (p.name) $('studentName').value = p.name;
      if (p.roll) $('studentRoll').value = p.roll;
      if (p.section) $('studentSection').value = p.section;
    } catch {}

    $('statTotalQ').textContent = QUESTION_BANK.length;
    renderUnitGrid();
    updateModeUI();
    updatePoolLabel();
    updateHistoryCounters();

    $('themeToggleBtn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => { state.mode = btn.dataset.mode; updateModeUI(); });
    });

    $('typeSelect').addEventListener('change', updatePoolLabel);
    $('selectAllUnitsBtn').addEventListener('click', () => {
      ICT_UNITS.forEach(u => state.selectedUnits.add(u.id));
      renderUnitGrid();
      updatePoolLabel();
    });
    $('clearUnitsBtn').addEventListener('click', () => {
      state.selectedUnits.clear();
      renderUnitGrid();
      updatePoolLabel();
    });

    $('startQuizBtn').addEventListener('click', startQuiz);
    $('brandHomeBtn').addEventListener('click', () => {
      if (state.quiz && !state.quiz.finished) openSubmitModal();
      else switchView('viewSetup');
    });

    $('prevBtn').addEventListener('click', () => {
      if (state.quiz.currentIndex > 0) { state.quiz.currentIndex--; renderQuestion(); renderNavigator(); }
    });
    $('nextBtn').addEventListener('click', () => {
      if (state.quiz.currentIndex < state.quiz.questions.length - 1) {
        state.quiz.currentIndex++; renderQuestion(); renderNavigator();
      } else openSubmitModal();
    });
    $('clearChoiceBtn').addEventListener('click', () => {
      state.quiz.answers[state.quiz.currentIndex] = null;
      renderQuestion();
      renderNavigator();
    });
    $('flagBtn').addEventListener('click', () => {
      const idx = state.quiz.currentIndex;
      if (state.quiz.flagged.has(idx)) state.quiz.flagged.delete(idx);
      else state.quiz.flagged.add(idx);
      renderQuestion();
      renderNavigator();
    });

    $('headerFinishBtn').addEventListener('click', openSubmitModal);
    $('sideSubmitBtn').addEventListener('click', openSubmitModal);
    $('cancelSubmitBtn').addEventListener('click', () => $('submitModal').classList.add('hidden'));
    $('confirmSubmitBtn').addEventListener('click', finishQuiz);

    $('copySlipBtn').addEventListener('click', copyResultSlip);
    $('printSlipBtn').addEventListener('click', () => window.print());
    $('retakeQuizBtn').addEventListener('click', () => switchView('viewSetup'));

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.reviewFilter = btn.dataset.filter;
        updateFilterUI();
        renderReviewList();
      });
    });

    $('openSyllabusBtn').addEventListener('click', openSyllabusModal);
    $('openHistoryBtn').addEventListener('click', openHistoryModal);
    $('exportCsvBtn').addEventListener('click', exportCsv);
    $('clearHistoryBtn').addEventListener('click', () => {
      saveHistory([]);
      openHistoryModal();
      showToast('Class history cleared.');
    });

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => $(btn.dataset.close).classList.add('hidden'));
    });

    // Click outside modal to close
    document.querySelectorAll('.modal-backdrop').forEach(bg => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.classList.add('hidden');
      });
    });

    window.addEventListener('keydown', (e) => {
      if (!$('viewQuiz').classList.contains('hidden') && $('submitModal').classList.contains('hidden')) {
        const k = e.key.toLowerCase();
        const q = state.quiz.questions[state.quiz.currentIndex];
        if (['1','2','3','4'].includes(k) && Number(k) <= q.options.length) selectOption(Number(k) - 1);
        else if (['a','b','c','d'].includes(k)) {
          const idx = k.charCodeAt(0) - 97;
          if (idx < q.options.length) selectOption(idx);
        } else if (k === 'f') $('flagBtn').click();
        else if (e.key === 'ArrowRight') $('nextBtn').click();
        else if (e.key === 'ArrowLeft') $('prevBtn').click();
      }
    });
  }

  init();
})();
