(function () {
  'use strict';

  /* ==========================================================================
     1. STORAGE, CONSTANTS & DEFENSIVE DATA NORMALIZATION
     ========================================================================== */
  const STORAGE_KEY = 'ict1001_tutor_state_v1';

  const LECTURE_SHORT_LABELS = {
    lec6: 'Bài 6: LaTeX',
    lec7: 'Bài 7: Python Cơ bản',
    lec8: 'Bài 8: Logic & List',
    lec9: 'Bài 9: Hàm, NumPy & Matplotlib'
  };

  const DIFFICULTY_META = {
    foundation: {
      key: 'foundation',
      label: 'Nền tảng',
      badgeClass: 'diff-foundation',
      desc: 'Kiến thức cốt lõi & cú pháp cơ bản cần chắc chắn lấy trọn điểm.'
    },
    target8: {
      key: 'target8',
      label: 'Phân hóa mốc 8đ',
      badgeClass: 'diff-target8',
      desc: 'Tầng quyết định mốc 8.0/10: trace nhiều bước & tránh bẫy phòng thi USTH.'
    },
    advanced: {
      key: 'advanced',
      label: 'Vận dụng cao 9–10đ',
      badgeClass: 'diff-advanced',
      desc: 'Câu tổng hợp nhiều khái niệm dành cho mục tiêu bứt phá 9.0–10.0.'
    }
  };

  const SKILL_GROUPS = [
    {
      key: 'concept',
      label: 'Lý thuyết',
      fullLabel: 'Lý thuyết & Khái niệm',
      desc: 'Hiểu bản chất câu lệnh, kiểu dữ liệu, môi trường LaTeX & thư viện Python.'
    },
    {
      key: 'trace',
      label: 'Trace Code',
      fullLabel: 'Trace Code & Dự đoán Output',
      desc: 'Lập bảng vết biến qua vòng lặp, rẽ nhánh, slicing và hàm.'
    },
    {
      key: 'trap',
      label: 'Bẫy cú pháp',
      fullLabel: 'Bẫy cú pháp & Phòng thi',
      desc: 'Nhận diện các lỗi sai kinh điển dễ mất điểm oan trong đề thi.'
    },
    {
      key: 'coding',
      label: 'Viết Code / LaTeX',
      fullLabel: 'Viết Code Python & LaTeX',
      desc: 'Tự viết hàm, xử lý mảng NumPy, vẽ biểu đồ Matplotlib & soạn tài liệu LaTeX.'
    }
  ];

  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHtml(html) {
    return String(html || '')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stripOptionPrefix(optText) {
    return String(optText == null ? '' : optText).replace(/^\s*[A-Da-d][\.\)]\s+/, '');
  }

  function round2(num) {
    return Math.round((Number(num) || 0) * 100) / 100;
  }

  function formatScore(num) {
    return round2(num).toFixed(2);
  }

  function cssEscape(val) {
    const s = String(val == null ? '' : val);
    if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
      return CSS.escape(s);
    }
    return s.replace(/["\\]/g, '\\$&');
  }

  function mapSkillGroup(rawSkill, qType) {
    const s = String(rawSkill || '').toLowerCase().trim();
    if (s === 'trace' || s.includes('trace') || s.includes('output')) {
      return 'trace';
    }
    if (s === 'trap' || s === 'syntax' || s.includes('trap') || s.includes('syntax') || s.includes('debug')) {
      return 'trap';
    }
    if (s === 'coding' || s === 'latex' || s === 'code' || s.includes('cod') || s.includes('latex') || qType === 'essay') {
      return s === 'concept' ? 'concept' : 'coding';
    }
    return 'concept';
  }

  function mapDifficultyKey(rawDiff) {
    const d = String(rawDiff || '').toLowerCase().trim();
    if (d === 'advanced' || d.includes('adv') || d.includes('9')) return 'advanced';
    if (d === 'target8' || d.includes('target') || d.includes('8')) return 'target8';
    return 'foundation';
  }

  function loadNormalizedData() {
    const raw = (typeof window !== 'undefined' && window.TUTOR_DATA) ? window.TUTOR_DATA : {};
    const missingParts = [];
    if (!Array.isArray(raw.lectures67) || raw.lectures67.length === 0) {
      missingParts.push('data/lectures-6-7.js');
    }
    if (!Array.isArray(raw.lectures89) || raw.lectures89.length === 0) {
      missingParts.push('data/lectures-8-9.js');
    }
    if (!raw.exam || !Array.isArray(raw.exam.mcq)) {
      missingParts.push('data/exam-bank.js');
    }

    const rawLectures = [
      ...(Array.isArray(raw.lectures67) ? raw.lectures67 : []),
      ...(Array.isArray(raw.lectures89) ? raw.lectures89 : [])
    ];

    const lectures = rawLectures.map(function (lec, lecIdx) {
      const lecId = String(lec && lec.id ? lec.id : 'lec' + (6 + lecIdx));
      const number = Number(lec && lec.number ? lec.number : 6 + lecIdx);
      const topics = Array.isArray(lec && lec.topics) ? lec.topics.map(function (t, tIdx) {
        const topicId = String(t && t.id ? t.id : lecId + '-t' + (tIdx + 1));
        const examples = Array.isArray(t && t.examples) ? t.examples.map(function (ex, exIdx) {
          return {
            key: topicId + '-example-' + exIdx,
            title: String((ex && ex.title) || 'Ví dụ minh họa ' + (exIdx + 1)),
            language: String((ex && ex.language) || (lecId === 'lec6' ? 'latex' : 'python')),
            code: String((ex && ex.code) || ''),
            predictionPrompt: String((ex && ex.predictionPrompt) || 'Hãy tự dự đoán kết quả trước khi mở đáp án & giải thích từng bước:'),
            expectedOutput: String((ex && ex.expectedOutput) || ''),
            stepByStep: Array.isArray(ex && ex.stepByStep) ? ex.stepByStep.map(String) : []
          };
        }) : [];

        const commonMistakes = Array.isArray(t && t.commonMistakes) ? t.commonMistakes.map(function (m) {
          return {
            mistake: String((m && m.mistake) || 'Lỗi thường gặp'),
            wrongCode: String((m && m.wrongCode) || ''),
            rightCode: String((m && m.rightCode) || ''),
            why: String((m && m.why) || '')
          };
        }) : [];

        const miniExercises = Array.isArray(t && t.miniExercises) ? t.miniExercises.map(function (mx, mxIdx) {
          const exType = String((mx && mx.type) || 'code').toLowerCase();
          const lang = String((mx && mx.language) || (lecId === 'lec6' ? 'latex' : 'python')).toLowerCase();
          const checks = Array.isArray(mx && mx.checks) ? mx.checks.map(function (chk, chkIdx) {
            return {
              label: String((chk && chk.label) || ('Tiêu chí ' + (chkIdx + 1))),
              mustMatchAny: Array.isArray(chk && chk.mustMatchAny) ? chk.mustMatchAny.map(String) : []
            };
          }) : [];
          return {
            id: String((mx && mx.id) || (topicId + '-ex' + (mxIdx + 1))),
            type: exType,
            language: lang,
            question: String((mx && mx.question) || ''),
            code: String((mx && mx.code) || ''),
            starterCode: String((mx && mx.starterCode) || ''),
            checks: checks,
            sampleSolution: String((mx && mx.sampleSolution) || ''),
            options: Array.isArray(mx && mx.options) ? mx.options.map(String) : [],
            correctIndex: typeof (mx && mx.correctIndex) === 'number' ? mx.correctIndex : 0,
            acceptedAnswers: Array.isArray(mx && mx.acceptedAnswers) ? mx.acceptedAnswers.map(String) : [],
            hints: Array.isArray(mx && mx.hints) ? mx.hints.map(String) : [],
            explanation: String((mx && mx.explanation) || '')
          };
        }) : [];

        const plainTheory = stripHtml(t && t.theoryHtml);
        const searchBlob = [
          t && t.title,
          plainTheory,
          t && t.tutorTip,
          commonMistakes.map(function (cm) { return cm.mistake + ' ' + cm.wrongCode + ' ' + cm.rightCode + ' ' + cm.why; }).join(' '),
          examples.map(function (e) { return e.title + ' ' + e.code; }).join(' ')
        ].join(' ').toLowerCase();

        return {
          id: topicId,
          lectureId: lecId,
          lectureNumber: number,
          indexInLecture: tIdx + 1,
          title: String((t && t.title) || ('Chuyên đề ' + (tIdx + 1))),
          theoryHtml: String((t && t.theoryHtml) || '<p>Đang cập nhật nội dung lý thuyết.</p>'),
          plainTheory: plainTheory,
          tutorTip: String((t && t.tutorTip) || ''),
          examples: examples,
          commonMistakes: commonMistakes,
          miniExercises: miniExercises,
          searchBlob: searchBlob
        };
      }) : [];

      return {
        id: lecId,
        number: number,
        shortLabel: LECTURE_SHORT_LABELS[lecId] || ('Bài ' + number),
        title: String((lec && lec.title) || ('Lecture ' + number)),
        viTitle: String((lec && lec.viTitle) || LECTURE_SHORT_LABELS[lecId] || ('Bài giảng ' + number)),
        summary: String((lec && lec.summary) || ''),
        examWeight: String((lec && lec.examWeight) || '25%'),
        checklist: Array.isArray(lec && lec.checklist) ? lec.checklist.map(String) : [],
        topics: topics
      };
    });

    const rawExam = raw.exam || {};
    const rawMeta = rawExam.meta || {};
    const examMeta = {
      title: String(rawMeta.title || 'Đề Kiểm Tra Tổng Hợp ICT1.001 (Lectures 6–9)'),
      subtitle: String(rawMeta.subtitle || '20 câu Trắc nghiệm (6.0đ) + 5 câu Tự luận (4.0đ) • Chuẩn phân hóa mục tiêu 8.0+'),
      durationMinutes: Number(rawMeta.durationMinutes) || 60,
      totalPoints: Number(rawMeta.totalPoints) || 10,
      targetScore: Number(rawMeta.targetScore) || 8.0
    };

    const mcq = Array.isArray(rawExam.mcq) ? rawExam.mcq.map(function (q, idx) {
      return {
        qType: 'mcq',
        id: String((q && q.id) || ('mcq-' + String(idx + 1).padStart(2, '0'))),
        number: Number((q && q.number) || (idx + 1)),
        displayNumber: idx + 1,
        lectureId: String((q && q.lectureId) || 'lec6'),
        topicTag: String((q && q.topicTag) || 'Tổng hợp'),
        skill: String((q && q.skill) || 'concept'),
        skillGroup: mapSkillGroup(q && q.skill, 'mcq'),
        difficulty: mapDifficultyKey(q && q.difficulty),
        points: Number((q && q.points) || 0.3),
        question: String((q && q.question) || ''),
        code: String((q && q.code) || ''),
        options: Array.isArray(q && q.options) ? q.options.map(String) : ['', '', '', ''],
        correctIndex: typeof (q && q.correctIndex) === 'number' ? q.correctIndex : 0,
        hints: Array.isArray(q && q.hints) ? q.hints.map(String) : [],
        explanation: String((q && q.explanation) || ''),
        trapNote: String((q && q.trapNote) || '')
      };
    }) : [];

    const essay = Array.isArray(rawExam.essay) ? rawExam.essay.map(function (q, idx) {
      const rubric = Array.isArray(q && q.rubric) ? q.rubric.map(function (r, rIdx) {
        return {
          id: String((r && r.id) || ('e' + (idx + 1) + '-r' + (rIdx + 1))),
          criterion: String((r && r.criterion) || ('Tiêu chí ' + (rIdx + 1))),
          points: Number((r && r.points) || 0.2),
          mustMatchAny: Array.isArray(r && r.mustMatchAny) ? r.mustMatchAny.map(String) : [],
          feedbackIfMissing: String((r && r.feedbackIfMissing) || 'Hãy kiểm tra lại yêu cầu của tiêu chí này trong bài làm.')
        };
      }) : [];

      return {
        qType: 'essay',
        id: String((q && q.id) || ('essay-' + String(idx + 1).padStart(2, '0'))),
        number: Number((q && q.number) || (idx + 1)),
        displayNumber: mcq.length + idx + 1,
        essayIndex: idx + 1,
        lectureId: String((q && q.lectureId) || 'lec6'),
        topicTag: String((q && q.topicTag) || 'Tự luận'),
        skill: String((q && q.skill) || 'coding'),
        skillGroup: mapSkillGroup(q && q.skill, 'essay'),
        difficulty: mapDifficultyKey(q && q.difficulty),
        points: Number((q && q.points) || 0.8),
        title: String((q && q.title) || ('Bài tự luận ' + (idx + 1))),
        prompt: String((q && q.prompt) || ''),
        starterCode: String((q && q.starterCode) || ''),
        hints: Array.isArray(q && q.hints) ? q.hints.map(String) : [],
        rubric: rubric,
        sampleSolution: String((q && q.sampleSolution) || ''),
        traceOrExplanation: String((q && q.traceOrExplanation) || '')
      };
    }) : [];

    return {
      missingParts: missingParts,
      lectures: lectures,
      exam: {
        meta: examMeta,
        mcq: mcq,
        essay: essay
      }
    };
  }

  /* ==========================================================================
     2. STATE MANAGEMENT & PERSISTENCE
     ========================================================================== */
  function createDefaultExamSession(durationMinutes, essayList) {
    const initialEssays = {};
    (essayList || []).forEach(function (eq) {
      if (eq.starterCode) {
        initialEssays[eq.id] = eq.starterCode;
      }
    });
    return {
      mode: 'coaching',
      filter: 'all',
      submitted: false,
      remainingSeconds: (Number(durationMinutes) || 60) * 60,
      mcqAnswers: {},
      essayAnswers: initialEssays,
      essayEdited: {},
      flagged: {},
      hintsShown: {},
      gradedItems: {},
      rubricOverrides: {},
      retrySubset: null
    };
  }

  function loadPersistedState(data) {
    const defaultLecId = (data.lectures[0] && data.lectures[0].id) || 'lec6';
    const fallback = {
      theme: 'light',
      activeTab: 'learn',
      activeLectureId: defaultLecId,
      topicFilter: 'all',
      learnSearch: '',
      masteredTopics: {},
      checklists: {},
      miniExercises: {},
      revealedExamples: {},
      examSession: createDefaultExamSession(data.exam.meta.durationMinutes, data.exam.essay),
      examHistory: []
    };

    try {
      const rawJson = window.localStorage.getItem(STORAGE_KEY);
      if (!rawJson) return fallback;
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== 'object') return fallback;

      const mergedSession = Object.assign(
        createDefaultExamSession(data.exam.meta.durationMinutes, data.exam.essay),
        parsed.examSession || {}
      );

      // Ensure any new essay with starterCode has default starter text if never set
      data.exam.essay.forEach(function (eq) {
        if (mergedSession.essayAnswers[eq.id] === undefined && eq.starterCode) {
          mergedSession.essayAnswers[eq.id] = eq.starterCode;
        }
      });

      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        activeTab: ['learn', 'exam', 'eval'].includes(parsed.activeTab) ? parsed.activeTab : 'learn',
        activeLectureId: parsed.activeLectureId || defaultLecId,
        topicFilter: ['all', 'unmastered', 'mastered'].includes(parsed.topicFilter) ? parsed.topicFilter : 'all',
        learnSearch: '',
        masteredTopics: parsed.masteredTopics && typeof parsed.masteredTopics === 'object' ? parsed.masteredTopics : {},
        checklists: parsed.checklists && typeof parsed.checklists === 'object' ? parsed.checklists : {},
        miniExercises: parsed.miniExercises && typeof parsed.miniExercises === 'object' ? parsed.miniExercises : {},
        revealedExamples: parsed.revealedExamples && typeof parsed.revealedExamples === 'object' ? parsed.revealedExamples : {},
        examSession: mergedSession,
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch (_err) {
      return fallback;
    }
  }

  let DATA = null;
  let STATE = null;
  let timerIntervalId = null;
  let timerRunning = false;

  function saveState() {
    if (!STATE) return;
    try {
      const serializable = {
        theme: STATE.theme,
        activeTab: STATE.activeTab,
        activeLectureId: STATE.activeLectureId,
        topicFilter: STATE.topicFilter,
        masteredTopics: STATE.masteredTopics,
        checklists: STATE.checklists,
        miniExercises: STATE.miniExercises,
        revealedExamples: STATE.revealedExamples,
        examSession: STATE.examSession,
        examHistory: STATE.examHistory
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch (_err) {
      // Ignore storage quota / privacy mode restrictions gracefully
    }
  }

  /* ==========================================================================
     3. STATIC DOM REFERENCES (100% MATCHED TO index.html)
     ========================================================================== */
  function getDomRefs() {
    return {
      appHeader: document.getElementById('app-header'),
      brandHomeBtn: document.getElementById('brand-home-btn'),
      navTabLearn: document.getElementById('nav-tab-learn'),
      badgeLearnProgress: document.getElementById('badge-learn-progress'),
      navTabExam: document.getElementById('nav-tab-exam'),
      badgeExamStatus: document.getElementById('badge-exam-status'),
      navTabEval: document.getElementById('nav-tab-eval'),
      badgeEvalScore: document.getElementById('badge-eval-score'),
      btnOpenTutor: document.getElementById('btn-open-tutor'),
      btnThemeToggle: document.getElementById('btn-theme-toggle'),
      themeToggleIcon: document.getElementById('theme-toggle-icon'),
      themeToggleLabel: document.getElementById('theme-toggle-label'),
      dataWarningBanner: document.getElementById('data-warning-banner'),
      toastContainer: document.getElementById('toast-container'),

      // Tab 1: Learn
      viewLearn: document.getElementById('view-learn'),
      lectureSwitcher: document.getElementById('lecture-switcher'),
      learnSidebar: document.getElementById('learn-sidebar'),
      learnSearchInput: document.getElementById('learn-search-input'),
      learnSearchClear: document.getElementById('learn-search-clear'),
      topicFilterBar: document.getElementById('topic-filter-bar'),
      topicNavList: document.getElementById('topic-nav-list'),
      lectureChecklistCard: document.getElementById('lecture-checklist-card'),
      checklistProgressText: document.getElementById('checklist-progress-text'),
      btnResetChecklist: document.getElementById('btn-reset-checklist'),
      lectureChecklistItems: document.getElementById('lecture-checklist-items'),
      learnContentArea: document.getElementById('learn-content-area'),
      lectureHero: document.getElementById('lecture-hero'),
      learnSearchSummary: document.getElementById('learn-search-summary'),
      topicsContainer: document.getElementById('topics-container'),

      // Tab 2: Exam
      viewExam: document.getElementById('view-exam'),
      examHeaderCard: document.getElementById('exam-header-card'),
      examMetaTitle: document.getElementById('exam-meta-title'),
      examMetaSubtitle: document.getElementById('exam-meta-subtitle'),
      btnModeCoaching: document.getElementById('btn-mode-coaching'),
      btnModeTimed: document.getElementById('btn-mode-timed'),
      examModeDesc: document.getElementById('exam-mode-desc'),
      examTimerBox: document.getElementById('exam-timer-box'),
      examTimerDisplay: document.getElementById('exam-timer-display'),
      btnTimerToggle: document.getElementById('btn-timer-toggle'),
      examAnsweredSummary: document.getElementById('exam-answered-summary'),
      btnSubmitExam: document.getElementById('btn-submit-exam'),
      btnRetryWrong: document.getElementById('btn-retry-wrong'),
      btnResetExam: document.getElementById('btn-reset-exam'),
      examResultBanner: document.getElementById('exam-result-banner'),
      examSidebar: document.getElementById('exam-sidebar'),
      examFilterBar: document.getElementById('exam-filter-bar'),
      examNavMcq: document.getElementById('exam-nav-mcq'),
      examNavEssay: document.getElementById('exam-nav-essay'),
      examQuestionsContainer: document.getElementById('exam-questions-container'),

      // Tab 3: Evaluation
      viewEval: document.getElementById('view-eval'),
      evalHeroGrid: document.getElementById('eval-hero-grid'),
      evalScoreCard: document.getElementById('eval-score-card'),
      evalMasteryCard: document.getElementById('eval-mastery-card'),
      evalMiniCard: document.getElementById('eval-mini-card'),
      evalAttemptsStatCard: document.getElementById('eval-attempts-stat-card'),
      evalBreakdownLectures: document.getElementById('eval-breakdown-lectures'),
      evalBreakdownSkills: document.getElementById('eval-breakdown-skills'),
      evalSkillRadar: document.getElementById('eval-skill-radar'),
      evalBreakdownDifficulty: document.getElementById('eval-breakdown-difficulty'),
      evalRecommendations: document.getElementById('eval-recommendations'),
      evalHistoryContainer: document.getElementById('eval-history-container'),
      btnClearHistory: document.getElementById('btn-clear-history'),
      btnEvalStartExam: document.getElementById('btn-eval-start-exam'),

      // Floating Tutor Drawer
      tutorFab: document.getElementById('tutor-fab'),
      tutorDrawerBackdrop: document.getElementById('tutor-drawer-backdrop'),
      tutorDrawer: document.getElementById('tutor-drawer'),
      btnCloseTutor: document.getElementById('btn-close-tutor'),
      tutorQueryInput: document.getElementById('tutor-query-input'),
      tutorQueryClear: document.getElementById('tutor-query-clear'),
      tutorQuickChips: document.getElementById('tutor-quick-chips'),
      tutorResultsContainer: document.getElementById('tutor-results-container'),
      tutorTraceCheatsheet: document.getElementById('tutor-trace-cheatsheet'),
      btnToggleCheatsheet: document.getElementById('btn-toggle-cheatsheet'),
      tutorCheatsheetBody: document.getElementById('tutor-cheatsheet-body'),

      // Mobile Sticky Bottom Nav & Cross-Browser Device/Sync Modal
      btnOpenDevices: document.getElementById('btn-open-devices'),
      deviceModalBackdrop: document.getElementById('device-modal-backdrop'),
      deviceModal: document.getElementById('device-modal'),
      btnCloseDevices: document.getElementById('btn-close-devices'),
      lanQrBox: document.getElementById('lan-qr-box'),
      lanQrCaption: document.getElementById('lan-qr-caption'),
      lanUrlsList: document.getElementById('lan-urls-list'),
      btnCopyFirewall: document.getElementById('btn-copy-firewall'),
      btnExportFile: document.getElementById('btn-export-file'),
      btnExportCopy: document.getElementById('btn-export-copy'),
      btnImportFileTrigger: document.getElementById('btn-import-file-trigger'),
      importFileInput: document.getElementById('import-file-input'),
      syncCodeTextarea: document.getElementById('sync-code-textarea'),
      btnImportPaste: document.getElementById('btn-import-paste'),
      mobileBottomNav: document.getElementById('mobile-bottom-nav'),
      mnavLearn: document.getElementById('mnav-learn'),
      mnavExam: document.getElementById('mnav-exam'),
      mnavEval: document.getElementById('mnav-eval'),
      mnavTutor: document.getElementById('mnav-tutor')
    };
  }

  let DOM = null;

  /* ==========================================================================
     4. UTILITIES: KATEX SAFE RENDERING, TOASTS, TOPIC MATCHING
     ========================================================================== */
  function renderMathSafe(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          throwOnError: false
        });
      } catch (_err) {
        // Offline or malformed expression fallback: leave raw text readable
      }
    }
  }

  window.__onKatexReady = function () {
    if (typeof document !== 'undefined' && document.body) {
      renderMathSafe(document.body);
    }
  };

  function showToast(message) {
    if (!DOM || !DOM.toastContainer) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    DOM.toastContainer.appendChild(item);
    setTimeout(function () {
      if (item.parentNode) {
        item.parentNode.removeChild(item);
      }
    }, 3200);
  }

  function renderQuickInsertBar(targetKind, targetId, isLight) {
    const keys = [
      { label: 'Tab ⇥', insert: '    ', title: 'Thụt lề 4 dấu cách (Python indent)' },
      { label: '\\', insert: '\\', title: 'Dấu gạch chéo ngược LaTeX \\' },
      { label: '{', insert: '{', title: 'Ngoặc nhọn mở {' },
      { label: '}', insert: '}', title: 'Ngoặc nhọn đóng }' },
      { label: '[', insert: '[', title: 'Ngoặc vuông mở [' },
      { label: ']', insert: ']', title: 'Ngoặc vuông đóng ]' },
      { label: '(', insert: '(', title: 'Ngoặc tròn mở (' },
      { label: ')', insert: ')', title: 'Ngoặc tròn đóng )' },
      { label: '_', insert: '_', title: 'Dấu gạch dưới / chỉ số dưới _' },
      { label: '^', insert: '^', title: 'Dấu mũ LaTeX ^' },
      { label: ':', insert: ':', title: 'Dấu hai chấm Python :' },
      { label: '==', insert: '==', title: 'Toán tử so sánh bằng ==' }
    ];

    return (
      '<div class="quick-insert-bar ' + (isLight ? 'quick-insert-bar-light' : '') + '" role="toolbar" aria-label="Thanh chèn nhanh ký tự Code &amp; LaTeX">' +
        '<span class="qi-label">Chèn nhanh:</span>' +
        keys.map(function (k) {
          return (
            '<button type="button" class="qi-btn" data-action="quick-insert" data-qi-kind="' + escapeHtml(targetKind) + '" data-qi-target="' + escapeHtml(targetId) + '" data-qi-val="' + escapeHtml(k.insert) + '" title="' + escapeHtml(k.title) + '">' +
              escapeHtml(k.label) +
            '</button>'
          );
        }).join('') +
      '</div>'
    );
  }

  /* ==========================================================================
     PURE-JS QR CODE SVG GENERATOR (ISO/IEC 18004 Byte Mode, ECC Level L, V1-5)
     ========================================================================== */
  function generateQrSvg(text) {
    const utf8 = Array.from(new TextEncoder().encode(String(text || '')));
    // Versions 1..5 ECC Level L single-block specs: [version, dataCodewords, ecCodewords, alignCenter]
    const VERSIONS = [
      [1, 19, 7, []],
      [2, 34, 10, [6, 18]],
      [3, 55, 15, [6, 22]],
      [4, 80, 20, [6, 26]],
      [5, 108, 26, [6, 30]]
    ];

    let spec = null;
    for (let i = 0; i < VERSIONS.length; i++) {
      if (utf8.length + 2 <= VERSIONS[i][1]) {
        spec = VERSIONS[i];
        break;
      }
    }
    if (!spec) {
      return '<div class="sidebar-hint">URL quá dài để tạo QR cục bộ — hãy dùng nút Copy Link bên cạnh.</div>';
    }

    const ver = spec[0];
    const dataCap = spec[1];
    const ecLen = spec[2];
    const alignCoords = spec[3];
    const size = ver * 4 + 17;

    // 1. Encode Byte-mode bit stream
    const bits = [];
    function pushBits(val, len) {
      for (let b = len - 1; b >= 0; b--) {
        bits.push((val >>> b) & 1);
      }
    }
    pushBits(0x4, 4); // Byte mode indicator 0100
    pushBits(utf8.length, 8); // Character count (8 bits for V1-9)
    utf8.forEach(function (byte) { pushBits(byte, 8); });
    const maxDataBits = dataCap * 8;
    const terminator = Math.min(4, maxDataBits - bits.length);
    pushBits(0, terminator);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataBytes.length < dataCap) {
      dataBytes.push(padBytes[padIdx % 2]);
      padIdx += 1;
    }

    // 2. Reed-Solomon ECC over GF(256) with primitive polynomial 0x11d
    const gfExp = new Uint8Array(512);
    const gfLog = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      gfExp[i] = x;
      gfLog[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) gfExp[i] = gfExp[i - 255];

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return gfExp[gfLog[a] + gfLog[b]];
    }

    let gen = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(gen.length + 1).fill(0);
      const factor = gfExp[i];
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], factor);
      }
      gen = next;
    }

    const rem = new Array(ecLen).fill(0);
    dataBytes.forEach(function (byte) {
      const factor = byte ^ rem.shift();
      rem.push(0);
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    });

    const allCodewords = dataBytes.concat(rem);

    // 3. Matrix construction & function patterns
    const modules = Array.from({ length: size }, function () { return new Array(size).fill(false); });
    const isFunc = Array.from({ length: size }, function () { return new Array(size).fill(false); });

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = !!dark;
      isFunc[r][c] = true;
    }

    function drawFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          setFunc(r0 + dr, c0 + dc, dist !== 2 && dist !== 4);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    for (let ia = 0; ia < alignCoords.length; ia++) {
      for (let ib = 0; ib < alignCoords.length; ib++) {
        const ar = alignCoords[ia];
        const ac = alignCoords[ib];
        if ((ar === 6 && ac === 6) || (ar === 6 && ac === size - 7) || (ar === size - 7 && ac === 6)) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setFunc(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    // Reserve format areas + dark module
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        isFunc[8][i] = true;
        isFunc[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) {
      isFunc[8][size - 1 - i] = true;
      isFunc[size - 1 - i][8] = true;
    }
    setFunc(size - 8, 8, true);

    // 4. Zigzag data placement + Mask 0 ((r + c) % 2 === 0)
    let bitIdx = 0;
    const totalBits = allCodewords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? (size - 1 - vert) : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!isFunc[r][c]) {
            let dark = false;
            if (bitIdx < totalBits) {
              dark = ((allCodewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
              bitIdx += 1;
            }
            if ((r + c) % 2 === 0) dark = !dark;
            modules[r][c] = dark;
          }
        }
      }
    }

    // 5. Write Format Information for Level L (01) + Mask 0 (000) -> data = 0b01000
    let remFmt = 0x08 << 10;
    for (let i = 14; i >= 10; i--) {
      if ((remFmt >>> i) & 1) remFmt ^= (0x537 << (i - 10));
    }
    const formatBits = ((0x08 << 10) | remFmt) ^ 0x5412;
    function fBit(i) { return ((formatBits >>> i) & 1) === 1; }

    for (let i = 0; i <= 5; i++) setFunc(8, i, fBit(i));
    setFunc(8, 7, fBit(6));
    setFunc(8, 8, fBit(7));
    setFunc(7, 8, fBit(8));
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, fBit(i));

    for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, fBit(i));
    for (let i = 8; i < 15; i++) setFunc(size - 15 + i, 8, fBit(i));
    setFunc(size - 8, 8, true);

    // 6. Render crisp SVG path
    const quiet = 2;
    const viewSize = size + quiet * 2;
    let pathData = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (modules[r][c]) {
          pathData += 'M' + (c + quiet) + ',' + (r + quiet) + 'h1v1h-1z';
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + viewSize + ' ' + viewSize + '" shape-rendering="crispEdges" role="img" aria-label="Mã QR mở trang web">' +
        '<rect width="' + viewSize + '" height="' + viewSize + '" fill="#ffffff" />' +
        '<path d="' + pathData + '" fill="#0f172a" />' +
      '</svg>'
    );
  }

  function copyTextSafe(text, okMsg) {
    const str = String(text || '');
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(str).then(function () {
        showToast(okMsg || '📋 Đã sao chép vào bộ nhớ tạm!');
      }).catch(function () {
        fallbackCopyExec(str, okMsg);
      });
    } else {
      fallbackCopyExec(str, okMsg);
    }
  }

  function fallbackCopyExec(str, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      showToast(okMsg || '📋 Đã sao chép vào bộ nhớ tạm!');
    } catch (_err) {
      showToast('Hãy bôi đen và nhấn Ctrl+C để sao chép.');
    }
    document.body.removeChild(ta);
  }

  function applyTheme(theme) {
    STATE.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', STATE.theme);
    if (DOM && DOM.themeToggleIcon && DOM.themeToggleLabel) {
      if (STATE.theme === 'dark') {
        DOM.themeToggleIcon.textContent = '☀️';
        DOM.themeToggleLabel.textContent = 'Sáng';
      } else {
        DOM.themeToggleIcon.textContent = '🌙';
        DOM.themeToggleLabel.textContent = 'Tối';
      }
    }
  }

  function getAllTopics() {
    const list = [];
    DATA.lectures.forEach(function (lec) {
      lec.topics.forEach(function (t) {
        list.push(t);
      });
    });
    return list;
  }

  function getActiveLecture() {
    if (!DATA.lectures.length) return null;
    const found = DATA.lectures.find(function (l) { return l.id === STATE.activeLectureId; });
    if (found) return found;
    STATE.activeLectureId = DATA.lectures[0].id;
    return DATA.lectures[0];
  }

  function findBestTopicForExamItem(examItem) {
    const targetLec = DATA.lectures.find(function (l) { return l.id === examItem.lectureId; }) || DATA.lectures[0];
    if (!targetLec || !targetLec.topics.length) return null;

    const queryText = [
      examItem.topicTag || '',
      examItem.title || '',
      examItem.trapNote || '',
      examItem.question || ''
    ].join(' ').toLowerCase();

    const tokens = queryText
      .split(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ\\]+/i)
      .filter(function (tok) { return tok.length >= 3; });

    let bestTopic = targetLec.topics[0];
    let bestScore = -1;

    targetLec.topics.forEach(function (topic) {
      let score = 0;
      const titleLower = topic.title.toLowerCase();
      tokens.forEach(function (tok) {
        if (titleLower.includes(tok)) score += 5;
        else if (topic.searchBlob.includes(tok)) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
      }
    });

    return {
      lectureId: targetLec.id,
      topicId: bestTopic.id,
      topicTitle: bestTopic.title,
      lectureShort: targetLec.shortLabel
    };
  }

  /* ==========================================================================
     5. SCORING & ANALYTICS ENGINE (RUBRIC REGEX + MANUAL OVERRIDES)
     ========================================================================== */
  function testRubricCriterionAuto(answerText, criterion) {
    const trimmed = String(answerText || '').trim();
    if (!trimmed) return false;
    const patterns = Array.isArray(criterion.mustMatchAny) ? criterion.mustMatchAny : [];
    if (!patterns.length) return false;

    for (let i = 0; i < patterns.length; i++) {
      const pat = patterns[i];
      if (!pat) continue;
      try {
        const rx = new RegExp(pat, 'im');
        if (rx.test(answerText)) {
          return true;
        }
      } catch (_err) {
        if (trimmed.toLowerCase().includes(String(pat).toLowerCase())) {
          return true;
        }
      }
    }
    return false;
  }

  function isEssayAnswered(essayQ) {
    const session = STATE.examSession;
    const rawAns = String(session.essayAnswers[essayQ.id] || '').trim();
    if (!rawAns) return false;
    if (session.essayEdited && session.essayEdited[essayQ.id]) return true;
    return rawAns !== String(essayQ.starterCode || '').trim();
  }

  function evaluateEssayQuestion(essayQ) {
    const session = STATE.examSession;
    const answerText = String(session.essayAnswers[essayQ.id] || '');
    const overridesForQ = (session.rubricOverrides && session.rubricOverrides[essayQ.id]) || {};
    const untouchedStarter = !session.essayEdited?.[essayQ.id] &&
      answerText.trim() === String(essayQ.starterCode || '').trim();

    let earned = 0;
    const criteriaResults = essayQ.rubric.map(function (r) {
      const autoMatched = untouchedStarter ? false : testRubricCriterionAuto(answerText, r);
      const hasManualOverride = typeof overridesForQ[r.id] === 'boolean';
      const passed = hasManualOverride ? overridesForQ[r.id] : autoMatched;
      if (passed) {
        earned += r.points;
      }
      return {
        id: r.id,
        criterion: r.criterion,
        points: r.points,
        autoMatched: autoMatched,
        hasManualOverride: hasManualOverride,
        passed: passed,
        feedbackIfMissing: r.feedbackIfMissing
      };
    });

    earned = Math.min(essayQ.points, round2(earned));
    return {
      earned: earned,
      maxPoints: essayQ.points,
      criteriaResults: criteriaResults
    };
  }

  function evaluateMcqQuestion(mcqQ) {
    const selected = STATE.examSession.mcqAnswers[mcqQ.id];
    const hasAnswer = typeof selected === 'number';
    const isCorrect = hasAnswer && selected === mcqQ.correctIndex;
    return {
      hasAnswer: hasAnswer,
      selected: selected,
      isCorrect: isCorrect,
      earned: isCorrect ? mcqQ.points : 0,
      maxPoints: mcqQ.points
    };
  }

  function computeFullExamEvaluation() {
    let mcqScore = 0;
    let mcqMax = 0;
    let mcqCorrectCount = 0;
    let answeredCount = 0;

    const mcqDetails = DATA.exam.mcq.map(function (q) {
      const res = evaluateMcqQuestion(q);
      mcqScore += res.earned;
      mcqMax += q.points;
      if (res.isCorrect) mcqCorrectCount += 1;
      if (res.hasAnswer) answeredCount += 1;
      return { question: q, result: res };
    });

    let essayScore = 0;
    let essayMax = 0;
    const essayDetails = DATA.exam.essay.map(function (q) {
      const res = evaluateEssayQuestion(q);
      essayScore += res.earned;
      essayMax += q.points;
      if (isEssayAnswered(q)) answeredCount += 1;
      return { question: q, result: res };
    });

    mcqScore = round2(mcqScore);
    essayScore = round2(essayScore);
    const totalScore = round2(mcqScore + essayScore);
    const totalMax = round2(mcqMax + essayMax) || 10;

    return {
      mcqScore: mcqScore,
      mcqMax: round2(mcqMax),
      mcqCorrectCount: mcqCorrectCount,
      essayScore: essayScore,
      essayMax: round2(essayMax),
      totalScore: totalScore,
      totalMax: totalMax,
      answeredCount: answeredCount,
      totalQuestions: DATA.exam.mcq.length + DATA.exam.essay.length,
      mcqDetails: mcqDetails,
      essayDetails: essayDetails
    };
  }

  function computeLearnMetrics() {
    let totalTopics = 0;
    let masteredCount = 0;
    let totalMini = 0;
    let attemptedMini = 0;
    let solvedMini = 0;

    DATA.lectures.forEach(function (lec) {
      lec.topics.forEach(function (t) {
        totalTopics += 1;
        if (STATE.masteredTopics[t.id]) masteredCount += 1;
        t.miniExercises.forEach(function (mx) {
          totalMini += 1;
          const st = STATE.miniExercises[mx.id];
          if (st && st.attempts > 0) attemptedMini += 1;
          if (st && st.solved) solvedMini += 1;
        });
      });
    });

    const miniAccuracy = attemptedMini > 0 ? Math.round((solvedMini / attemptedMini) * 100) : 0;
    return {
      totalTopics: totalTopics,
      masteredCount: masteredCount,
      totalMini: totalMini,
      attemptedMini: attemptedMini,
      solvedMini: solvedMini,
      miniAccuracy: miniAccuracy
    };
  }

  function updateHeaderBadges() {
    const learnMetrics = computeLearnMetrics();
    if (DOM.badgeLearnProgress) {
      DOM.badgeLearnProgress.textContent = learnMetrics.masteredCount + '/' + learnMetrics.totalTopics;
    }

    const bestScore = getBestOrCurrentScore();
    if (DOM.badgeExamStatus) {
      if (STATE.examSession.submitted) {
        const cur = computeFullExamEvaluation();
        DOM.badgeExamStatus.textContent = formatScore(cur.totalScore) + 'đ';
      } else {
        DOM.badgeExamStatus.textContent = 'Mốc ' + DATA.exam.meta.targetScore.toFixed(1) + 'đ';
      }
    }

    if (DOM.badgeEvalScore) {
      DOM.badgeEvalScore.textContent = bestScore !== null ? (formatScore(bestScore) + '/10') : '--/10';
    }
  }

  function getBestOrCurrentScore() {
    let best = null;
    if (STATE.examSession.submitted) {
      best = computeFullExamEvaluation().totalScore;
    }
    STATE.examHistory.forEach(function (h) {
      if (typeof h.totalScore === 'number') {
        if (best === null || h.totalScore > best) {
          best = h.totalScore;
        }
      }
    });
    return best;
  }

  /* ==========================================================================
     6. TAB NAVIGATION & CROSS-TAB JUMPING
     ========================================================================== */
  function switchTab(tabName) {
    const target = ['learn', 'exam', 'eval'].includes(tabName) ? tabName : 'learn';
    STATE.activeTab = target;
    saveState();

    const tabs = [
      { key: 'learn', btn: DOM.navTabLearn, mnav: DOM.mnavLearn, view: DOM.viewLearn },
      { key: 'exam', btn: DOM.navTabExam, mnav: DOM.mnavExam, view: DOM.viewExam },
      { key: 'eval', btn: DOM.navTabEval, mnav: DOM.mnavEval, view: DOM.viewEval }
    ];

    tabs.forEach(function (t) {
      const active = t.key === target;
      if (t.btn) {
        t.btn.classList.toggle('is-active', active);
        t.btn.setAttribute('aria-selected', active ? 'true' : 'false');
      }
      if (t.mnav) {
        t.mnav.classList.toggle('is-active', active);
      }
      if (t.view) {
        t.view.hidden = !active;
        t.view.classList.toggle('is-active', active);
      }
    });

    if (target === 'learn') {
      renderLearnView();
    } else if (target === 'exam') {
      renderExamView();
    } else if (target === 'eval') {
      renderEvalView();
    }
    updateHeaderBadges();
  }

  function navigateToTopic(lectureId, topicId) {
    closeTutorDrawer();
    if (lectureId && DATA.lectures.some(function (l) { return l.id === lectureId; })) {
      STATE.activeLectureId = lectureId;
    }
    STATE.learnSearch = '';
    STATE.topicFilter = 'all';
    if (DOM.learnSearchInput) DOM.learnSearchInput.value = '';
    if (DOM.learnSearchClear) DOM.learnSearchClear.hidden = true;

    switchTab('learn');

    requestAnimationFrame(function () {
      if (!topicId || !DOM.topicsContainer) return;
      const card = DOM.topicsContainer.querySelector('[data-topic-card="' + cssEscape(topicId) + '"]');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        card.classList.remove('is-highlighted');
        void card.offsetWidth;
        card.classList.add('is-highlighted');
      }
    });
  }

  /* ==========================================================================
     7. TAB 1 RENDERING: KIẾN THỨC (HỌC 1-1 CHI TIẾT)
     ========================================================================== */
  function renderLectureSwitcher() {
    if (!DOM.lectureSwitcher) return;
    if (!DATA.lectures.length) {
      DOM.lectureSwitcher.innerHTML = '';
      return;
    }

    const html = DATA.lectures.map(function (lec) {
      const total = lec.topics.length;
      const mastered = lec.topics.filter(function (t) { return !!STATE.masteredTopics[t.id]; }).length;
      const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      const isActive = lec.id === STATE.activeLectureId && !STATE.learnSearch.trim();

      return (
        '<button type="button" class="lecture-card ' + (isActive ? 'is-active' : '') + '" data-action="select-lecture" data-lecture-id="' + escapeHtml(lec.id) + '">' +
          '<div class="lecture-card-top">' +
            '<span class="lecture-num-badge">' + escapeHtml(lec.shortLabel) + '</span>' +
            '<span class="lecture-weight-pill">Tỷ trọng: ' + escapeHtml(lec.examWeight) + '</span>' +
          '</div>' +
          '<div class="lecture-card-title">' + escapeHtml(lec.viTitle) + '</div>' +
          '<div class="lecture-card-progress">' +
            '<div class="lecture-card-stats">' +
              '<span>Nắm vững: ' + mastered + '/' + total + ' chuyên đề</span>' +
              '<span>' + pct + '%</span>' +
            '</div>' +
            '<div class="mini-progress-track">' +
              '<div class="mini-progress-fill" style="width:' + pct + '%"></div>' +
            '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    DOM.lectureSwitcher.innerHTML = html;
  }

  function getFilteredTopicsForLearn() {
    const query = STATE.learnSearch.trim().toLowerCase();
    const filterMode = STATE.topicFilter;
    let pool = [];

    if (query) {
      pool = getAllTopics().filter(function (t) {
        return t.searchBlob.includes(query);
      });
    } else {
      const lec = getActiveLecture();
      pool = lec ? lec.topics.slice() : [];
    }

    if (filterMode === 'mastered') {
      pool = pool.filter(function (t) { return !!STATE.masteredTopics[t.id]; });
    } else if (filterMode === 'unmastered') {
      pool = pool.filter(function (t) { return !STATE.masteredTopics[t.id]; });
    }

    return pool;
  }

  function renderLearnSidebar(visibleTopics) {
    // Update filter pills active state
    if (DOM.topicFilterBar) {
      const pills = DOM.topicFilterBar.querySelectorAll('[data-topic-filter]');
      pills.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-topic-filter') === STATE.topicFilter);
      });
    }

    // Render topic jump-list
    if (DOM.topicNavList) {
      if (!visibleTopics.length) {
        DOM.topicNavList.innerHTML = '<p class="sidebar-hint">Không có chuyên đề phù hợp bộ lọc hiện tại.</p>';
      } else {
        DOM.topicNavList.innerHTML = visibleTopics.map(function (t) {
          const isMastered = !!STATE.masteredTopics[t.id];
          const codeLabel = t.lectureNumber + '.' + t.indexInLecture;
          return (
            '<button type="button" class="topic-nav-btn ' + (isMastered ? 'is-mastered' : '') + '" data-action="scroll-topic" data-lecture-id="' + escapeHtml(t.lectureId) + '" data-topic-id="' + escapeHtml(t.id) + '">' +
              '<span class="topic-nav-idx">' + (isMastered ? '✓ ' : '') + escapeHtml(codeLabel) + '</span>' +
              '<span class="topic-nav-title">' + escapeHtml(t.title) + '</span>' +
            '</button>'
          );
        }).join('');
      }
    }

    // Render Quick Revision Checklist for active lecture
    const lec = getActiveLecture();
    if (!lec || !DOM.lectureChecklistItems) return;

    const lecChecks = STATE.checklists[lec.id] || {};
    const totalItems = lec.checklist.length;
    let checkedCount = 0;
    lec.checklist.forEach(function (_txt, idx) {
      if (lecChecks[idx]) checkedCount += 1;
    });

    if (DOM.checklistProgressText) {
      DOM.checklistProgressText.textContent = checkedCount + '/' + totalItems + ' mục đã kiểm (' + lec.shortLabel + ')';
    }

    if (!totalItems) {
      DOM.lectureChecklistItems.innerHTML = '<p class="sidebar-hint">Chưa có mục checklist cho bài này.</p>';
    } else {
      DOM.lectureChecklistItems.innerHTML = lec.checklist.map(function (itemText, idx) {
        const checked = !!lecChecks[idx];
        return (
          '<label class="checklist-row ' + (checked ? 'is-checked' : '') + '">' +
            '<input type="checkbox" data-action="toggle-checklist" data-lecture-id="' + escapeHtml(lec.id) + '" data-check-idx="' + idx + '" ' + (checked ? 'checked' : '') + ' />' +
            '<span>' + escapeHtml(itemText) + '</span>' +
          '</label>'
        );
      }).join('');
    }
  }

  function renderLectureHero() {
    const lec = getActiveLecture();
    if (!DOM.lectureHero) return;
    if (!lec) {
      DOM.lectureHero.innerHTML = '<div class="empty-state-box">Đang chờ dữ liệu bài giảng...</div>';
      return;
    }

    const totalTopics = lec.topics.length;
    const mastered = lec.topics.filter(function (t) { return !!STATE.masteredTopics[t.id]; }).length;
    let miniTotal = 0;
    let miniSolved = 0;
    lec.topics.forEach(function (t) {
      t.miniExercises.forEach(function (mx) {
        miniTotal += 1;
        if (STATE.miniExercises[mx.id] && STATE.miniExercises[mx.id].solved) miniSolved += 1;
      });
    });

    const lecChecks = STATE.checklists[lec.id] || {};
    const checkDone = lec.checklist.filter(function (_x, i) { return !!lecChecks[i]; }).length;

    DOM.lectureHero.innerHTML =
      '<div class="hero-top-row">' +
        '<div class="hero-badges">' +
          '<span class="pill-tag pill-tag-brand">BÀI GIẢNG ' + escapeHtml(lec.number) + ' • USTH ICT1.001</span>' +
          '<span class="pill-tag pill-tag-gold">🎯 Trọng số đề thi: ' + escapeHtml(lec.examWeight) + '</span>' +
        '</div>' +
        '<div class="ex-actions-row">' +
          '<button type="button" class="btn btn-sm btn-outline" data-action="open-tutor-cheatsheet">🧭 Quy trình 5 bước Trace Code</button>' +
          '<button type="button" class="btn btn-sm btn-primary" data-action="go-exam-tab">📝 Luyện đề Kiểm tra ngay →</button>' +
        '</div>' +
      '</div>' +
      '<h1 class="hero-title">' + escapeHtml(lec.viTitle) + '</h1>' +
      '<p class="hero-en-title">' + escapeHtml(lec.title) + '</p>' +
      '<p class="hero-summary">' + escapeHtml(lec.summary) + '</p>' +
      '<div class="hero-stats-row">' +
        '<div class="hero-kpis">' +
          '<span class="hero-stat-pill">📘 Đã nắm vững: <strong>' + mastered + '/' + totalTopics + '</strong> chuyên đề</span>' +
          '<span class="hero-stat-pill">💻 Thực hành Code: <strong>' + miniSolved + '/' + miniTotal + '</strong> bài hoàn thành</span>' +
          '<span class="hero-stat-pill">✅ Checklist ôn nhanh: <strong>' + checkDone + '/' + lec.checklist.length + '</strong></span>' +
        '</div>' +
      '</div>';
  }

  function getSafeMiniExState(mx) {
    const raw = STATE.miniExercises && STATE.miniExercises[mx.id];
    const base = (raw && typeof raw === 'object') ? raw : {};
    const hasEdited = !!base.edited;
    const textVal = (typeof base.textAnswer === 'string' && (hasEdited || base.textAnswer.length > 0))
      ? base.textAnswer
      : (mx.starterCode || '');

    return {
      solved: !!base.solved,
      attempts: Number(base.attempts) || 0,
      textAnswer: textVal,
      edited: hasEdited,
      checked: !!base.checked,
      lastCorrect: !!base.lastCorrect,
      showSolution: !!base.showSolution,
      hintsShown: Number(base.hintsShown) || 0
    };
  }

  function evaluateMiniCodeChecks(mx, answerText) {
    const checks = Array.isArray(mx.checks) ? mx.checks : [];
    if (!checks.length) {
      const trimmed = String(answerText || '').trim().toLowerCase();
      const fallbackOk = trimmed.length > 0 && (
        mx.acceptedAnswers.length === 0 ||
        mx.acceptedAnswers.some(function (acc) { return String(acc).trim().toLowerCase() === trimmed; })
      );
      return {
        allPassed: fallbackOk,
        results: []
      };
    }

    const results = checks.map(function (chk) {
      const passed = testRubricCriterionAuto(answerText, chk);
      return {
        label: chk.label,
        passed: passed
      };
    });

    const allPassed = results.every(function (r) { return r.passed; });
    return {
      allPassed: allPassed,
      results: results
    };
  }

  function renderMiniExerciseCard(mx) {
    const exState = getSafeMiniExState(mx);
    const totalHints = mx.hints.length;
    const shownHintsCount = Math.min(exState.hintsShown || 0, totalHints);
    const isLatex = mx.language === 'latex';
    const typeBadge = isLatex ? '📝 Thực hành gõ LaTeX' : '💻 Thực hành viết Code';
    const editorHint = isLatex
      ? '⌨️ Khung soạn lệnh LaTeX (Hỗ trợ phím Tab &amp; thanh chèn nhanh)'
      : '⌨️ Khung soạn Code Python (Hỗ trợ phím Tab thụt lề 4 dấu cách)';
    const placeholderText = isLatex
      ? 'Gõ câu lệnh / môi trường LaTeX của bạn tại đây...'
      : 'Viết đoạn code Python của bạn tại đây...';

    const interactionHtml =
      '<div class="mini-code-editor-wrap">' +
        '<div class="mini-code-toolbar">' +
          '<span>' + editorHint + '</span>' +
          '<span class="lang-badge">' + escapeHtml(mx.language || 'python') + '</span>' +
        '</div>' +
        renderQuickInsertBar('mini-code', mx.id, false) +
        '<textarea class="mini-code-textarea" rows="5" spellcheck="false" data-mini-code-input="' + escapeHtml(mx.id) + '" placeholder="' + escapeHtml(placeholderText) + '">' + escapeHtml(exState.textAnswer) + '</textarea>' +
      '</div>';

    let hintsHtml = '';
    if (shownHintsCount > 0) {
      hintsHtml = '<div class="hints-box">' +
        mx.hints.slice(0, shownHintsCount).map(function (h, hIdx) {
          return '<div>💡 <strong>Gợi ý ' + (hIdx + 1) + ':</strong> ' + escapeHtml(h) + '</div>';
        }).join('') +
      '</div>';
    }

    let feedbackHtml = '';
    let solutionHtml = '';
    if (exState.checked) {
      const checkEval = evaluateMiniCodeChecks(mx, exState.textAnswer);
      const ok = checkEval.allPassed;
      const checksListHtml = checkEval.results.length
        ? '<div class="mini-checks-list">' +
            checkEval.results.map(function (r) {
              return r.passed
                ? '<div class="mini-check-row is-passed">✅ Đạt: ' + escapeHtml(r.label) + '</div>'
                : '<div class="mini-check-row is-missed">❌ Cần bổ sung: ' + escapeHtml(r.label) + '</div>';
            }).join('') +
          '</div>'
        : '';

      feedbackHtml =
        '<div class="ex-feedback-box ' + (ok ? 'is-correct' : 'is-wrong') + '">' +
          '<div><strong>' + (ok ? '🎉 Chính xác! Code của bạn đã vượt qua toàn bộ tiêu chí kiểm tra.' : '⚠️ Chưa đạt đủ tiêu chí — Hãy kiểm tra các mục cần bổ sung bên dưới:') + '</strong></div>' +
          checksListHtml +
          (ok && mx.explanation ? '<div style="margin-top:0.5rem;">' + escapeHtml(mx.explanation) + '</div>' : '') +
        '</div>';

      if (exState.showSolution && (mx.sampleSolution || mx.explanation)) {
        solutionHtml =
          '<div class="mini-solution-panel" data-mini-solution-panel="' + escapeHtml(mx.id) + '">' +
            '<div><strong>✅ Code mẫu chuẩn (Sample Solution):</strong></div>' +
            (mx.sampleSolution ? '<pre class="compare-code"><code>' + escapeHtml(mx.sampleSolution) + '</code></pre>' : '') +
            (mx.explanation ? '<div><strong>🧭 Giải thích từ Gia sư 1-1:</strong> ' + escapeHtml(mx.explanation) + '</div>' : '') +
          '</div>';
      }
    }

    const hintBtnLabel = totalHints > 0
      ? ('💡 Gợi ý Gia sư (' + shownHintsCount + '/' + totalHints + ')')
      : '';

    return (
      '<div class="mini-ex-card ' + (exState.solved ? 'is-solved' : '') + '" data-mini-ex-card="' + escapeHtml(mx.id) + '">' +
        '<div class="mini-ex-head">' +
          '<span class="pill-tag pill-tag-brand">' + typeBadge + '</span>' +
          (exState.solved ? '<span class="pill-tag" style="background:var(--success-bg);color:var(--success-text);">Đã hoàn thành ✓</span>' : '') +
        '</div>' +
        '<div class="mini-ex-question">' + escapeHtml(mx.question) + '</div>' +
        (mx.code ? '<pre class="code-block"><code>' + escapeHtml(mx.code) + '</code></pre>' : '') +
        interactionHtml +
        '<div class="ex-actions-row">' +
          '<button type="button" class="btn btn-sm btn-primary" data-action="check-mini-ex" data-ex-id="' + escapeHtml(mx.id) + '">▶ Chạy kiểm tra Code</button>' +
          (totalHints > 0
            ? '<button type="button" class="btn btn-sm btn-outline" data-action="hint-mini-ex" data-ex-id="' + escapeHtml(mx.id) + '" ' + (shownHintsCount >= totalHints ? 'disabled' : '') + '>' + hintBtnLabel + '</button>'
            : '') +
          (exState.checked
            ? '<button type="button" class="btn btn-sm btn-secondary" data-action="toggle-mini-solution" data-ex-id="' + escapeHtml(mx.id) + '">' + (exState.showSolution ? '🙈 Ẩn code mẫu' : '👁️ Xem / Ẩn code mẫu') + '</button>'
            : '') +
          ((exState.checked || exState.edited)
            ? '<button type="button" class="btn btn-sm btn-link-subtle" data-action="reset-mini-ex" data-ex-id="' + escapeHtml(mx.id) + '">↺ Làm lại</button>'
            : '') +
        '</div>' +
        hintsHtml +
        feedbackHtml +
        solutionHtml +
      '</div>'
    );
  }

  function renderTopicCard(topic, showLectureBadge) {
    const isMastered = !!STATE.masteredTopics[topic.id];
    const numTag = (showLectureBadge ? ('Bài ' + topic.lectureNumber + ' • ') : '') + 'Chuyên đề ' + topic.lectureNumber + '.' + topic.indexInLecture;

    // Block B: Examples & Step-by-step Trace
    const examplesHtml = topic.examples.length ? topic.examples.map(function (ex) {
      const revState = STATE.revealedExamples[ex.key] || { revealed: false, userPrediction: '' };
      const isOpen = !!revState.revealed;
      return (
        '<div class="example-card" data-example-card="' + escapeHtml(ex.key) + '">' +
          '<div class="example-head">' +
            '<span class="example-title">' + escapeHtml(ex.title) + '</span>' +
            '<span class="lang-badge">' + escapeHtml(ex.language) + '</span>' +
          '</div>' +
          (ex.code ? '<pre class="code-block"><code>' + escapeHtml(ex.code) + '</code></pre>' : '') +
          '<div class="prediction-box">' +
            '<div class="prediction-prompt">🤔 ' + escapeHtml(ex.predictionPrompt) + '</div>' +
            '<div class="prediction-controls">' +
              '<input type="text" class="prediction-input" data-prediction-input="' + escapeHtml(ex.key) + '" placeholder="Gõ thử dự đoán Output của bạn trước khi mở..." value="' + escapeHtml(revState.userPrediction || '') + '" />' +
              '<button type="button" class="btn btn-sm ' + (isOpen ? 'btn-outline' : 'btn-secondary') + '" data-action="toggle-example-trace" data-example-key="' + escapeHtml(ex.key) + '">' +
                (isOpen ? 'Ẩn Output & Giải thích' : 'Dự đoán xong -> Mở Output & Giải thích từng bước') +
              '</button>' +
            '</div>' +
            (isOpen
              ? '<div class="trace-reveal-panel">' +
                  (ex.expectedOutput
                    ? '<div class="output-terminal"><span class="output-terminal-label">Output chuẩn / Kết quả biên dịch:</span>' + escapeHtml(ex.expectedOutput) + '</div>'
                    : '') +
                  (ex.stepByStep.length
                    ? '<div><strong style="font-size:0.86rem;">🔍 Giải thích vết từng bước (Step-by-step Trace):</strong>' +
                      '<ol class="trace-timeline">' +
                        ex.stepByStep.map(function (step) { return '<li>' + escapeHtml(step) + '</li>'; }).join('') +
                      '</ol></div>'
                    : '') +
                '</div>'
              : '') +
          '</div>' +
        '</div>'
      );
    }).join('') : '<p class="sidebar-hint">Chưa có ví dụ cho chuyên đề này.</p>';

    // Block C: Common Mistakes
    const mistakesHtml = topic.commonMistakes.length ? topic.commonMistakes.map(function (cm) {
      return (
        '<div class="mistake-card">' +
          '<h4 class="mistake-title">⚠️ ' + escapeHtml(cm.mistake) + '</h4>' +
          '<div class="mistake-compare-grid">' +
            '<div class="wrong-box">' +
              '<span class="compare-label">❌ Code / Tư duy sai</span>' +
              '<pre class="compare-code"><code>' + escapeHtml(cm.wrongCode || '(Xem mô tả lỗi)') + '</code></pre>' +
            '</div>' +
            '<div class="right-box">' +
              '<span class="compare-label">✅ Cách viết đúng chuẩn</span>' +
              '<pre class="compare-code"><code>' + escapeHtml(cm.rightCode || '(Xem hướng dẫn đúng)') + '</code></pre>' +
            '</div>' +
          '</div>' +
          (cm.why ? '<div class="why-box"><strong>🎯 Vì sao dễ bị bẫy:</strong> ' + escapeHtml(cm.why) + '</div>' : '') +
        '</div>'
      );
    }).join('') : '<p class="sidebar-hint">Chưa có mục lỗi thường gặp.</p>';

    // Block D: Mini Exercises
    const exercisesHtml = topic.miniExercises.length
      ? topic.miniExercises.map(renderMiniExerciseCard).join('')
      : '<p class="sidebar-hint">Chưa có bài tập vận dụng.</p>';

    return (
      '<article class="topic-card ' + (isMastered ? 'is-mastered' : '') + '" data-topic-card="' + escapeHtml(topic.id) + '">' +
        '<header class="topic-card-header">' +
          '<div class="topic-header-left">' +
            '<span class="topic-number-tag">' + escapeHtml(numTag) + '</span>' +
            '<h2 class="topic-card-title">' + escapeHtml(topic.title) + '</h2>' +
          '</div>' +
          '<button type="button" class="btn-mastery-toggle ' + (isMastered ? 'is-mastered' : '') + '" data-action="toggle-mastery" data-topic-id="' + escapeHtml(topic.id) + '">' +
            (isMastered ? '✓ Đã nắm vững chuyên đề' : 'Đánh dấu đã nắm vững') +
          '</button>' +
        '</header>' +

        '<div class="topic-card-body">' +
          '<!-- a) Chi tiết kiến thức -->' +
          '<div class="topic-section-block">' +
            '<h3 class="block-heading"><span class="block-badge block-badge-theory">Phần A</span> Chi tiết kiến thức</h3>' +
            '<div class="theory-prose">' + topic.theoryHtml + '</div>' +
            (topic.tutorTip
              ? '<div class="tutor-tip-box">' +
                  '<span class="tutor-tip-icon" aria-hidden="true">🧑‍🏫</span>' +
                  '<div class="tutor-tip-content">' +
                    '<span class="tutor-tip-label">Mẹo Gia sư 1-1 (Ghi nhớ nhanh &amp; Tránh mất điểm)</span>' +
                    '<div>' + escapeHtml(topic.tutorTip) + '</div>' +
                  '</div>' +
                '</div>'
              : '') +
          '</div>' +

          '<!-- b) Ví dụ & Trace từng bước -->' +
          '<div class="topic-section-block">' +
            '<h3 class="block-heading"><span class="block-badge block-badge-trace">Phần B</span> Ví dụ &amp; Trace từng bước</h3>' +
            '<div class="examples-grid">' + examplesHtml + '</div>' +
          '</div>' +

          '<!-- c) Những lỗi dễ mắc phải (Bẫy phòng thi) -->' +
          '<div class="topic-section-block">' +
            '<h3 class="block-heading"><span class="block-badge block-badge-trap">Phần C</span> Những lỗi dễ mắc phải (Bẫy phòng thi)</h3>' +
            '<div class="mistakes-grid">' + mistakesHtml + '</div>' +
          '</div>' +

          '<!-- d) Bài tập thực hành viết Code -->' +
          '<div class="topic-section-block">' +
            '<h3 class="block-heading"><span class="block-badge block-badge-practice">Phần D</span> Bài tập thực hành viết Code</h3>' +
            '<div class="exercises-grid">' + exercisesHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderLearnView() {
    renderLectureSwitcher();
    const visibleTopics = getFilteredTopicsForLearn();
    renderLearnSidebar(visibleTopics);
    renderLectureHero();

    const query = STATE.learnSearch.trim();
    if (DOM.learnSearchSummary) {
      if (query) {
        DOM.learnSearchSummary.hidden = false;
        DOM.learnSearchSummary.innerHTML =
          '<span>🔎 Tìm thấy <strong>' + visibleTopics.length + '</strong> chuyên đề khớp từ khóa "<strong>' + escapeHtml(query) + '</strong>" trên toàn bộ 4 bài giảng.</span>' +
          '<button type="button" class="btn btn-xs btn-outline" data-action="clear-learn-search">Xóa tìm kiếm</button>';
      } else {
        DOM.learnSearchSummary.hidden = true;
      }
    }

    if (DOM.topicsContainer) {
      if (!visibleTopics.length) {
        DOM.topicsContainer.innerHTML =
          '<div class="empty-state-box">' +
            '<p>Không tìm thấy chuyên đề nào khớp với bộ lọc / từ khóa hiện tại.</p>' +
            '<button type="button" class="btn btn-sm btn-outline" data-action="reset-learn-filters">Hiển thị lại tất cả chuyên đề</button>' +
          '</div>';
      } else {
        DOM.topicsContainer.innerHTML = visibleTopics.map(function (t) {
          return renderTopicCard(t, !!query);
        }).join('');
        renderMathSafe(DOM.topicsContainer);
      }
    }
  }

  /* ==========================================================================
     8. TAB 2 RENDERING: KIỂM TRA (20 MCQ + 5 ESSAY + SMART RUBRIC)
     ========================================================================== */
  function formatClock(seconds) {
    const safe = Math.max(0, Math.floor(Number(seconds) || 0));
    const mm = String(Math.floor(safe / 60)).padStart(2, '0');
    const ss = String(safe % 60).padStart(2, '0');
    return mm + ':' + ss;
  }

  function stopExamTimer() {
    if (timerIntervalId) {
      clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
    timerRunning = false;
    updateTimerUiOnly();
  }

  function startExamTimer() {
    if (STATE.examSession.submitted) return;
    if (timerRunning) return;
    timerRunning = true;
    updateTimerUiOnly();

    timerIntervalId = setInterval(function () {
      if (STATE.examSession.submitted || STATE.examSession.mode !== 'timed') {
        stopExamTimer();
        return;
      }
      STATE.examSession.remainingSeconds = Math.max(0, (STATE.examSession.remainingSeconds || 0) - 1);
      updateTimerUiOnly();
      if (STATE.examSession.remainingSeconds <= 0) {
        stopExamTimer();
        showToast('⏰ Đã hết 60 phút làm bài! Hệ thống tự động nộp và chấm điểm.');
        submitFullExam();
      }
    }, 1000);
  }

  function updateTimerUiOnly() {
    if (!DOM.examTimerDisplay || !DOM.btnTimerToggle || !DOM.examTimerBox) return;
    const isTimed = STATE.examSession.mode === 'timed';
    DOM.examTimerBox.hidden = !isTimed;
    DOM.examTimerDisplay.textContent = formatClock(STATE.examSession.remainingSeconds);
    DOM.examTimerDisplay.classList.toggle('is-urgent', STATE.examSession.remainingSeconds <= 300);
    if (STATE.examSession.submitted) {
      DOM.btnTimerToggle.textContent = 'Đã nộp bài';
      DOM.btnTimerToggle.disabled = true;
    } else {
      DOM.btnTimerToggle.disabled = false;
      DOM.btnTimerToggle.textContent = timerRunning ? 'Tạm dừng' : 'Bắt đầu đếm';
    }
  }

  function isQuestionWrongOrIncomplete(q) {
    const session = STATE.examSession;
    const isRevealed = session.submitted || !!session.gradedItems[q.id];
    if (!isRevealed) return false;
    if (q.qType === 'mcq') {
      return !evaluateMcqQuestion(q).isCorrect;
    }
    const res = evaluateEssayQuestion(q);
    return res.earned < q.points - 1e-6;
  }

  function passesExamFilter(q) {
    const session = STATE.examSession;
    if (Array.isArray(session.retrySubset) && session.retrySubset.length > 0) {
      if (!session.retrySubset.includes(q.id) && session.filter === 'wrong') {
        return false;
      }
    }
    const f = session.filter || 'all';
    if (f === 'all') return true;
    if (f === 'flagged') return !!session.flagged[q.id];
    if (f === 'target8plus') return q.difficulty === 'target8' || q.difficulty === 'advanced';
    if (f === 'wrong') {
      if (Array.isArray(session.retrySubset) && session.retrySubset.includes(q.id)) {
        return true;
      }
      return isQuestionWrongOrIncomplete(q);
    }
    return true;
  }

  function renderExamHeaderAndBanner(evalSummary) {
    if (DOM.examMetaTitle) DOM.examMetaTitle.textContent = DATA.exam.meta.title;
    if (DOM.examMetaSubtitle) DOM.examMetaSubtitle.textContent = DATA.exam.meta.subtitle;

    const isCoaching = STATE.examSession.mode === 'coaching';
    if (DOM.btnModeCoaching) DOM.btnModeCoaching.classList.toggle('is-active', isCoaching);
    if (DOM.btnModeTimed) DOM.btnModeTimed.classList.toggle('is-active', !isCoaching);

    if (DOM.examModeDesc) {
      DOM.examModeDesc.textContent = isCoaching
        ? 'Mở gợi ý Gia sư từng bước, chấm thử từng câu ngay lập tức & xem phân tích bẫy phòng thi.'
        : 'Đồng hồ đếm ngược 60 phút, đánh dấu câu phân vân, ẩn đáp án cho tới khi nộp bài.';
    }

    updateTimerUiOnly();

    if (DOM.examAnsweredSummary) {
      DOM.examAnsweredSummary.textContent = 'Đã làm: ' + evalSummary.answeredCount + ' / ' + evalSummary.totalQuestions + ' câu';
    }

    if (DOM.btnSubmitExam) {
      DOM.btnSubmitExam.textContent = STATE.examSession.submitted
        ? '🔄 Chấm cập nhật lại toàn đề'
        : '✅ Nộp bài & Chấm điểm toàn đề';
    }

    if (DOM.examResultBanner) {
      if (!STATE.examSession.submitted) {
        DOM.examResultBanner.hidden = true;
      } else {
        DOM.examResultBanner.hidden = false;
        const target = DATA.exam.meta.targetScore || 8.0;
        const reached8 = evalSummary.totalScore >= target - 1e-6;
        const diff = round2(evalSummary.totalScore - target);
        const statusBadge = reached8
          ? '<span class="pill-tag" style="background:var(--success-bg);color:var(--success-text);border:1px solid var(--success-border);">🏆 Đạt mục tiêu Phân hóa ' + target.toFixed(1) + '+ (' + (diff >= 0 ? '+' + formatScore(diff) : formatScore(diff)) + 'đ)</span>'
          : '<span class="pill-tag pill-tag-gold">🎯 Còn thiếu ' + formatScore(Math.abs(diff)) + 'đ để chạm mốc phân hóa ' + target.toFixed(1) + 'đ</span>';

        DOM.examResultBanner.innerHTML =
          '<div class="result-banner-inner">' +
            '<div class="result-score-main">' +
              '<div class="result-big-score">' + formatScore(evalSummary.totalScore) + '<span style="font-size:1.1rem;color:var(--text-muted);">/' + evalSummary.totalMax.toFixed(1) + '</span></div>' +
              '<div>' +
                statusBadge +
                '<div class="result-sub-scores">' +
                  '<span>Trắc nghiệm: <strong>' + formatScore(evalSummary.mcqScore) + '/' + evalSummary.mcqMax.toFixed(1) + 'đ</strong> (' + evalSummary.mcqCorrectCount + '/' + DATA.exam.mcq.length + ' câu)</span>' +
                  '<span>•</span>' +
                  '<span>Tự luận Rubric: <strong>' + formatScore(evalSummary.essayScore) + '/' + evalSummary.essayMax.toFixed(1) + 'đ</strong></span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="ex-actions-row">' +
              '<button type="button" class="btn btn-primary" data-action="goto-eval-report">📊 Xem Chẩn đoán &amp; Lộ trình Gia sư 1-1 →</button>' +
            '</div>' +
          '</div>';
      }
    }
  }

  function renderExamNavigator() {
    const session = STATE.examSession;

    if (DOM.examFilterBar) {
      const pills = DOM.examFilterBar.querySelectorAll('[data-exam-filter]');
      pills.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-exam-filter') === session.filter);
      });
    }

    if (DOM.examNavMcq) {
      DOM.examNavMcq.innerHTML = DATA.exam.mcq.map(function (q) {
        const res = evaluateMcqQuestion(q);
        const revealed = session.submitted || !!session.gradedItems[q.id];
        let cls = 'q-nav-btn';
        if (revealed) {
          cls += res.isCorrect ? ' is-correct' : ' is-wrong';
        } else if (res.hasAnswer) {
          cls += ' is-answered';
        }
        if (session.flagged[q.id]) cls += ' is-flagged';
        return '<button type="button" class="' + cls + '" data-action="jump-exam-q" data-q-id="' + escapeHtml(q.id) + '">' + q.displayNumber + '</button>';
      }).join('');
    }

    if (DOM.examNavEssay) {
      DOM.examNavEssay.innerHTML = DATA.exam.essay.map(function (q) {
        const res = evaluateEssayQuestion(q);
        const revealed = session.submitted || !!session.gradedItems[q.id];
        let cls = 'q-nav-btn';
        if (revealed) {
          if (res.earned >= q.points - 1e-6) cls += ' is-correct';
          else if (res.earned > 0) cls += ' is-partial';
          else cls += ' is-wrong';
        } else if (isEssayAnswered(q)) {
          cls += ' is-answered';
        }
        if (session.flagged[q.id]) cls += ' is-flagged';
        return '<button type="button" class="' + cls + '" data-action="jump-exam-q" data-q-id="' + escapeHtml(q.id) + '">' + q.displayNumber + '</button>';
      }).join('');
    }
  }

  function renderMcqExamCard(q) {
    const session = STATE.examSession;
    const isCoaching = session.mode === 'coaching';
    const isRevealed = session.submitted || (isCoaching && !!session.gradedItems[q.id]);
    const evalRes = evaluateMcqQuestion(q);
    const diffMeta = DIFFICULTY_META[q.difficulty] || DIFFICULTY_META.foundation;
    const lecLabel = LECTURE_SHORT_LABELS[q.lectureId] || q.lectureId;
    const isFlagged = !!session.flagged[q.id];
    const shownHints = Math.min(session.hintsShown[q.id] || 0, q.hints.length);
    const letters = ['A', 'B', 'C', 'D'];

    const optionsHtml = '<div class="mcq-options-list">' +
      q.options.map(function (opt, idx) {
        let cls = 'mcq-option-btn';
        if (isRevealed) {
          if (idx === q.correctIndex) cls += ' is-correct';
          else if (evalRes.selected === idx) cls += ' is-wrong';
        } else if (evalRes.selected === idx) {
          cls += ' is-selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-action="select-exam-mcq" data-q-id="' + escapeHtml(q.id) + '" data-opt-idx="' + idx + '">' +
            '<span class="opt-letter">' + (letters[idx] || (idx + 1)) + '</span>' +
            '<span>' + escapeHtml(stripOptionPrefix(opt)) + '</span>' +
          '</button>'
        );
      }).join('') +
    '</div>';

    let coachingBar = '';
    if (isCoaching && !session.submitted) {
      coachingBar =
        '<div class="ex-actions-row">' +
          '<button type="button" class="btn btn-sm btn-secondary" data-action="grade-single-q" data-q-id="' + escapeHtml(q.id) + '">✔️ Chấm thử câu này</button>' +
          (q.hints.length > 0
            ? '<button type="button" class="btn btn-sm btn-outline" data-action="hint-exam-q" data-q-id="' + escapeHtml(q.id) + '" ' + (shownHints >= q.hints.length ? 'disabled' : '') + '>💡 Gợi ý Gia sư (' + shownHints + '/' + q.hints.length + ')</button>'
            : '') +
        '</div>';
    }

    const hintsHtml = (isCoaching && shownHints > 0)
      ? '<div class="hints-box">' +
          q.hints.slice(0, shownHints).map(function (h, i) {
            return '<div>💡 <strong>Gợi ý ' + (i + 1) + ':</strong> ' + escapeHtml(h) + '</div>';
          }).join('') +
        '</div>'
      : '';

    let reviewHtml = '';
    if (isRevealed) {
      const topicJump = findBestTopicForExamItem(q);
      reviewHtml =
        '<div class="ex-feedback-box ' + (evalRes.isCorrect ? 'is-correct' : 'is-wrong') + '">' +
          '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">' +
            '<strong>' + (evalRes.isCorrect ? '✅ Chính xác (+' + formatScore(q.points) + 'đ)' : '❌ Sai / Chưa chọn (0.00đ) — Đáp án đúng: ' + letters[q.correctIndex]) + '</strong>' +
            (topicJump
              ? '<button type="button" class="btn btn-xs btn-outline" data-action="jump-study-topic" data-lecture-id="' + escapeHtml(topicJump.lectureId) + '" data-topic-id="' + escapeHtml(topicJump.topicId) + '">📘 Học lại chuyên đề này →</button>'
              : '') +
          '</div>' +
          (q.explanation ? '<div style="margin-top:0.4rem;">' + escapeHtml(q.explanation) + '</div>' : '') +
          (q.trapNote ? '<div class="trap-callout"><strong>⚠️ Bẫy phòng thi cần nhớ:</strong> ' + escapeHtml(q.trapNote) + '</div>' : '') +
        '</div>';
    }

    return (
      '<article class="exam-q-card" data-exam-q-card="' + escapeHtml(q.id) + '">' +
        '<div class="exam-q-head">' +
          '<div class="exam-q-meta">' +
            '<span class="q-num-pill">Câu ' + q.displayNumber + '</span>' +
            '<span class="q-lec-pill">' + escapeHtml(lecLabel) + '</span>' +
            '<span class="q-topic-pill">' + escapeHtml(q.topicTag) + '</span>' +
            '<span class="diff-badge ' + diffMeta.badgeClass + '">' + escapeHtml(diffMeta.label) + '</span>' +
            '<span class="q-topic-pill">' + q.points.toFixed(1) + 'đ</span>' +
          '</div>' +
          '<button type="button" class="flag-btn ' + (isFlagged ? 'is-flagged' : '') + '" data-action="toggle-flag-q" data-q-id="' + escapeHtml(q.id) + '">' +
            (isFlagged ? '🚩 Đã đánh dấu xem lại' : '🏳️ Đánh dấu xem lại') +
          '</button>' +
        '</div>' +
        '<div class="exam-q-prompt">' + escapeHtml(q.question) + '</div>' +
        (q.code ? '<pre class="code-block"><code>' + escapeHtml(q.code) + '</code></pre>' : '') +
        optionsHtml +
        coachingBar +
        hintsHtml +
        reviewHtml +
      '</article>'
    );
  }

  function renderEssayRubricBlock(q) {
    const evalRes = evaluateEssayQuestion(q);
    const topicJump = findBestTopicForExamItem(q);

    const criteriaHtml = evalRes.criteriaResults.map(function (cr) {
      const stateTag = cr.hasManualOverride
        ? (cr.passed ? 'Tự xác nhận đạt ✎' : 'Tự bỏ chọn ✎')
        : (cr.autoMatched ? 'Tự động khớp Regex ✓' : 'Chưa khớp tự động');

      return (
        '<label class="rubric-item ' + (cr.passed ? 'is-passed' : 'is-missed') + '">' +
          '<input type="checkbox" data-action="toggle-rubric-override" data-q-id="' + escapeHtml(q.id) + '" data-rubric-id="' + escapeHtml(cr.id) + '" ' + (cr.passed ? 'checked' : '') + ' />' +
          '<div class="rubric-criterion-body">' +
            '<div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
              '<strong>' + escapeHtml(cr.criterion) + ' (+' + cr.points.toFixed(2) + 'đ)</strong>' +
              '<span class="q-topic-pill">' + stateTag + '</span>' +
            '</div>' +
            (!cr.passed && cr.feedbackIfMissing
              ? '<div class="rubric-feedback-missing">🧑‍🏫 <em>Góp ý Gia sư:</em> ' + escapeHtml(cr.feedbackIfMissing) + '</div>'
              : '') +
          '</div>' +
        '</label>'
      );
    }).join('');

    return (
      '<div class="rubric-panel" data-rubric-panel="' + escapeHtml(q.id) + '">' +
        '<div class="rubric-head">' +
          '<div>' +
            '<strong style="font-size:0.95rem;">📋 Kết quả Chấm Tự luận Thông minh theo Rubric: <span data-essay-score-label="' + escapeHtml(q.id) + '">' + formatScore(evalRes.earned) + ' / ' + q.points.toFixed(2) + 'đ</span></strong>' +
            '<div class="sidebar-hint">Nếu bạn viết cách diễn đạt tương đương hợp lệ khác đáp án mẫu, bạn có thể tích/bỏ tích ô tiêu chí để cập nhật điểm thực tế.</div>' +
          '</div>' +
          (topicJump
            ? '<button type="button" class="btn btn-xs btn-outline" data-action="jump-study-topic" data-lecture-id="' + escapeHtml(topicJump.lectureId) + '" data-topic-id="' + escapeHtml(topicJump.topicId) + '">📘 Học lại chuyên đề này →</button>'
            : '') +
        '</div>' +
        '<div class="rubric-list">' + criteriaHtml + '</div>' +
        '<div class="solution-compare-grid">' +
          '<div class="solution-box">' +
            '<h5>✅ Bài giải mẫu chuẩn (Sample Solution)</h5>' +
            '<pre class="compare-code"><code>' + escapeHtml(q.sampleSolution) + '</code></pre>' +
          '</div>' +
          '<div class="trace-walkthrough-box">' +
            '<h5>🧭 Giải thích &amp; Vết chấm điểm từng bước</h5>' +
            '<div class="trace-walkthrough-text">' + escapeHtml(q.traceOrExplanation) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderEssayExamCard(q) {
    const session = STATE.examSession;
    const isCoaching = session.mode === 'coaching';
    const isRevealed = session.submitted || (isCoaching && !!session.gradedItems[q.id]);
    const diffMeta = DIFFICULTY_META[q.difficulty] || DIFFICULTY_META.target8;
    const lecLabel = LECTURE_SHORT_LABELS[q.lectureId] || q.lectureId;
    const isFlagged = !!session.flagged[q.id];
    const shownHints = Math.min(session.hintsShown[q.id] || 0, q.hints.length);
    const currentText = session.essayAnswers[q.id] !== undefined ? session.essayAnswers[q.id] : q.starterCode;

    let coachingBar = '';
    if (isCoaching && !session.submitted) {
      coachingBar =
        '<div class="ex-actions-row">' +
          '<button type="button" class="btn btn-sm btn-secondary" data-action="grade-single-q" data-q-id="' + escapeHtml(q.id) + '">✔️ Chấm thử theo Rubric</button>' +
          (q.hints.length > 0
            ? '<button type="button" class="btn btn-sm btn-outline" data-action="hint-exam-q" data-q-id="' + escapeHtml(q.id) + '" ' + (shownHints >= q.hints.length ? 'disabled' : '') + '>💡 Gợi ý Gia sư (' + shownHints + '/' + q.hints.length + ')</button>'
            : '') +
        '</div>';
    }

    const hintsHtml = (isCoaching && shownHints > 0)
      ? '<div class="hints-box">' +
          q.hints.slice(0, shownHints).map(function (h, i) {
            return '<div>💡 <strong>Gợi ý ' + (i + 1) + ':</strong> ' + escapeHtml(h) + '</div>';
          }).join('') +
        '</div>'
      : '';

    return (
      '<article class="exam-q-card" data-exam-q-card="' + escapeHtml(q.id) + '">' +
        '<div class="exam-q-head">' +
          '<div class="exam-q-meta">' +
            '<span class="q-num-pill">Câu ' + q.displayNumber + ' (Tự luận ' + q.essayIndex + ')</span>' +
            '<span class="q-lec-pill">' + escapeHtml(lecLabel) + '</span>' +
            '<span class="q-topic-pill">' + escapeHtml(q.topicTag) + '</span>' +
            '<span class="diff-badge ' + diffMeta.badgeClass + '">' + escapeHtml(diffMeta.label) + '</span>' +
            '<span class="q-topic-pill">' + q.points.toFixed(1) + 'đ</span>' +
          '</div>' +
          '<button type="button" class="flag-btn ' + (isFlagged ? 'is-flagged' : '') + '" data-action="toggle-flag-q" data-q-id="' + escapeHtml(q.id) + '">' +
            (isFlagged ? '🚩 Đã đánh dấu xem lại' : '🏳️ Đánh dấu xem lại') +
          '</button>' +
        '</div>' +
        '<h3 style="margin:0;font-size:1.06rem;font-weight:800;">' + escapeHtml(q.title) + '</h3>' +
        '<div class="exam-q-prompt">' + escapeHtml(q.prompt) + '</div>' +
        '<div class="essay-editor-wrap">' +
          '<div class="essay-editor-toolbar">' +
            '<span>⌨️ Trình soạn Code / LaTeX (Hỗ trợ phím <strong>Tab</strong> hoặc thanh chèn nhanh bên dưới)</span>' +
            (q.starterCode
              ? '<button type="button" class="btn btn-xs btn-outline" style="padding:0.15rem 0.5rem;" data-action="restore-starter-code" data-q-id="' + escapeHtml(q.id) + '">↺ Khôi phục Starter Code</button>'
              : '') +
          '</div>' +
          renderQuickInsertBar('essay', q.id, false) +
          '<textarea class="essay-textarea" spellcheck="false" data-essay-input="' + escapeHtml(q.id) + '" placeholder="Nhập bài giải Python / LaTeX hoặc bảng trace của bạn tại đây...">' + escapeHtml(currentText) + '</textarea>' +
        '</div>' +
        coachingBar +
        hintsHtml +
        (isRevealed ? renderEssayRubricBlock(q) : '') +
      '</article>'
    );
  }

  function renderExamView() {
    const evalSummary = computeFullExamEvaluation();
    renderExamHeaderAndBanner(evalSummary);
    renderExamNavigator();

    if (!DOM.examQuestionsContainer) return;
    const filteredMcq = DATA.exam.mcq.filter(passesExamFilter);
    const filteredEssay = DATA.exam.essay.filter(passesExamFilter);

    if (!filteredMcq.length && !filteredEssay.length) {
      DOM.examQuestionsContainer.innerHTML =
        '<div class="empty-state-box">' +
          '<p>Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>' +
          '<button type="button" class="btn btn-sm btn-outline" data-action="reset-exam-filter">Xem tất cả 25 câu</button>' +
        '</div>';
      return;
    }

    let html = '';
    if (filteredMcq.length) {
      html +=
        '<div class="exam-part-banner">' +
          '<h2>Phần I — Trắc Nghiệm Khách Quan (' + filteredMcq.length + ' câu hiển thị • 0.3đ / câu)</h2>' +
          '<p>Chọn 1 đáp án đúng nhất. Chú ý đọc kỹ các bẫy cú pháp LaTeX, kiểu trả về và biên vòng lặp Python.</p>' +
        '</div>' +
        filteredMcq.map(renderMcqExamCard).join('');
    }

    if (filteredEssay.length) {
      html +=
        '<div class="exam-part-banner">' +
          '<h2>Phần II — Tự Luận, Trace Bảng Biến &amp; Viết Code / LaTeX (' + filteredEssay.length + ' bài • 0.8đ / bài)</h2>' +
          '<p>Hệ thống chấm tự động từng tiêu chí (0.2đ/tiêu chí) kèm đối chiếu bài giải mẫu &amp; cho phép tự hiệu chỉnh công bằng.</p>' +
        '</div>' +
        filteredEssay.map(renderEssayExamCard).join('');
    }

    DOM.examQuestionsContainer.innerHTML = html;
    renderMathSafe(DOM.examQuestionsContainer);
  }

  function recordOrUpdateExamAttempt(evalSummary, isLiveAdjustment) {
    const entry = {
      id: 'att-' + Date.now(),
      timestamp: new Date().toISOString(),
      mode: STATE.examSession.mode,
      mcqScore: evalSummary.mcqScore,
      essayScore: evalSummary.essayScore,
      totalScore: evalSummary.totalScore,
      targetScore: DATA.exam.meta.targetScore || 8.0
    };

    if (isLiveAdjustment && STATE.examHistory.length > 0) {
      STATE.examHistory[0].mcqScore = entry.mcqScore;
      STATE.examHistory[0].essayScore = entry.essayScore;
      STATE.examHistory[0].totalScore = entry.totalScore;
    } else {
      STATE.examHistory.unshift(entry);
      if (STATE.examHistory.length > 25) {
        STATE.examHistory = STATE.examHistory.slice(0, 25);
      }
    }
    saveState();
  }

  function syncLiveEssayInputsFromDom() {
    if (!DOM || !DOM.examQuestionsContainer) return;
    const textareas = DOM.examQuestionsContainer.querySelectorAll('[data-essay-input]');
    textareas.forEach(function (ta) {
      const qId = ta.getAttribute('data-essay-input');
      if (!qId) return;
      const val = ta.value;
      if (STATE.examSession.essayAnswers[qId] !== val) {
        STATE.examSession.essayAnswers[qId] = val;
        STATE.examSession.essayEdited[qId] = true;
      }
    });
  }

  function submitFullExam() {
    stopExamTimer();
    syncLiveEssayInputsFromDom();
    STATE.examSession.submitted = true;
    STATE.examSession.retrySubset = null;
    const evalSummary = computeFullExamEvaluation();
    recordOrUpdateExamAttempt(evalSummary, false);
    renderExamView();
    updateHeaderBadges();
    if (DOM.examResultBanner) {
      DOM.examResultBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /* ==========================================================================
     9. TAB 3 RENDERING: ĐÁNH GIÁ & LỘ TRÌNH GIA SƯ 1-1 CÁ NHÂN HÓA
     ========================================================================== */
  function buildRadarSvg(skillStats) {
    // 4-axis diamond radar: Top (0), Right (1), Bottom (2), Left (3)
    const cx = 135;
    const cy = 125;
    const maxR = 78;
    const dirs = [
      { dx: 0, dy: -1, lx: 135, ly: 22, anchor: 'middle' },
      { dx: 1, dy: 0, lx: 256, ly: 129, anchor: 'end' },
      { dx: 0, dy: 1, lx: 135, ly: 236, anchor: 'middle' },
      { dx: -1, dy: 0, lx: 14, ly: 129, anchor: 'start' }
    ];

    const rings = [0.25, 0.5, 0.75, 1.0].map(function (rRatio) {
      const pts = dirs.map(function (d) {
        return (cx + d.dx * maxR * rRatio) + ',' + (cy + d.dy * maxR * rRatio);
      }).join(' ');
      return '<polygon points="' + pts + '" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="' + (rRatio === 0.8 ? '3,2' : 'none') + '" />';
    }).join('');

    // Target 80% polygon
    const targetPts = dirs.map(function (d) {
      return (cx + d.dx * maxR * 0.8) + ',' + (cy + d.dy * maxR * 0.8);
    }).join(' ');

    const userPts = dirs.map(function (d, i) {
      const pct = Math.max(0.06, (skillStats[i] ? skillStats[i].pct : 0) / 100);
      return (cx + d.dx * maxR * pct) + ',' + (cy + d.dy * maxR * pct);
    }).join(' ');

    const axes = dirs.map(function (d, i) {
      const st = skillStats[i] || { label: '', pct: 0 };
      return (
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + d.dx * maxR) + '" y2="' + (cy + d.dy * maxR) + '" stroke="var(--border-color)" stroke-width="1" />' +
        '<text x="' + d.lx + '" y="' + d.ly + '" text-anchor="' + d.anchor + '" font-size="11" font-weight="700" fill="var(--text-primary)">' +
          escapeHtml(st.label) + ' (' + st.pct + '%)' +
        '</text>'
      );
    }).join('');

    return (
      '<svg class="radar-svg" viewBox="0 0 270 250" role="img" aria-label="Biểu đồ Radar 4 nhóm kỹ năng">' +
        rings +
        '<polygon points="' + targetPts + '" fill="none" stroke="var(--accent-gold)" stroke-width="1.5" stroke-dasharray="4,3" />' +
        axes +
        '<polygon points="' + userPts + '" fill="rgba(59, 130, 246, 0.26)" stroke="var(--brand-primary)" stroke-width="2.5" />' +
      '</svg>'
    );
  }

  function renderEvalView() {
    const learnMetrics = computeLearnMetrics();
    const evalSummary = computeFullExamEvaluation();
    const hasSubmitted = STATE.examSession.submitted || STATE.examHistory.length > 0;
    const latestHistory = STATE.examHistory[0] || null;

    const currentScore = STATE.examSession.submitted
      ? evalSummary.totalScore
      : (latestHistory ? latestHistory.totalScore : 0);
    const bestScore = getBestOrCurrentScore();
    const targetScore = DATA.exam.meta.targetScore || 8.0;

    // 1. Hero Score Benchmark Card
    let tierDiagnosis = 'Bạn chưa nộp đề kiểm tra. Hãy làm thử đề 25 câu để hệ thống chẩn đoán chính xác năng lực!';
    if (hasSubmitted) {
      if (currentScore >= 9.0) {
        tierDiagnosis = '🌟 Xuất sắc đỉnh cao (9.0+): Bạn nắm rất chắc cả lý thuyết lẫn bẫy phân hóa nâng cao!';
      } else if (currentScore >= targetScore) {
        tierDiagnosis = '🏆 Đạt chuẩn Phân hóa Mục tiêu 8.0+: Tiếp tục rà lại các câu vận dụng cao để tiến lên 9.0+!';
      } else if (currentScore >= 6.5) {
        tierDiagnosis = '⚡ Tiệm cận mốc 8.0 (' + formatScore(targetScore - currentScore) + 'đ nữa): Tập trung xử lý các bẫy phân hóa bên dưới!';
      } else {
        tierDiagnosis = '🧱 Cần củng cố nền tảng: Ưu tiên nắm vững lý thuyết cốt lõi & làm bài tập nhỏ ở từng chuyên đề.';
      }
    }

    const meterPct = hasSubmitted ? Math.min(100, Math.round((currentScore / 10) * 100)) : 0;
    if (DOM.evalScoreCard) {
      DOM.evalScoreCard.innerHTML =
        '<div class="kpi-eyebrow">ĐIỂM ĐỀ KIỂM TRA SO VỚI MỤC TIÊU PHÂN HÓA 8.0</div>' +
        '<div style="display:flex;align-items:baseline;gap:0.85rem;flex-wrap:wrap;">' +
          '<div class="kpi-big-num">' + (hasSubmitted ? formatScore(currentScore) : '--') + ' <span style="font-size:1rem;color:var(--text-muted);">/ 10.0</span></div>' +
          (bestScore !== null ? '<span class="pill-tag pill-tag-gold">Cao nhất: ' + formatScore(bestScore) + 'đ</span>' : '') +
        '</div>' +
        '<div class="kpi-subtext">' + escapeHtml(tierDiagnosis) + '</div>' +
        '<div class="benchmark-meter-wrap">' +
          '<div class="benchmark-meter">' +
            '<div class="benchmark-fill" style="width:' + meterPct + '%"></div>' +
            '<div class="benchmark-marker-8" title="Mục tiêu phân hóa 8.0 điểm"></div>' +
            '<span class="benchmark-marker-label">Mốc 8.0đ</span>' +
          '</div>' +
        '</div>';
    }

    // 2. KPI Summary Cards
    const masteryPct = learnMetrics.totalTopics > 0
      ? Math.round((learnMetrics.masteredCount / learnMetrics.totalTopics) * 100)
      : 0;

    if (DOM.evalMasteryCard) {
      DOM.evalMasteryCard.innerHTML =
        '<div class="kpi-eyebrow">ĐỘ BAO PHỦ CHUYÊN ĐỀ</div>' +
        '<div class="kpi-big-num">' + learnMetrics.masteredCount + '/' + learnMetrics.totalTopics + '</div>' +
        '<div class="kpi-subtext">Đã đánh dấu nắm vững (' + masteryPct + '% chương trình Lectures 6–9)</div>';
    }

    if (DOM.evalMiniCard) {
      DOM.evalMiniCard.innerHTML =
        '<div class="kpi-eyebrow">ĐỘ CHÍNH XÁC BÀI TẬP NHỎ</div>' +
        '<div class="kpi-big-num">' + learnMetrics.miniAccuracy + '%</div>' +
        '<div class="kpi-subtext">Giải đúng ' + learnMetrics.solvedMini + '/' + learnMetrics.totalMini + ' bài tập vận dụng (' + learnMetrics.attemptedMini + ' câu đã thử)</div>';
    }

    if (DOM.evalAttemptsStatCard) {
      DOM.evalAttemptsStatCard.innerHTML =
        '<div class="kpi-eyebrow">LỊCH SỬ LUYỆN ĐỀ</div>' +
        '<div class="kpi-big-num">' + STATE.examHistory.length + ' lần</div>' +
        '<div class="kpi-subtext">' +
          (STATE.examHistory.length > 0
            ? ('Gần nhất: ' + formatScore(STATE.examHistory[0].totalScore) + 'đ • Chế độ: ' + (STATE.examHistory[0].mode === 'timed' ? 'Thi 60p' : 'Kèm 1-1'))
            : 'Chưa có lần nộp bài nào được lưu') +
        '</div>';
    }

    // 3. Breakdown across 4 Lectures
    const allExamItems = [];
    evalSummary.mcqDetails.forEach(function (d) { allExamItems.push({ q: d.question, earned: d.result.earned, max: d.question.points }); });
    evalSummary.essayDetails.forEach(function (d) { allExamItems.push({ q: d.question, earned: d.result.earned, max: d.question.points }); });

    const lectureStats = DATA.lectures.map(function (lec) {
      const lecExam = allExamItems.filter(function (x) { return x.q.lectureId === lec.id; });
      const earnedPts = round2(lecExam.reduce(function (s, x) { return s + x.earned; }, 0));
      const maxPts = round2(lecExam.reduce(function (s, x) { return s + x.max; }, 0));
      const examPct = (STATE.examSession.submitted && maxPts > 0) ? Math.round((earnedPts / maxPts) * 100) : null;

      const masteredInLec = lec.topics.filter(function (t) { return !!STATE.masteredTopics[t.id]; }).length;
      const topicPct = lec.topics.length > 0 ? Math.round((masteredInLec / lec.topics.length) * 100) : 0;
      const displayPct = examPct !== null ? examPct : topicPct;

      return {
        lec: lec,
        earnedPts: earnedPts,
        maxPts: maxPts,
        examPct: examPct,
        masteredInLec: masteredInLec,
        topicCount: lec.topics.length,
        topicPct: topicPct,
        displayPct: displayPct
      };
    });

    if (DOM.evalBreakdownLectures) {
      DOM.evalBreakdownLectures.innerHTML = lectureStats.map(function (st) {
        const barColor = st.displayPct >= 80 ? 'var(--success)' : (st.displayPct >= 60 ? 'var(--accent-gold)' : 'var(--danger)');
        return (
          '<div class="breakdown-item">' +
            '<div class="breakdown-top">' +
              '<span>' + escapeHtml(st.lec.shortLabel) + ' — ' + escapeHtml(st.lec.viTitle) + '</span>' +
              '<span>' + (st.examPct !== null ? (formatScore(st.earnedPts) + '/' + st.maxPts.toFixed(1) + 'đ (' + st.examPct + '%)') : ('Tiến độ học: ' + st.topicPct + '%')) + '</span>' +
            '</div>' +
            '<div class="breakdown-bar-track">' +
              '<div class="breakdown-bar-fill" style="width:' + st.displayPct + '%;background:' + barColor + ';"></div>' +
            '</div>' +
            '<div class="breakdown-meta">' +
              '<span>Chuyên đề đã vững: ' + st.masteredInLec + '/' + st.topicCount + '</span>' +
              '<button type="button" class="btn-link-subtle" data-action="jump-study-topic" data-lecture-id="' + escapeHtml(st.lec.id) + '" data-topic-id="">Mở bài giảng →</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    // 4. Breakdown across 4 Skill Groups + SVG Radar
    const skillStats = SKILL_GROUPS.map(function (sg) {
      const items = allExamItems.filter(function (x) { return x.q.skillGroup === sg.key; });
      const earned = round2(items.reduce(function (s, x) { return s + x.earned; }, 0));
      const max = round2(items.reduce(function (s, x) { return s + x.max; }, 0));
      const pct = (STATE.examSession.submitted && max > 0) ? Math.round((earned / max) * 100) : 0;
      return {
        key: sg.key,
        label: sg.label,
        fullLabel: sg.fullLabel,
        desc: sg.desc,
        earned: earned,
        max: max,
        pct: pct
      };
    });

    if (DOM.evalSkillRadar) {
      DOM.evalSkillRadar.innerHTML = buildRadarSvg(skillStats);
    }

    if (DOM.evalBreakdownSkills) {
      DOM.evalBreakdownSkills.innerHTML = skillStats.map(function (sk) {
        const barColor = sk.pct >= 80 ? 'var(--success)' : (sk.pct >= 60 ? 'var(--brand-primary)' : 'var(--accent-gold)');
        return (
          '<div class="breakdown-item">' +
            '<div class="breakdown-top">' +
              '<span>' + escapeHtml(sk.fullLabel) + '</span>' +
              '<span>' + (STATE.examSession.submitted ? (formatScore(sk.earned) + '/' + sk.max.toFixed(1) + 'đ (' + sk.pct + '%)') : ('Tối đa ' + sk.max.toFixed(1) + 'đ')) + '</span>' +
            '</div>' +
            '<div class="breakdown-bar-track">' +
              '<div class="breakdown-bar-fill" style="width:' + sk.pct + '%;background:' + barColor + ';"></div>' +
            '</div>' +
            '<div class="breakdown-meta"><span>' + escapeHtml(sk.desc) + '</span></div>' +
          '</div>'
        );
      }).join('');
    }

    // 5. Breakdown across 3 Difficulty / Differentiation Tiers
    if (DOM.evalBreakdownDifficulty) {
      const tiers = ['foundation', 'target8', 'advanced'].map(function (dKey) {
        const meta = DIFFICULTY_META[dKey];
        const items = allExamItems.filter(function (x) { return x.q.difficulty === dKey; });
        const earned = round2(items.reduce(function (s, x) { return s + x.earned; }, 0));
        const max = round2(items.reduce(function (s, x) { return s + x.max; }, 0));
        const pct = (STATE.examSession.submitted && max > 0) ? Math.round((earned / max) * 100) : 0;
        return { meta: meta, count: items.length, earned: earned, max: max, pct: pct };
      });

      DOM.evalBreakdownDifficulty.innerHTML = tiers.map(function (t) {
        return (
          '<div class="tier-card">' +
            '<div><span class="diff-badge ' + t.meta.badgeClass + '">' + escapeHtml(t.meta.label) + ' (' + t.count + ' câu)</span></div>' +
            '<div class="tier-score-big">' +
              (STATE.examSession.submitted ? (formatScore(t.earned) + ' / ' + t.max.toFixed(1) + 'đ') : ('-- / ' + t.max.toFixed(1) + 'đ')) +
            '</div>' +
            '<div class="breakdown-bar-track">' +
              '<div class="breakdown-bar-fill" style="width:' + t.pct + '%"></div>' +
            '</div>' +
            '<div class="kpi-subtext">' + escapeHtml(t.meta.desc) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    // 6. Personalized 1-on-1 Tutor Diagnosis & Actionable Study Cards
    renderPersonalizedRecommendations(lectureStats, evalSummary);

    // 7. Attempt History Table
    renderExamHistoryTable();
  }

  function renderPersonalizedRecommendations(lectureStats, evalSummary) {
    if (!DOM.evalRecommendations) return;
    const cards = [];

    // A) Missed Traps & Partial Essays from Current Submitted Exam
    if (STATE.examSession.submitted) {
      evalSummary.mcqDetails.forEach(function (d) {
        if (!d.result.isCorrect) {
          const match = findBestTopicForExamItem(d.question);
          cards.push({
            kindClass: 'rec-card-trap',
            badge: '⚠️ Bẫy trắc nghiệm câu ' + d.question.displayNumber + ' (' + (LECTURE_SHORT_LABELS[d.question.lectureId] || d.question.lectureId) + ')',
            title: d.question.topicTag,
            advice: d.question.trapNote || d.question.explanation || 'Cần xem lại lý thuyết & ví dụ của chuyên đề này.',
            lectureId: match ? match.lectureId : d.question.lectureId,
            topicId: match ? match.topicId : '',
            topicTitle: match ? match.topicTitle : 'Chuyên đề liên quan'
          });
        }
      });

      evalSummary.essayDetails.forEach(function (d) {
        if (d.result.earned < d.question.points - 1e-6) {
          const missedCrit = d.result.criteriaResults.find(function (c) { return !c.passed; });
          const match = findBestTopicForExamItem(d.question);
          cards.push({
            kindClass: 'rec-card-urgent',
            badge: '✍️ Tự luận câu ' + d.question.displayNumber + ' (' + formatScore(d.result.earned) + '/' + d.question.points.toFixed(1) + 'đ)',
            title: d.question.title,
            advice: missedCrit ? missedCrit.feedbackIfMissing : 'Hãy đối chiếu kỹ bài giải mẫu và luyện viết lại cấu trúc code/LaTeX.',
            lectureId: match ? match.lectureId : d.question.lectureId,
            topicId: match ? match.topicId : '',
            topicTitle: match ? match.topicTitle : 'Chuyên đề liên quan'
          });
        }
      });
    }

    // B) Weak Lectures & Unmastered Topics
    lectureStats
      .slice()
      .sort(function (a, b) { return a.displayPct - b.displayPct; })
      .forEach(function (st) {
        const unmasteredTopics = st.lec.topics.filter(function (t) { return !STATE.masteredTopics[t.id]; });
        unmasteredTopics.slice(0, 2).forEach(function (ut) {
          if (cards.length < 9) {
            cards.push({
              kindClass: 'rec-card-study',
              badge: '📘 Chuyên đề chưa đánh dấu vững • ' + st.lec.shortLabel,
              title: ut.title,
              advice: ut.tutorTip || 'Hãy đọc kỹ Phần A, tự dự đoán Output ở Phần B và giải 2 bài tập nhỏ cuối chuyên đề.',
              lectureId: st.lec.id,
              topicId: ut.id,
              topicTitle: ut.title
            });
          }
        });
      });

    if (!cards.length) {
      DOM.evalRecommendations.innerHTML =
        '<div class="empty-state-box" style="grid-column:1/-1;">' +
          '🎉 Xuất sắc! Bạn đã nắm vững toàn bộ chuyên đề và không còn câu sai nào trong đề kiểm tra.' +
        '</div>';
      return;
    }

    DOM.evalRecommendations.innerHTML = cards.slice(0, 9).map(function (c) {
      return (
        '<div class="rec-card ' + c.kindClass + '">' +
          '<div>' +
            '<div class="kpi-eyebrow">' + escapeHtml(c.badge) + '</div>' +
            '<h3 class="rec-title">' + escapeHtml(c.title) + '</h3>' +
            '<div class="rec-body">' + escapeHtml(c.advice) + '</div>' +
          '</div>' +
          '<div>' +
            '<button type="button" class="btn btn-sm btn-secondary" data-action="jump-study-topic" data-lecture-id="' + escapeHtml(c.lectureId) + '" data-topic-id="' + escapeHtml(c.topicId) + '">' +
              '📖 Học lại chuyên đề này →' +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderExamHistoryTable() {
    if (!DOM.evalHistoryContainer) return;
    if (!STATE.examHistory.length) {
      DOM.evalHistoryContainer.innerHTML =
        '<div class="empty-state-box">Chưa có lịch sử nộp bài. Khi bạn nộp bài ở tab <strong>Kiểm tra</strong>, kết quả từng lần sẽ được lưu tại đây.</div>';
      return;
    }

    const rows = STATE.examHistory.map(function (h, idx) {
      const dt = new Date(h.timestamp);
      const timeStr = isNaN(dt.getTime()) ? h.timestamp : dt.toLocaleString('vi-VN');
      const target = h.targetScore || 8.0;
      const pass8 = h.totalScore >= target - 1e-6;
      return (
        '<tr>' +
          '<td><strong>#' + (STATE.examHistory.length - idx) + '</strong></td>' +
          '<td>' + escapeHtml(timeStr) + '</td>' +
          '<td>' + (h.mode === 'timed' ? '⏱️ Thi thử 60 phút' : '🧑‍🏫 Gia sư Kèm 1-1') + '</td>' +
          '<td>' + formatScore(h.mcqScore) + ' / 6.00</td>' +
          '<td>' + formatScore(h.essayScore) + ' / 4.00</td>' +
          '<td><strong>' + formatScore(h.totalScore) + ' / 10.00</strong></td>' +
          '<td>' +
            (pass8
              ? '<span class="pill-tag" style="background:var(--success-bg);color:var(--success-text);">Đạt 8.0+ ✓</span>'
              : '<span class="pill-tag pill-tag-gold">Chưa đạt (' + formatScore(h.totalScore - target) + 'đ)</span>') +
          '</td>' +
        '</tr>'
      );
    }).join('');

    DOM.evalHistoryContainer.innerHTML =
      '<table class="history-table">' +
        '<thead>' +
          '<tr>' +
            '<th>Lần</th>' +
            '<th>Thời gian nộp</th>' +
            '<th>Chế độ</th>' +
            '<th>Trắc nghiệm</th>' +
            '<th>Tự luận</th>' +
            '<th>Tổng điểm</th>' +
            '<th>Mốc 8.0đ</th>' +
          '</tr>' +
        '</thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table>';
  }

  /* ==========================================================================
     10. FLOATING / DRAWER "GIA SƯ 1-1" QUICK HELPER
     ========================================================================== */
  function openTutorDrawer(focusSearch, expandCheatsheet) {
    if (!DOM.tutorDrawer || !DOM.tutorDrawerBackdrop) return;
    DOM.tutorDrawerBackdrop.hidden = false;
    DOM.tutorDrawer.hidden = false;
    if (expandCheatsheet && DOM.tutorCheatsheetBody && DOM.btnToggleCheatsheet) {
      DOM.tutorCheatsheetBody.hidden = false;
      DOM.btnToggleCheatsheet.setAttribute('aria-expanded', 'true');
    }
    renderTutorSearchResults(DOM.tutorQueryInput ? DOM.tutorQueryInput.value : '');
    if (focusSearch && DOM.tutorQueryInput) {
      setTimeout(function () { DOM.tutorQueryInput.focus(); }, 30);
    }
  }

  function closeTutorDrawer() {
    if (!DOM.tutorDrawer || !DOM.tutorDrawerBackdrop) return;
    DOM.tutorDrawer.hidden = true;
    DOM.tutorDrawerBackdrop.hidden = true;
  }

  function renderTutorSearchResults(rawQuery) {
    if (!DOM.tutorResultsContainer) return;
    const q = String(rawQuery || '').trim().toLowerCase();
    if (DOM.tutorQueryClear) {
      DOM.tutorQueryClear.hidden = !q;
    }

    if (!q) {
      // Show top high-yield 8.0+ Tutor Tips across the 4 lectures by default
      const featured = [];
      DATA.lectures.forEach(function (lec) {
        if (lec.topics[0]) featured.push(lec.topics[0]);
        if (lec.topics[2]) featured.push(lec.topics[2]);
      });
      DOM.tutorResultsContainer.innerHTML =
        '<div class="sidebar-subheading">💡 Gợi ý Mẹo Gia sư 1-1 Trọng tâm (Hoặc gõ từ khóa ở trên)</div>' +
        featured.slice(0, 6).map(function (t) {
          return (
            '<div class="tutor-result-card">' +
              '<div class="kpi-eyebrow">' + escapeHtml(LECTURE_SHORT_LABELS[t.lectureId] || t.lectureId) + '</div>' +
              '<h4 class="tutor-result-title">' + escapeHtml(t.title) + '</h4>' +
              (t.tutorTip ? '<div class="rec-body">🧑‍🏫 ' + escapeHtml(t.tutorTip) + '</div>' : '') +
              '<div><button type="button" class="btn btn-xs btn-secondary" data-action="jump-study-topic" data-lecture-id="' + escapeHtml(t.lectureId) + '" data-topic-id="' + escapeHtml(t.id) + '">Đi tới chuyên đề này →</button></div>' +
            '</div>'
          );
        }).join('');
      return;
    }

    const stopWords = { vs: true, va: true, 'và': true, la: true, 'là': true, gi: true, 'gì': true, the: true, in: true };
    const tokens = q
      .split(/\s+/)
      .map(function (x) { return x.trim(); })
      .filter(function (x) { return x.length >= 2 && !stopWords[x]; });
    const searchTerms = tokens.length ? tokens : [q];

    const scored = [];
    getAllTopics().forEach(function (t) {
      let score = 0;
      const titleLow = t.title.toLowerCase();
      const tipLow = t.tutorTip.toLowerCase();
      if (titleLow.includes(q)) score += 20;
      if (tipLow.includes(q)) score += 14;
      if (t.searchBlob.includes(q)) score += 8;

      let matchedTokenCount = 0;
      searchTerms.forEach(function (term) {
        let hit = false;
        if (titleLow.includes(term)) { score += 8; hit = true; }
        if (tipLow.includes(term)) { score += 5; hit = true; }
        t.commonMistakes.forEach(function (cm) {
          const cmBlob = (cm.mistake + ' ' + cm.wrongCode + ' ' + cm.rightCode + ' ' + cm.why).toLowerCase();
          if (cmBlob.includes(term)) { score += 4; hit = true; }
        });
        if (!hit && t.searchBlob.includes(term)) { score += 2; hit = true; }
        if (hit) matchedTokenCount += 1;
      });

      if (matchedTokenCount === searchTerms.length && searchTerms.length > 1) {
        score += 15;
      }

      if (score > 0) {
        // Find best matching commonMistake if any
        let bestMistake = null;
        for (let i = 0; i < t.commonMistakes.length; i++) {
          const cm = t.commonMistakes[i];
          const cmBlob = (cm.mistake + ' ' + cm.wrongCode + ' ' + cm.rightCode + ' ' + cm.why).toLowerCase();
          if (searchTerms.some(function (term) { return cmBlob.includes(term); })) {
            bestMistake = cm;
            break;
          }
        }
        scored.push({ topic: t, score: score, bestMistake: bestMistake });
      }
    });

    scored.sort(function (a, b) { return b.score - a.score; });

    if (!scored.length) {
      DOM.tutorResultsContainer.innerHTML =
        '<div class="empty-state-box">Không tìm thấy mục khớp với "<strong>' + escapeHtml(rawQuery) + '</strong>". Thử gõ tên hàm Python (<code>slice</code>, <code>append</code>, <code>range</code>, <code>subplot</code>) hoặc lệnh LaTeX (<code>emph</code>, <code>align</code>, <code>caption</code>).</div>';
      return;
    }

    DOM.tutorResultsContainer.innerHTML =
      '<div class="sidebar-subheading">🎯 Trả lời nhanh từ Gia sư 1-1 (' + scored.length + ' kết quả liên quan)</div>' +
      scored.slice(0, 8).map(function (item) {
        const t = item.topic;
        const cm = item.bestMistake || t.commonMistakes[0] || null;
        return (
          '<div class="tutor-result-card">' +
            '<div class="kpi-eyebrow">' + escapeHtml(LECTURE_SHORT_LABELS[t.lectureId] || t.lectureId) + ' • Chuyên đề ' + t.lectureNumber + '.' + t.indexInLecture + '</div>' +
            '<h4 class="tutor-result-title">' + escapeHtml(t.title) + '</h4>' +
            (t.tutorTip
              ? '<div class="tutor-tip-box" style="padding:0.65rem 0.8rem;">' +
                  '<div class="tutor-tip-content"><strong>💡 Mẹo Gia sư 1-1:</strong> ' + escapeHtml(t.tutorTip) + '</div>' +
                '</div>'
              : '') +
            (cm
              ? '<div class="why-box">' +
                  '<div><strong>⚠️ Bẫy hay gặp:</strong> ' + escapeHtml(cm.mistake) + '</div>' +
                  '<div style="margin-top:0.25rem;font-size:0.8rem;">❌ Sai: <code>' + escapeHtml(cm.wrongCode) + '</code> → ✅ Đúng: <code>' + escapeHtml(cm.rightCode) + '</code></div>' +
                  (cm.why ? '<div style="margin-top:0.25rem;">' + escapeHtml(cm.why) + '</div>' : '') +
                '</div>'
              : '') +
            '<div>' +
              '<button type="button" class="btn btn-xs btn-primary" data-action="jump-study-topic" data-lecture-id="' + escapeHtml(t.lectureId) + '" data-topic-id="' + escapeHtml(t.id) + '">' +
                '📖 Mở chuyên đề đầy đủ &amp; làm bài tập →' +
              '</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');
  }

  /* ==========================================================================
     11. INTERACTIVE EVENT HANDLERS & DELEGATION
     ========================================================================== */
  function findMiniExerciseById(exId) {
    for (let i = 0; i < DATA.lectures.length; i++) {
      const topics = DATA.lectures[i].topics;
      for (let j = 0; j < topics.length; j++) {
        const list = topics[j].miniExercises;
        for (let k = 0; k < list.length; k++) {
          if (list[k].id === exId) {
            return { exercise: list[k], topic: topics[j], lecture: DATA.lectures[i] };
          }
        }
      }
    }
    return null;
  }

  function refreshSingleMiniExerciseDom(exId) {
    const found = findMiniExerciseById(exId);
    if (!found || !DOM.topicsContainer) return;
    const card = DOM.topicsContainer.querySelector('[data-mini-ex-card="' + cssEscape(exId) + '"]');
    if (!card) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = renderMiniExerciseCard(found.exercise);
    const nextEl = wrapper.firstElementChild;
    if (nextEl) {
      card.replaceWith(nextEl);
      renderMathSafe(nextEl);
    }
    renderLectureHero();
    updateHeaderBadges();
  }

  function refreshSingleExamQuestionDom(qId) {
    if (!DOM.examQuestionsContainer) return;
    const card = DOM.examQuestionsContainer.querySelector('[data-exam-q-card="' + cssEscape(qId) + '"]');
    const mcqQ = DATA.exam.mcq.find(function (q) { return q.id === qId; });
    const essayQ = DATA.exam.essay.find(function (q) { return q.id === qId; });
    if (!card || (!mcqQ && !essayQ)) return;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = mcqQ ? renderMcqExamCard(mcqQ) : renderEssayExamCard(essayQ);
    const nextEl = wrapper.firstElementChild;
    if (nextEl) {
      card.replaceWith(nextEl);
      renderMathSafe(nextEl);
    }
    const evalSummary = computeFullExamEvaluation();
    renderExamHeaderAndBanner(evalSummary);
    renderExamNavigator();
    updateHeaderBadges();
  }

  function bindEvents() {
    // Header Tabs, Mobile Sticky Bottom Nav & Brand
    if (DOM.brandHomeBtn) {
      DOM.brandHomeBtn.addEventListener('click', function () {
        closeTutorDrawer();
        closeDeviceModal();
        switchTab('learn');
      });
    }
    [DOM.navTabLearn, DOM.navTabExam, DOM.navTabEval, DOM.mnavLearn, DOM.mnavExam, DOM.mnavEval].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener('click', function () {
        closeTutorDrawer();
        closeDeviceModal();
        switchTab(btn.getAttribute('data-tab'));
      });
    });
    if (DOM.mnavTutor) {
      DOM.mnavTutor.addEventListener('click', function () {
        closeDeviceModal();
        if (DOM.tutorDrawer && !DOM.tutorDrawer.hidden) {
          closeTutorDrawer();
        } else {
          openTutorDrawer(true, false);
        }
      });
    }

    // Device / Mobile Browser & Sync Modal Triggers
    if (DOM.btnOpenDevices) {
      DOM.btnOpenDevices.addEventListener('click', openDeviceModal);
    }
    if (DOM.btnCloseDevices) {
      DOM.btnCloseDevices.addEventListener('click', closeDeviceModal);
    }
    if (DOM.deviceModalBackdrop) {
      DOM.deviceModalBackdrop.addEventListener('click', closeDeviceModal);
    }
    if (DOM.btnCopyFirewall) {
      DOM.btnCopyFirewall.addEventListener('click', function () {
        copyTextSafe(
          'New-NetFirewallRule -DisplayName "ICT1001 Tutor" -Direction Inbound -LocalPort 4173 -Protocol TCP -Action Allow',
          '📋 Đã copy lệnh PowerShell mở cổng 4173!'
        );
      });
    }
    if (DOM.btnExportFile) {
      DOM.btnExportFile.addEventListener('click', handleExportJsonFile);
    }
    if (DOM.btnExportCopy) {
      DOM.btnExportCopy.addEventListener('click', function () {
        const json = getExportProgressJson();
        if (DOM.syncCodeTextarea) {
          DOM.syncCodeTextarea.value = json;
        }
        copyTextSafe(json, '📋 Đã copy mã JSON tiến độ! Hãy gửi sang trình duyệt kia và dán vào ô Nhập.');
      });
    }
    if (DOM.btnImportFileTrigger && DOM.importFileInput) {
      DOM.btnImportFileTrigger.addEventListener('click', function () {
        DOM.importFileInput.value = '';
        DOM.importFileInput.click();
      });
      DOM.importFileInput.addEventListener('change', function () {
        const file = DOM.importFileInput.files && DOM.importFileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          applyImportedProgress(String(reader.result || ''));
        };
        reader.readAsText(file, 'utf-8');
      });
    }
    if (DOM.btnImportPaste && DOM.syncCodeTextarea) {
      DOM.btnImportPaste.addEventListener('click', function () {
        const raw = DOM.syncCodeTextarea.value.trim();
        if (!raw) {
          showToast('⚠️ Hãy dán mã JSON tiến độ vào ô văn bản trước khi nhấn Nhập!');
          return;
        }
        applyImportedProgress(raw);
      });
    }

    // Theme Toggle
    if (DOM.btnThemeToggle) {
      DOM.btnThemeToggle.addEventListener('click', function () {
        applyTheme(STATE.theme === 'dark' ? 'light' : 'dark');
        saveState();
      });
    }

    // Tutor Drawer Triggers
    if (DOM.btnOpenTutor) {
      DOM.btnOpenTutor.addEventListener('click', function () { openTutorDrawer(true, false); });
    }
    if (DOM.tutorFab) {
      DOM.tutorFab.addEventListener('click', function () { openTutorDrawer(true, false); });
    }
    if (DOM.btnCloseTutor) {
      DOM.btnCloseTutor.addEventListener('click', closeTutorDrawer);
    }
    if (DOM.tutorDrawerBackdrop) {
      DOM.tutorDrawerBackdrop.addEventListener('click', closeTutorDrawer);
    }
    if (DOM.btnToggleCheatsheet && DOM.tutorCheatsheetBody) {
      DOM.btnToggleCheatsheet.addEventListener('click', function () {
        const nextHidden = !DOM.tutorCheatsheetBody.hidden;
        DOM.tutorCheatsheetBody.hidden = nextHidden;
        DOM.btnToggleCheatsheet.setAttribute('aria-expanded', nextHidden ? 'false' : 'true');
      });
    }
    if (DOM.tutorQueryInput) {
      DOM.tutorQueryInput.addEventListener('input', function () {
        renderTutorSearchResults(DOM.tutorQueryInput.value);
      });
    }
    if (DOM.tutorQueryClear && DOM.tutorQueryInput) {
      DOM.tutorQueryClear.addEventListener('click', function () {
        DOM.tutorQueryInput.value = '';
        renderTutorSearchResults('');
        DOM.tutorQueryInput.focus();
      });
    }
    if (DOM.tutorQuickChips) {
      DOM.tutorQuickChips.addEventListener('click', function (e) {
        const chip = e.target.closest('[data-tutor-chip]');
        if (!chip || !DOM.tutorQueryInput) return;
        DOM.tutorQueryInput.value = chip.getAttribute('data-tutor-chip') || '';
        renderTutorSearchResults(DOM.tutorQueryInput.value);
      });
    }

    // Global Keyboard Shortcuts (Ctrl+K for Tutor Drawer, Esc to close modals/drawers)
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        closeDeviceModal();
        openTutorDrawer(true, false);
      } else if (e.key === 'Escape') {
        if (DOM.deviceModal && !DOM.deviceModal.hidden) {
          closeDeviceModal();
        } else if (DOM.tutorDrawer && !DOM.tutorDrawer.hidden) {
          closeTutorDrawer();
        }
      }
    });

    // Learn Search & Topic Filter
    if (DOM.learnSearchInput) {
      DOM.learnSearchInput.addEventListener('input', function () {
        STATE.learnSearch = DOM.learnSearchInput.value || '';
        if (DOM.learnSearchClear) {
          DOM.learnSearchClear.hidden = !STATE.learnSearch.trim();
        }
        renderLearnView();
      });
    }
    if (DOM.learnSearchClear && DOM.learnSearchInput) {
      DOM.learnSearchClear.addEventListener('click', function () {
        STATE.learnSearch = '';
        DOM.learnSearchInput.value = '';
        DOM.learnSearchClear.hidden = true;
        renderLearnView();
      });
    }
    if (DOM.topicFilterBar) {
      DOM.topicFilterBar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-topic-filter]');
        if (!btn) return;
        STATE.topicFilter = btn.getAttribute('data-topic-filter') || 'all';
        saveState();
        renderLearnView();
      });
    }
    if (DOM.btnResetChecklist) {
      DOM.btnResetChecklist.addEventListener('click', function () {
        const lec = getActiveLecture();
        if (!lec) return;
        STATE.checklists[lec.id] = {};
        saveState();
        renderLearnView();
        showToast('Đã đặt lại Checklist ôn nhanh của ' + lec.shortLabel);
      });
    }

    // Exam Mode, Timer, Filter & Actions
    if (DOM.btnModeCoaching) {
      DOM.btnModeCoaching.addEventListener('click', function () {
        stopExamTimer();
        STATE.examSession.mode = 'coaching';
        saveState();
        renderExamView();
      });
    }
    if (DOM.btnModeTimed) {
      DOM.btnModeTimed.addEventListener('click', function () {
        STATE.examSession.mode = 'timed';
        saveState();
        renderExamView();
        if (!STATE.examSession.submitted && !timerRunning) {
          startExamTimer();
        }
      });
    }
    if (DOM.btnTimerToggle) {
      DOM.btnTimerToggle.addEventListener('click', function () {
        if (timerRunning) stopExamTimer();
        else startExamTimer();
      });
    }
    if (DOM.examFilterBar) {
      DOM.examFilterBar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-exam-filter]');
        if (!btn) return;
        STATE.examSession.filter = btn.getAttribute('data-exam-filter') || 'all';
        saveState();
        renderExamView();
      });
    }
    if (DOM.btnSubmitExam) {
      DOM.btnSubmitExam.addEventListener('click', submitFullExam);
    }
    if (DOM.btnResetExam) {
      DOM.btnResetExam.addEventListener('click', function () {
        stopExamTimer();
        const keepMode = STATE.examSession.mode;
        STATE.examSession = createDefaultExamSession(DATA.exam.meta.durationMinutes, DATA.exam.essay);
        STATE.examSession.mode = keepMode;
        saveState();
        renderExamView();
        updateHeaderBadges();
        showToast('🔄 Đã tạo lại bài làm mới. Chúc bạn bứt phá mốc 8.0+!');
      });
    }
    if (DOM.btnRetryWrong) {
      DOM.btnRetryWrong.addEventListener('click', function () {
        // Grade first if not yet submitted so we know which ones are wrong
        const evalSummary = computeFullExamEvaluation();
        const wrongIds = [];
        evalSummary.mcqDetails.forEach(function (d) {
          if (!d.result.isCorrect) wrongIds.push(d.question.id);
        });
        evalSummary.essayDetails.forEach(function (d) {
          if (d.result.earned < d.question.points - 1e-6) wrongIds.push(d.question.id);
        });

        if (!wrongIds.length) {
          showToast('🏆 Tuyệt vời! Bạn đã đạt tối đa 10.0/10.0 điểm, không có câu sai nào cần làm lại!');
          return;
        }

        stopExamTimer();
        STATE.examSession.submitted = false;
        STATE.examSession.mode = 'coaching';
        STATE.examSession.filter = 'wrong';
        STATE.examSession.retrySubset = wrongIds;

        wrongIds.forEach(function (qId) {
          delete STATE.examSession.mcqAnswers[qId];
          delete STATE.examSession.gradedItems[qId];
          if (STATE.examSession.rubricOverrides) {
            delete STATE.examSession.rubricOverrides[qId];
          }
        });

        saveState();
        renderExamView();
        updateHeaderBadges();
        showToast('🔁 Đã lọc riêng ' + wrongIds.length + ' câu chưa đạt điểm tối đa để bạn luyện lại 1-1!');
      });
    }

    // Tab 3 Buttons
    if (DOM.btnEvalStartExam) {
      DOM.btnEvalStartExam.addEventListener('click', function () { switchTab('exam'); });
    }
    if (DOM.btnClearHistory) {
      DOM.btnClearHistory.addEventListener('click', function () {
        STATE.examHistory = [];
        saveState();
        renderEvalView();
        updateHeaderBadges();
        showToast('Đã xóa lịch sử các lần nộp bài.');
      });
    }

    // Delegated Input & Keydown Events (Mini-exercise fill, Prediction input, Essay Textarea Tab key)
    document.addEventListener('input', function (e) {
      const predInput = e.target.closest('[data-prediction-input]');
      if (predInput) {
        const exKey = predInput.getAttribute('data-prediction-input');
        STATE.revealedExamples[exKey] = Object.assign(
          { revealed: false },
          STATE.revealedExamples[exKey] || {},
          { userPrediction: predInput.value }
        );
        saveState();
        return;
      }

      const miniCodeInput = e.target.closest('[data-mini-code-input]');
      if (miniCodeInput) {
        const exId = miniCodeInput.getAttribute('data-mini-code-input');
        const found = findMiniExerciseById(exId);
        const prev = found ? getSafeMiniExState(found.exercise) : {};
        STATE.miniExercises[exId] = Object.assign({}, prev, {
          textAnswer: miniCodeInput.value,
          edited: true
        });
        saveState();
        return;
      }

      const essayTextarea = e.target.closest('[data-essay-input]');
      if (essayTextarea) {
        const qId = essayTextarea.getAttribute('data-essay-input');
        STATE.examSession.essayAnswers[qId] = essayTextarea.value;
        STATE.examSession.essayEdited[qId] = true;
        saveState();
        const evalSummary = computeFullExamEvaluation();
        if (DOM.examAnsweredSummary) {
          DOM.examAnsweredSummary.textContent = 'Đã làm: ' + evalSummary.answeredCount + ' / ' + evalSummary.totalQuestions + ' câu';
        }
        renderExamNavigator();
      }
    });

    document.addEventListener('keydown', function (e) {
      // Ctrl+Enter / Cmd+Enter runs code check inside mini-exercise editor
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        const miniTa = e.target.closest('[data-mini-code-input]');
        if (miniTa) {
          e.preventDefault();
          handleCheckMiniExercise(miniTa.getAttribute('data-mini-code-input'));
          return;
        }
      }

      // Tab / Shift+Tab indentation inside Essay or Mini-Exercise <textarea>
      if (e.key === 'Tab') {
        const ta = e.target.closest('[data-essay-input], [data-mini-code-input]');
        if (!ta) return;
        e.preventDefault();
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        const val = ta.value;

        if (e.shiftKey) {
          const before = val.slice(0, start);
          const lineStart = before.lastIndexOf('\n') + 1;
          const currentLinePrefix = val.slice(lineStart, start);
          const removeMatch = currentLinePrefix.match(/^ {1,4}/);
          if (removeMatch) {
            const count = removeMatch[0].length;
            ta.value = val.slice(0, lineStart) + val.slice(lineStart + count);
            ta.selectionStart = Math.max(lineStart, start - count);
            ta.selectionEnd = Math.max(lineStart, end - count);
          }
        } else {
          ta.value = val.slice(0, start) + '    ' + val.slice(end);
          ta.selectionStart = ta.selectionEnd = start + 4;
        }

        const essayId = ta.getAttribute('data-essay-input');
        const miniExId = ta.getAttribute('data-mini-code-input');
        if (essayId) {
          STATE.examSession.essayAnswers[essayId] = ta.value;
          STATE.examSession.essayEdited[essayId] = true;
          saveState();
        } else if (miniExId) {
          const found = findMiniExerciseById(miniExId);
          const prev = found ? getSafeMiniExState(found.exercise) : {};
          STATE.miniExercises[miniExId] = Object.assign({}, prev, {
            textAnswer: ta.value,
            edited: true
          });
          saveState();
        }
      }
    });

    // Delegated Change Events (Checklist & Rubric Override Checkboxes)
    document.addEventListener('change', function (e) {
      const checkInput = e.target.closest('[data-action="toggle-checklist"]');
      if (checkInput) {
        const lecId = checkInput.getAttribute('data-lecture-id');
        const idx = Number(checkInput.getAttribute('data-check-idx'));
        if (!STATE.checklists[lecId]) STATE.checklists[lecId] = {};
        STATE.checklists[lecId][idx] = checkInput.checked;
        saveState();
        renderLearnSidebar(getFilteredTopicsForLearn());
        renderLectureHero();
        return;
      }

      const rubricCb = e.target.closest('[data-action="toggle-rubric-override"]');
      if (rubricCb) {
        const qId = rubricCb.getAttribute('data-q-id');
        const rId = rubricCb.getAttribute('data-rubric-id');
        if (!STATE.examSession.rubricOverrides) STATE.examSession.rubricOverrides = {};
        if (!STATE.examSession.rubricOverrides[qId]) STATE.examSession.rubricOverrides[qId] = {};
        STATE.examSession.rubricOverrides[qId][rId] = rubricCb.checked;

        const evalSummary = computeFullExamEvaluation();
        if (STATE.examSession.submitted) {
          recordOrUpdateExamAttempt(evalSummary, true);
        } else {
          saveState();
        }
        refreshSingleExamQuestionDom(qId);
      }
    });

    // Delegated Click Actions across all views & drawer
    document.addEventListener('click', function (e) {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.getAttribute('data-action');

      switch (action) {
        case 'select-lecture': {
          const lecId = actionEl.getAttribute('data-lecture-id');
          STATE.activeLectureId = lecId;
          STATE.learnSearch = '';
          if (DOM.learnSearchInput) DOM.learnSearchInput.value = '';
          if (DOM.learnSearchClear) DOM.learnSearchClear.hidden = true;
          saveState();
          renderLearnView();
          break;
        }

        case 'scroll-topic': {
          const topicId = actionEl.getAttribute('data-topic-id');
          const card = DOM.topicsContainer && DOM.topicsContainer.querySelector('[data-topic-card="' + cssEscape(topicId) + '"]');
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'start' });
            card.classList.remove('is-highlighted');
            void card.offsetWidth;
            card.classList.add('is-highlighted');
          }
          break;
        }

        case 'clear-learn-search': {
          STATE.learnSearch = '';
          if (DOM.learnSearchInput) DOM.learnSearchInput.value = '';
          if (DOM.learnSearchClear) DOM.learnSearchClear.hidden = true;
          renderLearnView();
          break;
        }

        case 'reset-learn-filters': {
          STATE.learnSearch = '';
          STATE.topicFilter = 'all';
          if (DOM.learnSearchInput) DOM.learnSearchInput.value = '';
          if (DOM.learnSearchClear) DOM.learnSearchClear.hidden = true;
          saveState();
          renderLearnView();
          break;
        }

        case 'open-tutor-cheatsheet': {
          openTutorDrawer(false, true);
          break;
        }

        case 'go-exam-tab': {
          switchTab('exam');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;
        }

        case 'toggle-mastery': {
          const topicId = actionEl.getAttribute('data-topic-id');
          if (STATE.masteredTopics[topicId]) {
            delete STATE.masteredTopics[topicId];
          } else {
            STATE.masteredTopics[topicId] = true;
            showToast('✓ Đã đánh dấu nắm vững chuyên đề!');
          }
          saveState();
          renderLearnView();
          updateHeaderBadges();
          break;
        }

        case 'toggle-example-trace': {
          const exKey = actionEl.getAttribute('data-example-key');
          const cur = STATE.revealedExamples[exKey] || { revealed: false, userPrediction: '' };
          STATE.revealedExamples[exKey] = {
            revealed: !cur.revealed,
            userPrediction: cur.userPrediction || ''
          };
          saveState();
          renderLearnView();
          break;
        }

        case 'check-mini-ex': {
          handleCheckMiniExercise(actionEl.getAttribute('data-ex-id'));
          break;
        }

        case 'hint-mini-ex': {
          const exId = actionEl.getAttribute('data-ex-id');
          const found = findMiniExerciseById(exId);
          if (!found) break;
          const prev = getSafeMiniExState(found.exercise);
          let liveVal = prev.textAnswer;
          if (DOM && DOM.topicsContainer) {
            const taEl = DOM.topicsContainer.querySelector('[data-mini-code-input="' + cssEscape(exId) + '"]');
            if (taEl) liveVal = taEl.value;
          }
          STATE.miniExercises[exId] = Object.assign({}, prev, {
            textAnswer: liveVal,
            hintsShown: (prev.hintsShown || 0) + 1
          });
          saveState();
          refreshSingleMiniExerciseDom(exId);
          break;
        }

        case 'toggle-mini-solution': {
          const exId = actionEl.getAttribute('data-ex-id');
          const found = findMiniExerciseById(exId);
          if (!found) break;
          const prev = getSafeMiniExState(found.exercise);
          let liveVal = prev.textAnswer;
          if (DOM && DOM.topicsContainer) {
            const taEl = DOM.topicsContainer.querySelector('[data-mini-code-input="' + cssEscape(exId) + '"]');
            if (taEl) liveVal = taEl.value;
          }
          STATE.miniExercises[exId] = Object.assign({}, prev, {
            textAnswer: liveVal,
            showSolution: !prev.showSolution
          });
          saveState();
          refreshSingleMiniExerciseDom(exId);
          break;
        }

        case 'reset-mini-ex': {
          const exId = actionEl.getAttribute('data-ex-id');
          const found = findMiniExerciseById(exId);
          const starter = found ? (found.exercise.starterCode || '') : '';
          const prev = found ? getSafeMiniExState(found.exercise) : {};
          STATE.miniExercises[exId] = {
            solved: !!prev.solved,
            attempts: prev.attempts || 0,
            textAnswer: starter,
            edited: false,
            checked: false,
            lastCorrect: false,
            showSolution: false,
            hintsShown: 0
          };
          saveState();
          refreshSingleMiniExerciseDom(exId);
          break;
        }

        case 'select-exam-mcq': {
          const qId = actionEl.getAttribute('data-q-id');
          if (STATE.examSession.submitted) return;
          const optIdx = Number(actionEl.getAttribute('data-opt-idx'));
          STATE.examSession.mcqAnswers[qId] = optIdx;
          delete STATE.examSession.gradedItems[qId];
          saveState();
          refreshSingleExamQuestionDom(qId);
          break;
        }

        case 'toggle-flag-q': {
          const qId = actionEl.getAttribute('data-q-id');
          STATE.examSession.flagged[qId] = !STATE.examSession.flagged[qId];
          saveState();
          refreshSingleExamQuestionDom(qId);
          break;
        }

        case 'hint-exam-q': {
          const qId = actionEl.getAttribute('data-q-id');
          STATE.examSession.hintsShown[qId] = (STATE.examSession.hintsShown[qId] || 0) + 1;
          saveState();
          refreshSingleExamQuestionDom(qId);
          break;
        }

        case 'grade-single-q': {
          syncLiveEssayInputsFromDom();
          const qId = actionEl.getAttribute('data-q-id');
          STATE.examSession.gradedItems[qId] = true;
          saveState();
          refreshSingleExamQuestionDom(qId);
          break;
        }

        case 'restore-starter-code': {
          const qId = actionEl.getAttribute('data-q-id');
          const essayQ = DATA.exam.essay.find(function (q) { return q.id === qId; });
          if (!essayQ) return;
          STATE.examSession.essayAnswers[qId] = essayQ.starterCode || '';
          STATE.examSession.essayEdited[qId] = false;
          if (STATE.examSession.rubricOverrides) {
            delete STATE.examSession.rubricOverrides[qId];
          }
          saveState();
          refreshSingleExamQuestionDom(qId);
          break;
        }

        case 'jump-exam-q': {
          const qId = actionEl.getAttribute('data-q-id');
          let card = DOM.examQuestionsContainer && DOM.examQuestionsContainer.querySelector('[data-exam-q-card="' + cssEscape(qId) + '"]');
          if (!card && STATE.examSession.filter !== 'all') {
            STATE.examSession.filter = 'all';
            saveState();
            renderExamView();
            card = DOM.examQuestionsContainer && DOM.examQuestionsContainer.querySelector('[data-exam-q-card="' + cssEscape(qId) + '"]');
          }
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          break;
        }

        case 'reset-exam-filter': {
          STATE.examSession.filter = 'all';
          STATE.examSession.retrySubset = null;
          saveState();
          renderExamView();
          break;
        }

        case 'goto-eval-report': {
          switchTab('eval');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;
        }

        case 'jump-study-topic': {
          const lecId = actionEl.getAttribute('data-lecture-id');
          const topicId = actionEl.getAttribute('data-topic-id');
          navigateToTopic(lecId, topicId);
          break;
        }

        case 'copy-lan-url': {
          const urlToCopy = actionEl.getAttribute('data-url') || '';
          copyTextSafe(urlToCopy, '📋 Đã copy đường dẫn: ' + urlToCopy);
          break;
        }

        case 'select-qr-url': {
          const qrUrl = actionEl.getAttribute('data-url') || '';
          if (qrUrl && DOM.lanQrBox) {
            DOM.lanQrBox.innerHTML = generateQrSvg(qrUrl);
            if (DOM.lanQrCaption) DOM.lanQrCaption.textContent = qrUrl;
          }
          break;
        }

        case 'quick-insert': {
          const kind = actionEl.getAttribute('data-qi-kind');
          const targetId = actionEl.getAttribute('data-qi-target');
          const snippet = actionEl.getAttribute('data-qi-val') || '';
          handleQuickInsert(kind, targetId, snippet);
          break;
        }
      }
    });
  }

  function handleQuickInsert(kind, targetId, snippet) {
    if (!targetId) return;
    let field = null;
    if (kind === 'essay' && DOM.examQuestionsContainer) {
      field = DOM.examQuestionsContainer.querySelector('[data-essay-input="' + cssEscape(targetId) + '"]');
    } else if (kind === 'mini-code' && DOM.topicsContainer) {
      field = DOM.topicsContainer.querySelector('[data-mini-code-input="' + cssEscape(targetId) + '"]');
    }
    if (!field) return;

    const start = typeof field.selectionStart === 'number' ? field.selectionStart : field.value.length;
    const end = typeof field.selectionEnd === 'number' ? field.selectionEnd : field.value.length;
    const val = field.value || '';
    field.value = val.slice(0, start) + snippet + val.slice(end);
    const nextPos = start + snippet.length;
    field.focus();
    try {
      field.setSelectionRange(nextPos, nextPos);
    } catch (_err) {
      // Ignore if input type does not support selection range
    }

    if (kind === 'essay') {
      STATE.examSession.essayAnswers[targetId] = field.value;
      STATE.examSession.essayEdited[targetId] = true;
      saveState();
      const evalSummary = computeFullExamEvaluation();
      if (DOM.examAnsweredSummary) {
        DOM.examAnsweredSummary.textContent = 'Đã làm: ' + evalSummary.answeredCount + ' / ' + evalSummary.totalQuestions + ' câu';
      }
      renderExamNavigator();
    } else if (kind === 'mini-code') {
      const found = findMiniExerciseById(targetId);
      const prev = found ? getSafeMiniExState(found.exercise) : {};
      STATE.miniExercises[targetId] = Object.assign({}, prev, {
        textAnswer: field.value,
        edited: true
      });
      saveState();
    }
  }

  function openDeviceModal() {
    closeTutorDrawer();
    if (!DOM.deviceModal || !DOM.deviceModalBackdrop) return;
    DOM.deviceModalBackdrop.hidden = false;
    DOM.deviceModal.hidden = false;
    loadLanInfoForModal();
  }

  function closeDeviceModal() {
    if (!DOM.deviceModal || !DOM.deviceModalBackdrop) return;
    DOM.deviceModal.hidden = true;
    DOM.deviceModalBackdrop.hidden = true;
  }

  function renderLanModalContent(urls, primaryUrl, noteText) {
    if (DOM.lanQrBox) {
      DOM.lanQrBox.innerHTML = generateQrSvg(primaryUrl);
    }
    if (DOM.lanQrCaption) {
      DOM.lanQrCaption.textContent = primaryUrl;
    }
    if (!DOM.lanUrlsList) return;

    const listHtml = urls.map(function (u, idx) {
      const badge = idx === 0 ? 'Khuyên dùng cho Điện thoại' : ('Địa chỉ #' + (idx + 1));
      return (
        '<div class="lan-url-row">' +
          '<div>' +
            '<div class="kpi-eyebrow">' + escapeHtml(badge) + '</div>' +
            '<a class="lan-url-link" href="' + escapeHtml(u) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(u) + '</a>' +
          '</div>' +
          '<div class="ex-actions-row">' +
            (urls.length > 1
              ? '<button type="button" class="btn btn-xs btn-outline" data-action="select-qr-url" data-url="' + escapeHtml(u) + '">Đổi QR</button>'
              : '') +
            '<button type="button" class="btn btn-xs btn-secondary" data-action="copy-lan-url" data-url="' + escapeHtml(u) + '">📋 Copy Link</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    DOM.lanUrlsList.innerHTML = listHtml + (noteText ? '<div class="sidebar-hint">' + escapeHtml(noteText) + '</div>' : '');
  }

  function loadLanInfoForModal() {
    const currentHref = (typeof window !== 'undefined' && window.location && window.location.href)
      ? window.location.href.split('#')[0]
      : 'http://localhost:4173';

    fetch('./api/lan-info', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('No dynamic LAN endpoint');
        return res.json();
      })
      .then(function (info) {
        const lanUrls = Array.isArray(info && info.lanUrls) ? info.lanUrls : [];
        if (lanUrls.length > 0) {
          const allUrls = lanUrls.concat(info.localUrl ? [info.localUrl] : []);
          renderLanModalContent(allUrls, lanUrls[0], 'Quét mã QR bằng Camera iPhone (Safari) hoặc Android (Chrome) để mở ngay.');
        } else {
          const fallbackUrl = (info && info.localUrl) || currentHref;
          renderLanModalContent([fallbackUrl], fallbackUrl, 'Chưa phát hiện IP Wi-Fi LAN — hãy kiểm tra kết nối Wi-Fi của máy tính.');
        }
      })
      .catch(function () {
        renderLanModalContent([currentHref], currentHref, 'Đang chạy ở chế độ web tĩnh — quét mã QR hoặc chia sẻ trực tiếp đường dẫn này.');
      });
  }

  function getExportProgressJson() {
    syncLiveEssayInputsFromDom();
    const payload = {
      app: 'usth-ict1001-tutor',
      version: 1,
      exportedAt: new Date().toISOString(),
      state: {
        theme: STATE.theme,
        activeTab: STATE.activeTab,
        activeLectureId: STATE.activeLectureId,
        topicFilter: STATE.topicFilter,
        masteredTopics: STATE.masteredTopics,
        checklists: STATE.checklists,
        miniExercises: STATE.miniExercises,
        revealedExamples: STATE.revealedExamples,
        examSession: STATE.examSession,
        examHistory: STATE.examHistory
      }
    };
    return JSON.stringify(payload, null, 2);
  }

  function handleExportJsonFile() {
    const json = getExportProgressJson();
    const dateTag = new Date().toISOString().slice(0, 10);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ict1001-tien-do-' + dateTag + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast('📤 Đã tải xuống tệp tiến độ .json!');
  }

  function applyImportedProgress(rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      const incoming = (parsed && parsed.state && typeof parsed.state === 'object') ? parsed.state : parsed;
      if (!incoming || typeof incoming !== 'object') {
        throw new Error('Invalid format');
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
      STATE = loadPersistedState(DATA);
      applyTheme(STATE.theme);
      switchTab(STATE.activeTab);
      closeDeviceModal();
      showToast('✅ Đã đồng bộ tiến độ học tập thành công!');
    } catch (_err) {
      showToast('❌ Dữ liệu JSON không hợp lệ. Vui lòng kiểm tra lại tệp hoặc mã đã copy!');
    }
  }

  function handleCheckMiniExercise(exId) {
    const found = findMiniExerciseById(exId);
    if (!found) return;
    const mx = found.exercise;
    const prev = getSafeMiniExState(mx);

    let liveVal = prev.textAnswer;
    if (DOM && DOM.topicsContainer) {
      const taEl = DOM.topicsContainer.querySelector('[data-mini-code-input="' + cssEscape(exId) + '"]');
      if (taEl) liveVal = taEl.value;
    }

    const evalRes = evaluateMiniCodeChecks(mx, liveVal);
    const isCorrect = evalRes.allPassed;
    if (!String(liveVal || '').trim()) {
      showToast('Hãy viết code / lệnh LaTeX vào khung soạn thảo để kiểm tra từng tiêu chí!');
    }

    STATE.miniExercises[exId] = Object.assign({}, prev, {
      textAnswer: liveVal,
      edited: prev.edited || (liveVal !== (mx.starterCode || '')),
      attempts: (prev.attempts || 0) + 1,
      checked: true,
      lastCorrect: isCorrect,
      solved: prev.solved || isCorrect
    });

    saveState();
    refreshSingleMiniExerciseDom(exId);
  }

  /* ==========================================================================
     12. BOOTSTRAP
     ========================================================================== */
  function initApp() {
    DOM = getDomRefs();
    DATA = loadNormalizedData();
    STATE = loadPersistedState(DATA);

    applyTheme(STATE.theme);

    if (DOM.dataWarningBanner && DATA.missingParts.length > 0) {
      DOM.dataWarningBanner.hidden = false;
      DOM.dataWarningBanner.textContent =
        'ℹ️ Một số tệp dữ liệu đang được nạp (' + DATA.missingParts.join(', ') + '). Giao diện vẫn hoạt động an toàn với phần dữ liệu hiện có.';
    }

    bindEvents();
    switchTab(STATE.activeTab);
    renderTutorSearchResults('');
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  }
})();
