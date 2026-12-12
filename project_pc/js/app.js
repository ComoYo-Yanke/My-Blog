// 应用逻辑 - 四川专升本计算机基础学习工具

// ============================================================
// 应用逻辑
// ============================================================

// Tab navigation
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('panel-' + btn.dataset.tab).classList.add('active');
  });
});

// === Knowledge Panel ===
function renderChapterList() {
  const el = document.getElementById('chapterList');
  el.innerHTML = knowledgeBase.map(ch => {
    const kpCount = ch.points.reduce((s,p)=>s+p.items.length,0);
    const qCount = questionBank.filter(q => q.ch === ch.id).length;
    return `
    <div class="chapter-card" onclick="showChapter(${ch.id})">
      <div class="chapter-num">${ch.id}</div>
      <div class="chapter-info">
        <h3>${ch.icon} ${ch.title}</h3>
        <p>${ch.desc}</p>
      </div>
      <div class="chapter-stats">
        <span class="chapter-stat-badge stat-kp">${kpCount} 知识点</span>
        <span class="chapter-stat-badge stat-quiz">${qCount} 题</span>
      </div>
    </div>`;
  }).join('');
}

function showChapter(id) {
  const ch = knowledgeBase.find(c => c.id === id);
  document.getElementById('chapterList').style.display = 'none';
  const detail = document.getElementById('knowledgeDetail');
  detail.style.display = 'block';
  detail.innerHTML = `
    <button class="back-btn" onclick="backToList()">← 返回章节列表</button>
    <div class="knowledge-view">
      <h2>${ch.icon} ${ch.title}</h2>
      ${ch.points.map(p => `
        <div class="kp-section">
          <h3>${p.section}</h3>
          ${p.items.map(item => `<div class="kp-item">${item}</div>`).join('')}
        </div>
      `).join('')}
    </div>
  `;
}

function backToList() {
  document.getElementById('chapterList').style.display = 'grid';
  document.getElementById('knowledgeDetail').style.display = 'none';
}

renderChapterList();

// 更新头部统计
(function(){
  const totalKP = knowledgeBase.reduce((s,ch) => s + ch.points.reduce((s2,p) => s2 + p.items.length, 0), 0);
  const totalQ = questionBank.length;
  document.getElementById('headerStats').textContent =
    `${knowledgeBase.length} 章节 · ${totalKP} 知识点 · ${totalQ} 道题目 | 全面覆盖考试大纲`;
})();

// === Flashcard Panel ===
let fcCards = [];
let fcIndex = 0;

function initFlashcards(chapterId) {
  fcCards = [];
  const ch = knowledgeBase.find(c => c.id === chapterId);
  if (!ch) return;
  ch.points.forEach(p => {
    p.items.forEach(item => {
      fcCards.push({ q: p.section, a: item });
    });
  });
  fcIndex = 0;
  fcKnown.clear();
  fcUnknown.clear();
  renderFlashcard();
  updateFcStats();
}

function renderFlashcard() {
  if (fcCards.length === 0) return;
  const card = fcCards[fcIndex];
  document.getElementById('fcQuestion').textContent = card.q;
  document.getElementById('fcAnswer').innerHTML = card.a;
  document.getElementById('fcCounter').textContent = `${fcIndex+1}/${fcCards.length}`;
  document.getElementById('flashcard').classList.remove('flipped');
}

function flipCard() {
  document.getElementById('flashcard').classList.toggle('flipped');
}

function prevCard() {
  if (fcIndex > 0) { fcIndex--; renderFlashcard(); }
}
function nextCard() {
  if (fcIndex < fcCards.length - 1) { fcIndex++; renderFlashcard(); }
}

// Init flashcard chapter select
(function(){
  const el = document.getElementById('flashcardChapterSelect');
  let html = `<button class="active" onclick="selectFcChapter(this, 0)">全部章节</button>`;
  knowledgeBase.forEach(ch => {
    html += `<button onclick="selectFcChapter(this, ${ch.id})">${ch.icon} ${ch.title}</button>`;
  });
  el.innerHTML = html;
  initFlashcards(0); // all chapters
})();

function selectFcChapter(btn, id) {
  document.querySelectorAll('#flashcardChapterSelect button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (id === 0) {
    // all chapters
    fcCards = [];
    knowledgeBase.forEach(ch => {
      ch.points.forEach(p => {
        p.items.forEach(item => {
          fcCards.push({ q: `${ch.title} - ${p.section}`, a: item });
        });
      });
    });
    fcIndex = 0;
    fcKnown.clear();
    fcUnknown.clear();
    renderFlashcard();
    updateFcStats();
  } else {
    initFlashcards(id);
  }
}

// === Quiz Panel ===
let quizQuestions = [];
let quizIndex = 0;
let quizAnswers = [];
let quizWrong = [];
let quizSubmitted = false;

// Init quiz chapter select
(function(){
  const el = document.getElementById('quizChapterSelect');
  let html = `<div class="quiz-opt selected" onclick="selectQuizChapter(this, 0)">全部章节</div>`;
  knowledgeBase.forEach(ch => {
    html += `<div class="quiz-opt" onclick="selectQuizChapter(this, ${ch.id})">${ch.icon} ${ch.title}</div>`;
  });
  el.innerHTML = html;
})();

let quizSelectedChapter = 0;
function selectQuizChapter(el, id) {
  document.querySelectorAll('#quizChapterSelect .quiz-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  quizSelectedChapter = id;
}

function startQuiz() {
  let pool = quizSelectedChapter === 0
    ? [...questionBank]
    : questionBank.filter(q => q.ch === quizSelectedChapter);

  // Shuffle
  pool.sort(() => Math.random() - 0.5);
  const count = Math.min(parseInt(document.getElementById('quizCount').value), pool.length);
  quizQuestions = pool.slice(0, count);
  quizIndex = 0;
  quizAnswers = new Array(count).fill(null);
  quizWrong = [];
  quizSubmitted = false;

  document.getElementById('quizSetup').style.display = 'none';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizArea').style.display = 'block';
  renderQuestion();
}

function renderQuestion() {
  const q = quizQuestions[quizIndex];
  const typeMap = { single: '单选题', multi: '多选题', judge: '判断题', fill: '填空题' };
  const typeClass = q.type;
  const total = quizQuestions.length;
  const pct = ((quizIndex + 1) / total * 100).toFixed(0);

  let html = `
    <div class="quiz-progress">
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <span class="progress-text">${quizIndex+1} / ${total}</span>
    </div>
    <span class="q-type ${typeClass}">${typeMap[q.type]}</span>
    <div class="question-text">${q.q}</div>
  `;

  if (q.type === 'single') {
    const labels = ['A','B','C','D','E','F'];
    html += `<div class="options-list">` + q.opts.map((o,i) => {
      let cls = quizSubmitted ? (i === q.ans ? 'correct' : (quizAnswers[quizIndex] === i ? 'wrong' : '')) : (quizAnswers[quizIndex] === i ? 'selected' : '');
      return `<div class="option-item ${cls}" onclick="${quizSubmitted?'':'selectOption('+i+')'}"><span class="option-label">${labels[i]}</span><span>${o}</span></div>`;
    }).join('') + `</div>`;
  } else if (q.type === 'multi') {
    const labels = ['A','B','C','D','E','F'];
    const cur = quizAnswers[quizIndex] || [];
    html += `<div class="options-list">` + q.opts.map((o,i) => {
      const isSelected = cur.includes(i);
      let cls = quizSubmitted
        ? (q.ans.includes(i) ? 'correct' : (isSelected ? 'wrong' : ''))
        : (isSelected ? 'selected' : '');
      return `<div class="option-item ${cls}" onclick="${quizSubmitted?'':'toggleMulti('+i+')'}"><span class="option-label">${labels[i]}</span><span>${o}</span></div>`;
    }).join('') + `</div>`;
  } else if (q.type === 'judge') {
    const cur = quizAnswers[quizIndex];
    const tCls = quizSubmitted ? (q.ans === true ? 'correct' : (cur === true ? 'wrong' : '')) : (cur === true ? 'selected' : '');
    const fCls = quizSubmitted ? (q.ans === false ? 'correct' : (cur === false ? 'wrong' : '')) : (cur === false ? 'selected' : '');
    html += `<div class="judge-btns">
      <div class="judge-btn ${tCls}" onclick="${quizSubmitted?'':'judgeAnswer(true)'}">✓ 正确</div>
      <div class="judge-btn ${fCls}" onclick="${quizSubmitted?'':'judgeAnswer(false)'}">✗ 错误</div>
    </div>`;
  } else if (q.type === 'fill') {
    const val = quizAnswers[quizIndex] || '';
    html += `<input class="fill-input" id="fillInput" value="${val}" placeholder="请输入答案..." ${quizSubmitted?'disabled':''}>`;
  }

  // Explanation
  if (quizSubmitted) {
    const isCorrect = checkAnswer(quizIndex);
    const labels = ['A','B','C','D','E','F'];
    let correctStr = '';
    if (q.type === 'single') correctStr = labels[q.ans];
    else if (q.type === 'multi') correctStr = q.ans.map(i=>labels[i]).join('、');
    else if (q.type === 'judge') correctStr = q.ans ? '正确' : '错误';
    else correctStr = q.ans;

    html += `
      <div class="answer-explanation show ${isCorrect ? 'correct-bg' : 'wrong-bg'}">
        <h4>${isCorrect ? '✅ 回答正确！' : '❌ 回答错误'}</h4>
        ${!isCorrect ? `<p>正确答案：<span class="correct-answer">${correctStr}</span></p>` : ''}
        <p><strong>解析：</strong>${q.exp}</p>
      </div>
    `;
  }

  // Buttons
  html += `<div class="quiz-btns">`;
  if (!quizSubmitted) {
    html += `<button class="btn-submit" onclick="submitAnswer()">提交答案</button>`;
  } else {
    if (quizIndex < quizQuestions.length - 1) {
      html += `<button class="btn-next" onclick="nextQuestion()">下一题 →</button>`;
    } else {
      html += `<button class="btn-next" onclick="showResult()">查看成绩</button>`;
    }
  }
  html += `</div>`;

  document.getElementById('quizArea').innerHTML = html;
}

function selectOption(i) { quizAnswers[quizIndex] = i; renderQuestion(); }
function toggleMulti(i) {
  if (!quizAnswers[quizIndex]) quizAnswers[quizIndex] = [];
  const arr = quizAnswers[quizIndex];
  const idx = arr.indexOf(i);
  if (idx >= 0) arr.splice(idx, 1); else arr.push(i);
  renderQuestion();
}
function judgeAnswer(val) { quizAnswers[quizIndex] = val; renderQuestion(); }

function checkAnswer(idx) {
  const q = quizQuestions[idx];
  const a = quizAnswers[idx];
  if (q.type === 'single') return a === q.ans;
  if (q.type === 'multi') return Array.isArray(a) && a.length === q.ans.length && a.sort().every((v,i)=>v===q.ans[i]);
  if (q.type === 'judge') return a === q.ans;
  if (q.type === 'fill') return a && a.trim().toLowerCase() === String(q.ans).trim().toLowerCase();
  return false;
}

function submitAnswer() {
  const q = quizQuestions[quizIndex];
  if (q.type === 'fill') {
    quizAnswers[quizIndex] = document.getElementById('fillInput').value;
  }
  if (quizAnswers[quizIndex] === null || quizAnswers[quizIndex] === undefined || (Array.isArray(quizAnswers[quizIndex]) && quizAnswers[quizIndex].length === 0) || quizAnswers[quizIndex] === '') {
    alert('请先作答！');
    return;
  }
  quizSubmitted = true;
  if (!checkAnswer(quizIndex)) {
    quizWrong.push(quizIndex);
  }
  renderQuestion();
}

function nextQuestion() {
  quizSubmitted = false;
  quizIndex++;
  renderQuestion();
}

function showResult() {
  document.getElementById('quizArea').style.display = 'none';
  const result = document.getElementById('quizResult');
  result.style.display = 'block';

  const correct = quizQuestions.length - quizWrong.length;
  const score = Math.round(correct / quizQuestions.length * 100);
  const cls = score >= 80 ? 'high' : score >= 60 ? 'mid' : 'low';

  let html = `
    <h2>📊 测验结果</h2>
    <div class="score-circle ${cls}">${score}<span>分</span></div>
    <div class="result-stats">
      <div class="stat-item"><div class="stat-num" style="color:var(--success)">${correct}</div><div class="stat-label">正确</div></div>
      <div class="stat-item"><div class="stat-num" style="color:var(--danger)">${quizWrong.length}</div><div class="stat-label">错误</div></div>
      <div class="stat-item"><div class="stat-num">${quizQuestions.length}</div><div class="stat-label">总题数</div></div>
    </div>
  `;

  if (quizWrong.length > 0) {
    html += `<div class="wrong-review"><h3>❌ 错题回顾</h3>`;
    quizWrong.forEach(idx => {
      const q = quizQuestions[idx];
      const labels = ['A','B','C','D','E','F'];
      let correctStr = '';
      if (q.type === 'single') correctStr = labels[q.ans];
      else if (q.type === 'multi') correctStr = q.ans.map(i=>labels[i]).join('、');
      else if (q.type === 'judge') correctStr = q.ans ? '正确' : '错误';
      else correctStr = q.ans;
      html += `
        <div class="wrong-item">
          <p><strong>题目：</strong>${q.q}</p>
          <p class="correct-answer">正确答案：${correctStr}</p>
          <p><strong>解析：</strong>${q.exp}</p>
        </div>
      `;
    });
    html += `</div>`;
  }

  html += `
    <div style="margin-top:20px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button class="start-quiz-btn" onclick="resetQuiz()">再来一次</button>
      <button class="start-quiz-btn" style="background:var(--success)" onclick="reviewWrong()">只练错题</button>
    </div>
  `;

  result.innerHTML = html;
}

function resetQuiz() {
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizSetup').style.display = 'block';
}

function reviewWrong() {
  if (quizWrong.length === 0) { alert('没有错题！'); return; }
  // Set quiz to only wrong questions
  quizQuestions = quizWrong.map(i => quizQuestions[i]);
  quizIndex = 0;
  quizAnswers = new Array(quizQuestions.length).fill(null);
  quizWrong = [];
  quizSubmitted = false;
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizArea').style.display = 'block';
  renderQuestion();
}

// ============================================================
// 新功能：夜间模式
// ============================================================
function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  document.getElementById('themeBtn').textContent = isDark ? '☀️ 日间模式' : '🌙 夜间模式';
  try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch(e) {}
}
// 恢复主题
try {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('themeBtn').textContent = '☀️ 日间模式';
  }
} catch(e) {}

// ============================================================
// 新功能：知识点搜索
// ============================================================
function searchKnowledge(keyword) {
  keyword = keyword.trim().toLowerCase();
  const cards = document.querySelectorAll('#chapterList .chapter-card');
  if (!keyword) {
    cards.forEach(c => c.style.display = 'flex');
    return;
  }
  knowledgeBase.forEach((ch, idx) => {
    const match = ch.title.toLowerCase().includes(keyword) ||
      ch.desc.toLowerCase().includes(keyword) ||
      ch.points.some(p =>
        p.section.toLowerCase().includes(keyword) ||
        p.items.some(item => item.toLowerCase().includes(keyword))
      );
    if (cards[idx]) cards[idx].style.display = match ? 'flex' : 'none';
  });
}

// ============================================================
// 新功能：计时器
// ============================================================
let quizTimer = null;
let quizSeconds = 0;

function startTimer() {
  quizSeconds = 0;
  clearInterval(quizTimer);
  quizTimer = setInterval(() => {
    quizSeconds++;
    const el = document.getElementById('quizTimerDisplay');
    if (!el) { clearInterval(quizTimer); return; }
    const m = Math.floor(quizSeconds / 60);
    const s = quizSeconds % 60;
    el.textContent = `⏱ ${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
    // 颜色警告
    el.className = 'quiz-timer' + (quizSeconds > 600 ? ' danger' : quizSeconds > 300 ? ' warning' : '');
  }, 1000);
}

function stopTimer() { clearInterval(quizTimer); }

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}分${s}秒`;
}

// ============================================================
// 新功能：题目导航网格
// ============================================================
function renderQuestionGrid() {
  const total = quizQuestions.length;
  let html = '<div class="q-grid">';
  for (let i = 0; i < total; i++) {
    let cls = '';
    if (i === quizIndex) cls = 'current';
    else if (quizWrong.includes(i)) cls = 'wrong-mark';
    else if (quizAnswers[i] !== null && quizAnswers[i] !== undefined && !(Array.isArray(quizAnswers[i]) && quizAnswers[i].length === 0) && quizAnswers[i] !== '') cls = 'answered';
    html += `<div class="q-grid-item ${cls}" onclick="jumpToQuestion(${i})" title="第${i+1}题">${i+1}</div>`;
  }
  html += '</div>';
  return html;
}

function jumpToQuestion(idx) {
  // 如果当前题未提交，先保存填空答案
  const q = quizQuestions[quizIndex];
  if (!quizSubmitted && q.type === 'fill') {
    const input = document.getElementById('fillInput');
    if (input) quizAnswers[quizIndex] = input.value || null;
  }
  quizSubmitted = false;
  quizIndex = idx;
  renderQuestion();
}

// ============================================================
// 新功能：键盘导航
// ============================================================
document.addEventListener('keydown', function(e) {
  // 只在测验区域活跃时响应
  const quizAreaVisible = document.getElementById('quizArea').style.display === 'block';
  if (!quizAreaVisible) return;
  // 如果焦点在输入框中，不响应方向键
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (!quizSubmitted) {
    // 选择答案快捷键 A/B/C/D
    const key = e.key.toUpperCase();
    if (key >= 'A' && key <= 'D') {
      const q = quizQuestions[quizIndex];
      const idx = key.charCodeAt(0) - 65;
      if (idx < (q.opts ? q.opts.length : 2)) {
        if (q.type === 'single') selectOption(idx);
        else if (q.type === 'multi') toggleMulti(idx);
      }
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      submitAnswer();
    }
  } else {
    if (e.key === 'Enter' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (quizIndex < quizQuestions.length - 1) nextQuestion();
      else showResult();
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (quizIndex > 0) { quizSubmitted = false; quizIndex--; renderQuestion(); }
    }
  }
});

// ============================================================
// 新功能：闪卡 - 标记掌握/不熟 + 随机
// ============================================================
let fcKnown = new Set();
let fcUnknown = new Set();

function markCard(known) {
  if (known) {
    fcKnown.add(fcIndex);
    fcUnknown.delete(fcIndex);
  } else {
    fcUnknown.add(fcIndex);
    fcKnown.delete(fcIndex);
  }
  updateFcStats();
  // 自动翻回正面
  document.getElementById('flashcard').classList.remove('flipped');
  // 自动下一张
  setTimeout(() => { nextCard(); }, 300);
}

function updateFcStats() {
  const el = document.getElementById('fcStats');
  if (el) {
    el.textContent = `✅ 已掌握 ${fcKnown.size} 张 | ❌ 不熟 ${fcUnknown.size} 张 | 共 ${fcCards.length} 张`;
  }
}

function shuffleCards() {
  // Fisher-Yates shuffle
  for (let i = fcCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fcCards[i], fcCards[j]] = [fcCards[j], fcCards[i]];
  }
  fcIndex = 0;
  fcKnown.clear();
  fcUnknown.clear();
  renderFlashcard();
  updateFcStats();
}

// 闪卡键盘快捷键
document.addEventListener('keydown', function(e) {
  const fcPanel = document.getElementById('panel-flashcard');
  if (!fcPanel.classList.contains('active')) return;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); prevCard(); }
  if (e.key === 'ArrowRight') { e.preventDefault(); nextCard(); }
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipCard(); }
});

// ============================================================
// 增强：渲染题目时加入计时器和导航网格
// ============================================================
// 覆盖原来的 startQuiz 和 renderQuestion

const _origStartQuiz = startQuiz;
startQuiz = function() {
  let pool = quizSelectedChapter === 0
    ? [...questionBank]
    : questionBank.filter(q => q.ch === quizSelectedChapter);
  pool.sort(() => Math.random() - 0.5);
  const count = Math.min(parseInt(document.getElementById('quizCount').value), pool.length);
  quizQuestions = pool.slice(0, count);
  quizIndex = 0;
  quizAnswers = new Array(count).fill(null);
  quizWrong = [];
  quizSubmitted = false;

  document.getElementById('quizSetup').style.display = 'none';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizArea').style.display = 'block';
  startTimer();
  renderQuestion();
};

const _origRenderQuestion = renderQuestion;
renderQuestion = function() {
  const q = quizQuestions[quizIndex];
  const typeMap = { single: '单选题', multi: '多选题', judge: '判断题', fill: '填空题' };
  const typeClass = q.type;
  const total = quizQuestions.length;
  const pct = ((quizIndex + 1) / total * 100).toFixed(0);

  let html = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <div class="quiz-timer" id="quizTimerDisplay">⏱ 00:00</div>
      <span class="q-type ${typeClass}">${typeMap[q.type]}</span>
    </div>
    ${renderQuestionGrid()}
    <div class="quiz-progress">
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <span class="progress-text">${quizIndex+1} / ${total}</span>
    </div>
    <div class="question-text">${q.q}</div>
  `;

  if (q.type === 'single') {
    const labels = ['A','B','C','D','E','F'];
    html += `<div class="options-list">` + q.opts.map((o,i) => {
      let cls = quizSubmitted ? (i === q.ans ? 'correct' : (quizAnswers[quizIndex] === i ? 'wrong' : '')) : (quizAnswers[quizIndex] === i ? 'selected' : '');
      return `<div class="option-item ${cls}" onclick="${quizSubmitted?'':'selectOption('+i+')'}"><span class="option-label">${labels[i]}</span><span>${o}</span></div>`;
    }).join('') + `</div>`;
  } else if (q.type === 'multi') {
    const labels = ['A','B','C','D','E','F'];
    const cur = quizAnswers[quizIndex] || [];
    html += `<div class="options-list">` + q.opts.map((o,i) => {
      const isSelected = cur.includes(i);
      let cls = quizSubmitted
        ? (q.ans.includes(i) ? 'correct' : (isSelected ? 'wrong' : ''))
        : (isSelected ? 'selected' : '');
      return `<div class="option-item ${cls}" onclick="${quizSubmitted?'':'toggleMulti('+i+')'}"><span class="option-label">${labels[i]}</span><span>${o}</span></div>`;
    }).join('') + `</div>`;
  } else if (q.type === 'judge') {
    const cur = quizAnswers[quizIndex];
    const tCls = quizSubmitted ? (q.ans === true ? 'correct' : (cur === true ? 'wrong' : '')) : (cur === true ? 'selected' : '');
    const fCls = quizSubmitted ? (q.ans === false ? 'correct' : (cur === false ? 'wrong' : '')) : (cur === false ? 'selected' : '');
    html += `<div class="judge-btns">
      <div class="judge-btn ${tCls}" onclick="${quizSubmitted?'':'judgeAnswer(true)'}">✓ 正确</div>
      <div class="judge-btn ${fCls}" onclick="${quizSubmitted?'':'judgeAnswer(false)'}">✗ 错误</div>
    </div>`;
  } else if (q.type === 'fill') {
    const val = quizAnswers[quizIndex] || '';
    html += `<input class="fill-input" id="fillInput" value="${val}" placeholder="请输入答案..." ${quizSubmitted?'disabled':''}>`;
  }

  // Explanation
  if (quizSubmitted) {
    const isCorrect = checkAnswer(quizIndex);
    const labels = ['A','B','C','D','E','F'];
    let correctStr = '';
    if (q.type === 'single') correctStr = labels[q.ans];
    else if (q.type === 'multi') correctStr = q.ans.map(i=>labels[i]).join('、');
    else if (q.type === 'judge') correctStr = q.ans ? '正确' : '错误';
    else correctStr = q.ans;

    html += `
      <div class="answer-explanation show ${isCorrect ? 'correct-bg' : 'wrong-bg'}">
        <h4>${isCorrect ? '✅ 回答正确！' : '❌ 回答错误'}</h4>
        ${!isCorrect ? `<p>正确答案：<span class="correct-answer">${correctStr}</span></p>` : ''}
        <p><strong>解析：</strong>${q.exp}</p>
      </div>
    `;
  }

  // Buttons
  html += `<div class="quiz-btns">`;
  if (!quizSubmitted) {
    html += `<button class="btn-submit" onclick="submitAnswer()">提交答案 (Enter)</button>`;
  } else {
    html += `<span style="font-size:.8em;color:var(--text-light);align-self:center">← → 键切换题目</span>`;
    if (quizIndex < quizQuestions.length - 1) {
      html += `<button class="btn-next" onclick="nextQuestion()">下一题 →</button>`;
    } else {
      html += `<button class="btn-next" onclick="showResult()">查看成绩</button>`;
    }
  }
  html += `</div>`;

  document.getElementById('quizArea').innerHTML = html;
};

// 增强结果页面：显示用时
const _origShowResult = showResult;
showResult = function() {
  stopTimer();
  document.getElementById('quizArea').style.display = 'none';
  const result = document.getElementById('quizResult');
  result.style.display = 'block';

  const correct = quizQuestions.length - quizWrong.length;
  const score = Math.round(correct / quizQuestions.length * 100);
  const cls = score >= 80 ? 'high' : score >= 60 ? 'mid' : 'low';
  const timeStr = formatTime(quizSeconds);

  let html = `
    <h2>📊 测验结果</h2>
    <div class="score-circle ${cls}">${score}<span>分</span></div>
    <div style="font-size:.9em;color:var(--text-light);margin-bottom:10px">⏱ 用时：${timeStr}</div>
    <div class="result-stats">
      <div class="stat-item"><div class="stat-num" style="color:var(--success)">${correct}</div><div class="stat-label">正确</div></div>
      <div class="stat-item"><div class="stat-num" style="color:var(--danger)">${quizWrong.length}</div><div class="stat-label">错误</div></div>
      <div class="stat-item"><div class="stat-num">${quizQuestions.length}</div><div class="stat-label">总题数</div></div>
      <div class="stat-item"><div class="stat-num">${Math.round(quizSeconds/quizQuestions.length)}s</div><div class="stat-label">平均每题</div></div>
    </div>
  `;

  if (quizWrong.length > 0) {
    html += `<div class="wrong-review"><h3>❌ 错题回顾</h3>`;
    quizWrong.forEach(idx => {
      const q = quizQuestions[idx];
      const labels = ['A','B','C','D','E','F'];
      let correctStr = '';
      if (q.type === 'single') correctStr = labels[q.ans];
      else if (q.type === 'multi') correctStr = q.ans.map(i=>labels[i]).join('、');
      else if (q.type === 'judge') correctStr = q.ans ? '正确' : '错误';
      else correctStr = q.ans;
      html += `
        <div class="wrong-item">
          <p><strong>题目：</strong>${q.q}</p>
          <p class="correct-answer">正确答案：${correctStr}</p>
          <p><strong>解析：</strong>${q.exp}</p>
        </div>
      `;
    });
    html += `</div>`;
  }

  html += `
    <div style="margin-top:20px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button class="start-quiz-btn" onclick="resetQuiz()">再来一次</button>
      <button class="start-quiz-btn" style="background:var(--success)" onclick="reviewWrong()">只练错题</button>
    </div>
  `;

  result.innerHTML = html;
};
