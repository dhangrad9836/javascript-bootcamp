/* ===============================================================
   JS Bootcamp — app
   A static, hash-routed learning app. No build step, no deps.
   =============================================================== */
(function () {
  'use strict';

  var WEEKS = window.CURRICULUM || [];
  var CAPSTONE = window.CAPSTONE || null;
  var STORE_KEY = 'jsbootcamp.progress.v1';
  var app = document.getElementById('app');

  /* -------------------------------------------------------------
     Progress store
  ------------------------------------------------------------- */
  function emptyState() {
    return { lessons: {}, quizzes: {}, challenges: {}, projects: {}, started: null };
  }

  var state = (function () {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      var base = emptyState();
      return {
        lessons: raw.lessons || base.lessons,
        quizzes: raw.quizzes || base.quizzes,
        challenges: raw.challenges || base.challenges,
        projects: raw.projects || base.projects,
        started: raw.started || null
      };
    } catch (err) {
      return emptyState();
    }
  })();

  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(state));
      } catch (err) { /* storage full or blocked — ignore */ }
    }, 120);
  }

  function markStart() {
    if (!state.started) { state.started = new Date().toISOString(); save(); }
  }

  /* -------------------------------------------------------------
     Lookups
  ------------------------------------------------------------- */
  var ALL_LESSONS = [];
  var LESSON_INDEX = {};
  var CHALLENGE_INDEX = {};

  WEEKS.forEach(function (week) {
    (week.lessons || []).forEach(function (lesson) {
      var ref = { lesson: lesson, week: week };
      ALL_LESSONS.push(ref);
      LESSON_INDEX[lesson.id] = ref;
    });
    (week.challenges || []).forEach(function (ch) {
      CHALLENGE_INDEX[ch.id] = { challenge: ch, week: week };
    });
  });

  function weekByNumber(n) {
    for (var i = 0; i < WEEKS.length; i++) if (WEEKS[i].number === n) return WEEKS[i];
    return null;
  }

  var TOTAL_LESSONS = ALL_LESSONS.length;
  var TOTAL_CHALLENGES = Object.keys(CHALLENGE_INDEX).length;
  var TOTAL_PROJECTS = WEEKS.filter(function (w) { return w.project; }).length;
  var TOTAL_MINUTES = ALL_LESSONS.reduce(function (n, r) { return n + (r.lesson.minutes || 0); }, 0);

  function lessonsDone() {
    return ALL_LESSONS.filter(function (r) { return state.lessons[r.lesson.id]; }).length;
  }
  function weekLessonsDone(week) {
    return (week.lessons || []).filter(function (l) { return state.lessons[l.id]; }).length;
  }
  function challengesDone() {
    return Object.keys(state.challenges).filter(function (id) {
      return state.challenges[id] && state.challenges[id].done;
    }).length;
  }
  function projectsDone() {
    return WEEKS.filter(function (w) {
      var p = state.projects[w.number];
      return p && w.project && p.checked && p.checked.length === w.project.requirements.length;
    }).length;
  }
  function overallPercent() {
    var done = lessonsDone();
    return TOTAL_LESSONS ? Math.round((done / TOTAL_LESSONS) * 100) : 0;
  }
  function firstIncomplete() {
    for (var i = 0; i < ALL_LESSONS.length; i++) {
      if (!state.lessons[ALL_LESSONS[i].lesson.id]) return ALL_LESSONS[i];
    }
    return ALL_LESSONS[0];
  }
  function nextLessonAfter(id) {
    var idx = ALL_LESSONS.findIndex(function (r) { return r.lesson.id === id; });
    return idx >= 0 ? ALL_LESSONS[idx + 1] || null : null;
  }
  function prevLessonBefore(id) {
    var idx = ALL_LESSONS.findIndex(function (r) { return r.lesson.id === id; });
    return idx > 0 ? ALL_LESSONS[idx - 1] : null;
  }

  /* -------------------------------------------------------------
     Small helpers
  ------------------------------------------------------------- */
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Minimal inline markup: `code` and **bold**. Input is plain text.
  function md(text) {
    return esc(text)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  var KEYWORDS = 'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|' +
    'new|class|extends|super|this|typeof|instanceof|in|of|try|catch|finally|throw|async|await|' +
    'import|export|from|null|undefined|true|false';

  var HL_RE = new RegExp(
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)' +               // comments
    '|(\'(?:\\\\.|[^\'\\\\])*\'|"(?:\\\\.|[^"\\\\])*"|`(?:\\\\.|[^`\\\\])*`)' + // strings
    '|\\b(\\d+(?:\\.\\d+)?)\\b' +                            // numbers
    '|\\b(' + KEYWORDS + ')\\b' +                            // keywords
    '|\\b([A-Za-z_$][\\w$]*)\\b(?=\\()',                     // calls
    'g'
  );

  function highlight(src) {
    var text = String(src).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return text.replace(HL_RE, function (m, com, str, num, key, fn) {
      if (com) return '<span class="tok-com">' + com + '</span>';
      if (str) return '<span class="tok-str">' + str + '</span>';
      if (num) return '<span class="tok-num">' + num + '</span>';
      if (key) return '<span class="tok-key">' + key + '</span>';
      if (fn) return '<span class="tok-fn">' + fn + '</span>';
      return m;
    });
  }

  // Only offer Run when the sample is valid JavaScript. HTML, shell and
  // config samples are shown read-only instead of failing on Run.
  function canRun(code) {
    try {
      new Function('return (async () => {\n' + code + '\n})()');
      return true;
    } catch (err) {
      return false;
    }
  }

  function guessLabel(code) {
    var text = String(code).trim();
    if (text.charAt(0) === '<') return 'html';
    if (text.charAt(0) === '#' || /^(git|npm|npx|mkdir|cd) /.test(text)) return 'terminal';
    return 'javascript';
  }

  function codeBlock(code, opts) {
    opts = opts || {};
    var label = opts.label || guessLabel(code);
    var buttons = '<button type="button" data-act="copy-code">Copy</button>';
    if (opts.runnable !== false && canRun(code)) {
      buttons += '<button type="button" data-act="run-sample">Run</button>';
    }
    return '<div class="code-wrap">' +
      '<div class="code-head">' +
        '<span class="dots"><i></i><i></i><i></i></span>' +
        '<span class="label">' + esc(label) + '</span>' +
        '<span class="spacer"></span>' + buttons +
      '</div>' +
      '<pre><code>' + highlight(code) + '</code></pre>' +
    '</div>';
  }

  function pill(text, kind) {
    return '<span class="pill' + (kind ? ' ' + kind : '') + '">' + esc(text) + '</span>';
  }

  /* -------------------------------------------------------------
     Code execution sandbox
     Runs user code inside a throw-away same-origin iframe so the
     page globals stay clean. Test assertions run in the same scope.
  ------------------------------------------------------------- */
  function formatValue(value) {
    if (typeof value === 'string') return value;
    if (typeof value === 'function') return '[Function ' + (value.name || 'anonymous') + ']';
    if (value instanceof Error) return value.message;
    if (typeof value === 'undefined') return 'undefined';
    if (value === null) return 'null';
    try {
      var seen = [];
      return JSON.stringify(value, function (k, v) {
        if (typeof v === 'object' && v !== null) {
          if (seen.indexOf(v) >= 0) return '[Circular]';
          seen.push(v);
        }
        if (typeof v === 'function') return '[Function]';
        return v;
      }) || String(value);
    } catch (err) {
      return String(value);
    }
  }

  function makeExpect() {
    function fail(msg) { throw new Error(msg); }
    return function expect(actual) {
      return {
        toBe: function (expected) {
          if (!Object.is(actual, expected)) {
            fail('Expected ' + formatValue(expected) + ' but got ' + formatValue(actual));
          }
        },
        toEqual: function (expected) {
          var a = JSON.stringify(actual);
          var b = JSON.stringify(expected);
          if (a !== b) fail('Expected ' + b + ' but got ' + a);
        },
        toBeCloseTo: function (expected, digits) {
          var d = typeof digits === 'number' ? digits : 2;
          if (typeof actual !== 'number' || Math.abs(actual - expected) > Math.pow(10, -d) / 2) {
            fail('Expected about ' + expected + ' but got ' + formatValue(actual));
          }
        },
        toBeTruthy: function () {
          if (!actual) fail('Expected a truthy value but got ' + formatValue(actual));
        },
        toBeFalsy: function () {
          if (actual) fail('Expected a falsy value but got ' + formatValue(actual));
        },
        toThrow: function () {
          if (typeof actual !== 'function') fail('Expected a function to call');
          try { actual(); } catch (err) { return; }
          fail('Expected the function to throw, but it did not');
        }
      };
    };
  }

  function runCode(code, tests) {
    return new Promise(function (resolve) {
      var frame = document.createElement('iframe');
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
      document.body.appendChild(frame);

      var logs = [];
      var push = function (kind) {
        return function () {
          var parts = Array.prototype.slice.call(arguments).map(formatValue);
          logs.push({ kind: kind, text: parts.join(' ') });
        };
      };
      var fakeConsole = {
        log: push('log'), info: push('info'), warn: push('warn'),
        error: push('error'), debug: push('debug'), table: push('log')
      };

      var testSrc = '';
      if (tests && tests.length) {
        testSrc = '\n;return await Promise.all([' + tests.map(function (t) {
          return '(async function(){try{ ' + t.code + '\nreturn null; }catch(e){ return (e && e.message) ? e.message : String(e); }})()';
        }).join(',') + ']);';
      }

      var body = 'return (async () => {\n' + code + '\n' + testSrc + '\n})();';
      var fn = null;
      var buildError = null;
      try {
        fn = new (frame.contentWindow.Function)('console', 'expect', body);
      } catch (err) {
        buildError = err.message;
      }

      (async function () {
        var out = null;
        var runError = null;
        if (fn) {
          try { out = await fn(fakeConsole, makeExpect()); }
          catch (err) { runError = err && err.message ? err.message : String(err); }
        }
        await new Promise(function (r) { setTimeout(r, 40); });
        var results = null;
        if (tests && tests.length) {
          results = tests.map(function (t, i) {
            if (buildError) return { name: t.name, error: 'Code did not run' };
            if (runError) return { name: t.name, error: 'Code threw an error first' };
            var msg = out && typeof out[i] === 'string' ? out[i] : null;
            return { name: t.name, error: msg };
          });
        }
        frame.remove();
        resolve({ logs: logs, results: results, error: runError || buildError });
      })();
    });
  }

  /* -------------------------------------------------------------
     Render: shared pieces
  ------------------------------------------------------------- */
  function updateHeader() {
    var pct = overallPercent();
    var bar = document.getElementById('header-bar');
    var text = document.getElementById('header-progress-text');
    if (bar) bar.style.width = pct + '%';
    if (text) text.textContent = pct + '%';
  }

  function setNav(page) {
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === page);
    });
  }

  function crumbs(items) {
    return '<p class="crumbs">' + items.map(function (item, i) {
      var part = item.href
        ? '<a href="' + item.href + '">' + esc(item.label) + '</a>'
        : esc(item.label);
      return (i ? ' / ' : '') + part;
    }).join('') + '</p>';
  }

  function weekCard(week) {
    var done = weekLessonsDone(week);
    var total = (week.lessons || []).length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    var complete = done === total && total > 0;
    return '<a class="week-card' + (complete ? ' done' : '') + '" href="#/week/' + week.number + '">' +
      '<span class="num">Week ' + String(week.number).padStart(2, '0') + ' · ' + esc(week.theme || '') + '</span>' +
      '<h3>' + esc(week.title) + '</h3>' +
      '<p>' + md(week.tagline) + '</p>' +
      '<span class="meta">' +
        '<span class="mini-bar"><span style="width:' + pct + '%"></span></span>' +
        '<span>' + done + '/' + total + '</span>' +
      '</span>' +
    '</a>';
  }

  /* -------------------------------------------------------------
     Views
  ------------------------------------------------------------- */
  function viewHome() {
    var next = firstIncomplete();
    var pct = overallPercent();
    var cta = state.started && pct > 0
      ? 'Continue · ' + esc(next.lesson.title)
      : 'Start week 1';

    var projectNames = WEEKS.filter(function (w) { return w.project; }).slice(0, 6).map(function (w) {
      return '<li><strong>Week ' + w.number + ':</strong> ' + esc(w.project.title) + '</li>';
    }).join('');

    return '<section class="hero"><div class="wrap hero-inner">' +
      '<p class="eyebrow">Self-paced · No sign-up · Runs in your browser</p>' +
      '<h1>Become a <span class="mark">JavaScript</span> developer in 12 weeks.</h1>' +
      '<p class="lede">A structured bootcamp: short lessons, quizzes, graded coding challenges and a project every week. ' +
      'You finish with three checkpoint builds and one portfolio-ready capstone.</p>' +
      '<div class="hero-actions">' +
        '<a class="btn btn-primary" href="#/lesson/' + next.lesson.id + '">' + cta + ' →</a>' +
        '<a class="btn btn-ghost" href="#/curriculum">See the curriculum</a>' +
      '</div>' +
      '<ul class="hero-stats">' +
        '<li><strong>12</strong><span>weeks, 1 theme each</span></li>' +
        '<li><strong>' + TOTAL_LESSONS + '</strong><span>guided lessons</span></li>' +
        '<li><strong>' + TOTAL_CHALLENGES + '</strong><span>auto-graded challenges</span></li>' +
        '<li><strong>' + (TOTAL_PROJECTS + 1) + '</strong><span>projects, capstone included</span></li>' +
      '</ul>' +
    '</div></section>' +

    '<section class="section"><div class="wrap">' +
      '<div class="section-head"><h2>The 12-week path</h2><p>Each week has one theme, 3 lessons, one quiz and one build.</p>' +
      '<span class="spacer"></span><a class="link-arrow" href="#/curriculum">Full curriculum</a></div>' +
      '<div class="grid grid-weeks">' + WEEKS.map(weekCard).join('') + '</div>' +
    '</div></section>' +

    '<section class="section"><div class="wrap">' +
      '<div class="section-head"><h2>How a week works</h2><p>About 8–10 focused hours per week.</p></div>' +
      '<div class="steps">' +
        '<article class="step"><h3>Read</h3><p>Three short lessons with runnable examples. Change the code and press Run.</p></article>' +
        '<article class="step"><h3>Check</h3><p>A short quiz locks in the theory. Explanations appear right after you answer.</p></article>' +
        '<article class="step"><h3>Code</h3><p>Auto-graded challenges tell you exactly which test failed and why.</p></article>' +
        '<article class="step"><h3>Build</h3><p>Ship one project per week against a clear requirement checklist.</p></article>' +
      '</div>' +
    '</div></section>' +

    '<section class="section"><div class="wrap">' +
      '<div class="section-head"><h2>Projects you will ship</h2><p>Real features, not toy snippets.</p></div>' +
      '<div class="grid grid-2">' +
        '<ul class="goal-list" style="grid-template-columns:1fr">' + projectNames + '</ul>' +
        '<div class="project-card">' +
          '<p class="eyebrow">Weeks 11–12</p>' +
          '<h3>Capstone</h3>' +
          '<p class="brief">Pick one of three briefs and ship a complete app: state, storage, async data, tests and a live URL on GitHub Pages.</p>' +
          '<a class="btn btn-yellow" href="#/capstone">Open the capstone →</a>' +
        '</div>' +
      '</div>' +
    '</div></section>' +

    '<section class="section"><div class="wrap">' +
      '<div class="section-head"><h2>Before week 1</h2><p>Twenty minutes of setup.</p></div>' +
      '<div class="grid grid-2">' +
        '<div><h3 style="margin-top:0">You need</h3>' +
          '<ul class="stretch">' +
            '<li>A browser (Chrome, Edge or Firefox) with DevTools.</li>' +
            '<li>VS Code, or any editor you like.</li>' +
            '<li>Node.js 20+ only from week 10 (tooling and tests).</li>' +
            '<li>A GitHub account for the capstone deployment.</li>' +
          '</ul>' +
        '</div>' +
        '<div><h3 style="margin-top:0">Start strong</h3>' +
          '<ul class="stretch">' +
            '<li>Book 3 sessions of 2–3 hours per week.</li>' +
            '<li>Type every example. Do not copy-paste it.</li>' +
            '<li>Break each example on purpose, then fix it.</li>' +
            '<li>Keep one folder per project on your disk.</li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  function viewCurriculum() {
    var rows = WEEKS.map(weekCard).join('');
    return '<section class="page-head"><div class="wrap">' +
      crumbs([{ label: 'Home', href: '#/' }, { label: 'Curriculum' }]) +
      '<h1>The full 12-week curriculum</h1>' +
      '<p class="lede">Start at week 1 and go in order. Each week builds on the one before it. ' +
      'Weeks 4, 8 and 12 end with a checkpoint project.</p>' +
      '<div class="pill-row">' + pill('12 weeks') + pill(TOTAL_LESSONS + ' lessons') + pill(TOTAL_CHALLENGES + ' challenges') +
        pill(Math.round(TOTAL_MINUTES / 60) + ' hours of lessons') + '</div>' +
    '</div></section>' +
    '<section class="block"><div class="wrap">' +
      '<div class="grid grid-weeks">' + rows + '</div>' +
    '</div></section>';
  }

  function viewWeek(n) {
    var week = weekByNumber(n);
    if (!week) return viewNotFound('That week does not exist.');

    var done = weekLessonsDone(week);
    var total = (week.lessons || []).length;
    var quizzes = state.quizzes[week.number];

    var lessons = (week.lessons || []).map(function (lesson, i) {
      return '<a class="lesson-row" href="#/lesson/' + lesson.id + '">' +
        '<span class="tick' + (state.lessons[lesson.id] ? ' on' : '') + '">✓</span>' +
        '<span class="body"><h3>' + (i + 1) + '. ' + esc(lesson.title) + '</h3>' +
        '<p>' + esc(lesson.summary || '') + '</p></span>' +
        '<span class="time">' + (lesson.minutes || 20) + ' min</span>' +
      '</a>';
    }).join('');

    var quizHtml = '';
    if (week.quiz && week.quiz.length) {
      quizHtml = '<section class="block"><div class="wrap narrow">' +
        '<h2>Check yourself</h2>' +
        '<p class="sub">' + week.quiz.length + ' questions. Answer, then press Check to see explanations.' +
          (quizzes ? ' Your best score: <strong>' + quizzes.best + '/' + quizzes.total + '</strong>.' : '') + '</p>' +
        '<div class="quiz" data-quiz="' + week.number + '">' +
          week.quiz.map(function (q, qi) {
            return '<div class="qcard" data-qcard data-answer="' + q.answer + '">' +
              '<p class="qnum">Question ' + (qi + 1) + '</p>' +
              '<h3>' + md(q.q) + '</h3>' +
              '<div class="opts">' + q.options.map(function (opt, oi) {
                return '<label class="opt"><input type="radio" name="q' + week.number + '_' + qi + '" value="' + oi + '">' +
                  '<span>' + md(opt) + '</span></label>';
              }).join('') + '</div>' +
              '<p class="explain">' + md(q.explain) + '</p>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="quiz-foot">' +
          '<button class="btn btn-primary" type="button" data-act="check-quiz" data-week="' + week.number + '">Check answers</button>' +
          '<span class="quiz-score" data-quiz-score></span>' +
        '</div>' +
      '</div></section>';
    }

    var challengesHtml = '';
    if (week.challenges && week.challenges.length) {
      challengesHtml = '<section class="block"><div class="wrap narrow">' +
        '<h2>Challenges</h2>' +
        '<p class="sub">Write code in the editor and press Run tests. Each test checks one behaviour.</p>' +
        week.challenges.map(function (ch) { return challengeBlock(ch); }).join('') +
      '</div></section>';
    }

    var projectHtml = '';
    if (week.project) {
      projectHtml = '<section class="block"><div class="wrap narrow">' +
        '<h2>Weekly build</h2>' +
        '<p class="sub">One project per week. Finish every requirement before you move on.</p>' +
        '<div class="project-card">' +
          '<p class="eyebrow">Project · ' + esc(week.project.hours || '3-4 hours') + '</p>' +
          '<h3>' + esc(week.project.title) + '</h3>' +
          '<p class="brief">' + md(week.project.brief) + '</p>' +
          '<a class="btn btn-primary" href="#/project/' + week.number + '">Open the project brief →</a>' +
        '</div>' +
      '</div></section>';
    }

    var prev = weekByNumber(week.number - 1);
    var next = weekByNumber(week.number + 1);

    return '<section class="page-head"><div class="wrap">' +
      crumbs([{ label: 'Curriculum', href: '#/curriculum' }, { label: 'Week ' + week.number }]) +
      '<h1>' + esc(week.title) + '</h1>' +
      '<p class="lede">' + md(week.tagline) + '</p>' +
      '<div class="pill-row">' + pill('Week ' + week.number, 'yellow') +
        pill(total + ' lessons') + pill(done + ' done', done === total ? 'green' : '') +
        (week.project ? pill('1 project') : '') +
      '</div>' +
    '</div></section>' +

    '<section class="block"><div class="wrap narrow">' +
      '<h2>What you will be able to do</h2>' +
      '<ul class="goal-list">' + (week.goals || []).map(function (g) { return '<li>' + md(g) + '</li>'; }).join('') + '</ul>' +
    '</div></section>' +

    '<section class="block"><div class="wrap narrow">' +
      '<h2>Lessons</h2>' +
      '<p class="sub">Work in order. Each lesson takes 15–25 minutes.</p>' +
      '<div class="lesson-list">' + lessons + '</div>' +
    '</div></section>' +

    quizHtml + challengesHtml + projectHtml +

    '<section class="block"><div class="wrap narrow">' +
      '<div class="lesson-nav">' +
        (prev ? '<a href="#/week/' + prev.number + '"><small>Previous</small>← Week ' + prev.number + ': ' + esc(prev.title) + '</a>' : '<span></span>') +
        (next ? '<a href="#/week/' + next.number + '"><small>Next</small>Week ' + next.number + ': ' + esc(next.title) + ' →</a>' : '<a href="#/capstone"><small>Next</small>The capstone →</a>') +
      '</div>' +
    '</div></section>';
  }

  function challengeBlock(ch) {
    var saved = state.challenges[ch.id];
    var done = saved && saved.done;
    var code = saved && saved.code ? saved.code : (ch.starter || '');
    return '<article class="challenge" data-challenge="' + ch.id + '">' +
      '<div class="challenge-head">' +
        '<h3>' + esc(ch.title) + '</h3>' +
        '<span class="flag' + (done ? ' done' : '') + '" data-flag>' + (done ? 'Done' : 'Challenge') + '</span>' +
      '</div>' +
      '<p class="brief">' + md(ch.brief) + '</p>' +
      (ch.hints && ch.hints.length
        ? '<details class="hint"><summary>Need a hint?</summary><ul>' +
          ch.hints.map(function (h) { return '<li>' + md(h) + '</li>'; }).join('') + '</ul></details>'
        : '') +
      '<div class="editor">' +
        '<textarea spellcheck="false" data-editor aria-label="Code editor for ' + esc(ch.title) + '">' + esc(code) + '</textarea>' +
        '<div class="editor-actions">' +
          '<button class="btn btn-primary" type="button" data-act="run-challenge" data-id="' + ch.id + '">Run tests</button>' +
          '<button class="btn" type="button" data-act="reset-challenge" data-id="' + ch.id + '">Reset code</button>' +
          (ch.solution ? '<button class="btn" type="button" data-act="toggle-solution">Show solution</button>' : '') +
          '<span class="status" data-status></span>' +
        '</div>' +
        '<div class="results" data-results hidden></div>' +
        (ch.solution ? '<pre class="solution-code" data-solution hidden><code>' + highlight(ch.solution) + '</code></pre>' : '') +
      '</div>' +
    '</article>';
  }

  function viewLesson(id) {
    var ref = LESSON_INDEX[id];
    if (!ref) return viewNotFound('That lesson does not exist.');
    var lesson = ref.lesson;
    var week = ref.week;
    var done = !!state.lessons[lesson.id];
    var prev = prevLessonBefore(lesson.id);
    var next = nextLessonAfter(lesson.id);
    var pos = ALL_LESSONS.findIndex(function (r) { return r.lesson.id === lesson.id; }) + 1;

    var body = (lesson.sections || []).map(function (s) {
      var html = '';
      if (s.h) html += '<h2>' + md(s.h) + '</h2>';
      (s.p || []).forEach(function (para) { html += '<p>' + md(para) + '</p>'; });
      if (s.list && s.list.length) {
        html += '<ul>' + s.list.map(function (li) { return '<li>' + md(li) + '</li>'; }).join('') + '</ul>';
      }
      if (s.code) html += codeBlock(s.code, { label: s.label || 'javascript', runnable: s.runnable !== false });
      return html;
    }).join('');

    return '<section class="page-head"><div class="wrap narrow">' +
      crumbs([
        { label: 'Curriculum', href: '#/curriculum' },
        { label: 'Week ' + week.number, href: '#/week/' + week.number },
        { label: 'Lesson ' + pos }
      ]) +
      '<h1>' + esc(lesson.title) + '</h1>' +
      '<div class="pill-row">' + pill('Week ' + week.number) + pill((lesson.minutes || 20) + ' min') +
        pill('Lesson ' + pos + ' of ' + TOTAL_LESSONS) +
        (done ? pill('Completed', 'green') : '') + '</div>' +
    '</div></section>' +

    '<article class="wrap narrow"><div class="article">' + body +
      (lesson.keyPoints && lesson.keyPoints.length
        ? '<div class="keypoints"><h3>Key points</h3><ul>' +
          lesson.keyPoints.map(function (k) { return '<li>' + md(k) + '</li>'; }).join('') + '</ul></div>'
        : '') +
      '<div class="lesson-foot">' +
        '<button class="btn ' + (done ? 'btn-ghost' : 'btn-yellow') + '" type="button" data-act="toggle-lesson" data-id="' + lesson.id + '">' +
          (done ? '✓ Completed — undo' : 'Mark lesson complete') + '</button>' +
        '<a class="link-arrow" href="#/week/' + week.number + '">Back to week ' + week.number + '</a>' +
      '</div>' +
      '<nav class="lesson-nav">' +
        (prev ? '<a href="#/lesson/' + prev.lesson.id + '"><small>Previous lesson</small>← ' + esc(prev.lesson.title) + '</a>' : '<span></span>') +
        (next ? '<a href="#/lesson/' + next.lesson.id + '"><small>Next lesson</small>' + esc(next.lesson.title) + ' →</a>'
              : '<a href="#/capstone"><small>What is next</small>The capstone →</a>') +
      '</nav>' +
    '</div></article>';
  }

  function viewProject(n) {
    var week = weekByNumber(n);
    if (!week || !week.project) return viewNotFound('That project does not exist.');
    var p = week.project;
    var saved = state.projects[n] || { checked: [], code: null };
    var checked = saved.checked || [];
    var code = saved.code != null ? saved.code : (p.starter || '');
    var allDone = p.requirements.length > 0 && checked.length === p.requirements.length;

    return '<section class="page-head"><div class="wrap narrow">' +
      crumbs([
        { label: 'Curriculum', href: '#/curriculum' },
        { label: 'Week ' + week.number, href: '#/week/' + week.number },
        { label: 'Project' }
      ]) +
      '<h1>' + esc(p.title) + '</h1>' +
      '<p class="lede">' + md(p.brief) + '</p>' +
      '<div class="pill-row">' + pill('Week ' + week.number, 'yellow') +
        pill(p.hours || '3–4 hours') + pill(checked.length + '/' + p.requirements.length + ' requirements',
        allDone ? 'green' : '') + '</div>' +
    '</div></section>' +

    '<section class="block"><div class="wrap narrow">' +
      '<h2>Requirements</h2>' +
      '<p class="sub">Tick each item when your project does it. Saved in this browser.</p>' +
      '<div class="project-card">' +
        '<ul class="req-list">' + p.requirements.map(function (r, i) {
          var on = checked.indexOf(i) >= 0;
          return '<li><label class="req' + (on ? ' checked' : '') + '">' +
            '<input type="checkbox" data-act="toggle-req" data-week="' + n + '" data-index="' + i + '"' + (on ? ' checked' : '') + '>' +
            '<span>' + md(r) + '</span></label></li>';
        }).join('') + '</ul>' +
        (p.hints && p.hints.length
          ? '<details class="hint" style="margin:0 0 18px"><summary>Build hints</summary><ul>' +
            p.hints.map(function (h) { return '<li>' + md(h) + '</li>'; }).join('') + '</ul></details>'
          : '') +
        (p.stretch && p.stretch.length
          ? '<p class="subhead">Stretch goals</p><ul class="stretch">' +
            p.stretch.map(function (s) { return '<li>' + md(s) + '</li>'; }).join('') + '</ul>'
          : '') +
      '</div>' +
    '</div></section>' +

    (p.starter
      ? '<section class="block"><div class="wrap narrow">' +
        '<h2>Starter code</h2>' +
        '<p class="sub">Start from this scratchpad, or paste it into your own editor. Press Run to test logic.</p>' +
        '<div class="challenge" data-scratch="' + n + '">' +
          '<div class="editor">' +
            '<textarea spellcheck="false" data-project-editor aria-label="Project scratchpad">' + esc(code) + '</textarea>' +
            '<div class="editor-actions">' +
              '<button class="btn btn-primary" type="button" data-act="run-project" data-week="' + n + '">Run</button>' +
              '<button class="btn" type="button" data-act="reset-project" data-week="' + n + '">Reset to starter</button>' +
              '<span class="status" data-status></span>' +
            '</div>' +
            '<div class="results" data-results hidden></div>' +
          '</div>' +
        '</div>' +
      '</div></section>'
      : '') +

    '<section class="block"><div class="wrap narrow">' +
      '<div class="workshop"><h2>Submit your work</h2>' +
        '<p>There is no upload button. A project is done when every requirement is ticked and you can explain each line of your code to another person. ' +
        'Save the folder, take a screenshot, and note one thing you would change next time.</p>' +
        '<p><a class="link-arrow" href="#/week/' + n + '">Back to week ' + n + '</a></p>' +
      '</div>' +
      '<div class="lesson-nav">' +
        '<a href="#/week/' + n + '"><small>Back</small>← Week ' + n + '</a>' +
        (weekByNumber(n + 1) ? '<a href="#/week/' + (n + 1) + '"><small>Next</small>Week ' + (n + 1) + ' →</a>' : '<a href="#/capstone"><small>Next</small>Capstone →</a>') +
      '</div>' +
    '</div></section>';
  }

  function viewCapstone() {
    if (!CAPSTONE) return viewNotFound('Capstone not found.');
    var c = CAPSTONE;

    return '<section class="page-head"><div class="wrap">' +
      crumbs([{ label: 'Home', href: '#/' }, { label: 'Capstone' }]) +
      '<h1>' + esc(c.title) + '</h1>' +
      '<p class="lede">' + md(c.lede) + '</p>' +
      '<div class="pill-row">' + pill('Weeks 11–12', 'yellow') + pill(c.hours) + pill('Portfolio piece') + '</div>' +
    '</div></section>' +

    '<section class="block"><div class="wrap">' +
      '<h2>Pick one brief</h2>' +
      '<p class="sub">All three use the same skills. Choose the one you would actually use.</p>' +
      '<div class="grid grid-weeks">' + c.options.map(function (o) {
        return '<article class="option-card">' +
          '<p class="tag">' + esc(o.tag) + '</p>' +
          '<h3>' + esc(o.title) + '</h3>' +
          '<p>' + md(o.summary) + '</p>' +
          '<ul>' + o.features.map(function (f) { return '<li>' + md(f) + '</li>'; }).join('') + '</ul>' +
        '</article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="block"><div class="wrap narrow">' +
      '<h2>Timeline</h2>' +
      '<p class="sub">Eleven days of work across two weeks. Ship something working early, then improve it.</p>' +
      '<ul class="timeline">' + c.timeline.map(function (t) {
        return '<li><span class="when">' + esc(t.when) + '</span><div><h4>' + esc(t.title) + '</h4><p>' + md(t.detail) + '</p></div></li>';
      }).join('') + '</ul>' +
    '</div></section>' +

    '<section class="block"><div class="wrap narrow">' +
      '<h2>Definition of done</h2>' +
      '<p class="sub">Your capstone ships when every row is true.</p>' +
      '<table class="table"><thead><tr><th>Area</th><th>Requirement</th></tr></thead><tbody>' +
        c.rubric.map(function (r) { return '<tr><td><strong>' + esc(r.area) + '</strong></td><td>' + md(r.requirement) + '</td></tr>'; }).join('') +
      '</tbody></table>' +
    '</div></section>' +

    '<section class="block"><div class="wrap narrow">' +
      '<h2>Grade yourself</h2>' +
      '<div class="project-card"><ul class="stretch">' +
        c.grading.map(function (g) { return '<li>' + md(g) + '</li>'; }).join('') +
      '</ul></div>' +
      '<div class="lesson-nav"><a href="#/week/11"><small>Start</small>← Week 11: planning</a>' +
        '<a href="#/progress"><small>Track it</small>Your progress →</a></div>' +
    '</div></section>';
  }

  function viewProgress() {
    var pct = overallPercent();
    var rows = WEEKS.map(function (week) {
      var done = weekLessonsDone(week);
      var total = (week.lessons || []).length;
      var q = state.quizzes[week.number];
      var ch = (week.challenges || []).filter(function (c) {
        return state.challenges[c.id] && state.challenges[c.id].done;
      }).length;
      var chTotal = (week.challenges || []).length;
      var pr = state.projects[week.number];
      var prDone = pr && week.project ? pr.checked.length : 0;
      var prTotal = week.project ? week.project.requirements.length : 0;
      return '<tr>' +
        '<td class="num">W' + String(week.number).padStart(2, '0') + '</td>' +
        '<td><a href="#/week/' + week.number + '">' + esc(week.title) + '</a></td>' +
        '<td class="num">' + done + '/' + total + '</td>' +
        '<td class="num">' + (q ? q.best + '/' + q.total : '—') + '</td>' +
        '<td class="num">' + (chTotal ? ch + '/' + chTotal : '—') + '</td>' +
        '<td class="num">' + (prTotal ? prDone + '/' + prTotal : '—') + '</td>' +
      '</tr>';
    }).join('');

    return '<section class="page-head"><div class="wrap">' +
      crumbs([{ label: 'Home', href: '#/' }, { label: 'Progress' }]) +
      '<h1>Your progress</h1>' +
      '<p class="lede">Stored only in this browser with localStorage. Clearing site data will reset it.</p>' +
    '</div></section>' +

    '<section class="block"><div class="wrap">' +
      '<div class="stat-grid">' +
        '<div class="stat"><b>' + writtenPercent(pct) + '</b><span>course complete</span></div>' +
        '<div class="stat"><b>' + lessonsDone() + '/' + TOTAL_LESSONS + '</b><span>lessons finished</span></div>' +
        '<div class="stat"><b>' + challengesDone() + '/' + TOTAL_CHALLENGES + '</b><span>challenges passed</span></div>' +
        '<div class="stat"><b>' + projectsDone() + '/' + TOTAL_PROJECTS + '</b><span>projects complete</span></div>' +
      '</div>' +
      '<div class="bigbar"><span style="width:' + pct + '%"></span></div>' +
      '<p style="font-size:14px;color:var(--muted);margin:0 0 30px">' +
        (state.started ? 'Started on ' + new Date(state.started).toLocaleDateString() + '.' : 'Not started yet.') +
        ' The bar counts lessons only. Quizzes, challenges and projects are tracked below.</p>' +

      '<table class="table"><thead><tr><th>Week</th><th>Theme</th><th>Lessons</th><th>Quiz</th><th>Challenges</th><th>Project</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table>' +

      '<div style="margin-top:32px;display:flex;gap:12px;flex-wrap:wrap;align-items:center">' +
        '<a class="btn btn-primary" href="#/lesson/' + firstIncomplete().lesson.id + '">Continue learning →</a>' +
        '<button class="btn btn-ghost btn-danger" type="button" data-act="reset-progress">Reset all progress</button>' +
      '</div>' +
    '</div></section>';
  }

  function writtenPercent(pct) {
    if (pct >= 100) return '100%';
    return pct + '%';
  }

  function viewNotFound(msg) {
    return '<section class="page-head"><div class="wrap narrow">' +
      '<h1>Nothing here</h1><p class="lede">' + esc(msg) + '</p>' +
      '<p><a class="btn btn-primary" href="#/curriculum">Back to the curriculum</a></p>' +
    '</div></section>';
  }

  /* -------------------------------------------------------------
     Router
  ------------------------------------------------------------- */
  var TITLES = { curriculum: 'Curriculum', capstone: 'Capstone', progress: 'Progress' };

  function titleFor(page, arg) {
    if (page === 'home' || page === '') return 'JS Bootcamp — 12 Weeks to JavaScript Mastery';
    if (page === 'week') {
      var week = weekByNumber(Number(arg));
      return (week ? 'Week ' + week.number + ': ' + week.title : 'Not found') + ' · JS Bootcamp';
    }
    if (page === 'lesson') {
      var ref = LESSON_INDEX[arg];
      return (ref ? ref.lesson.title : 'Not found') + ' · JS Bootcamp';
    }
    if (page === 'project') {
      var pWeek = weekByNumber(Number(arg));
      return (pWeek && pWeek.project ? pWeek.project.title : 'Not found') + ' · JS Bootcamp';
    }
    return (TITLES[page] || 'Not found') + ' · JS Bootcamp';
  }

  function route() {
    var raw = location.hash.replace(/^#\/?/, '');
    var parts = raw.split('/');
    var page = parts[0] || 'home';
    var html;

    if (page === 'week') html = viewWeek(Number(parts[1]));
    else if (page === 'lesson') html = viewLesson(decodeURIComponent(parts[1] || ''));
    else if (page === 'project') html = viewProject(Number(parts[1]));
    else if (page === 'curriculum') html = viewCurriculum();
    else if (page === 'capstone') html = viewCapstone();
    else if (page === 'progress') html = viewProgress();
    else if (page === 'home' || page === '') html = viewHome();
    else html = viewNotFound('That page does not exist.');

    app.innerHTML = html;
    setNav(page);
    updateHeader();
    document.title = titleFor(page, parts[1]);
    if (raw) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* -------------------------------------------------------------
     Events
  ------------------------------------------------------------- */

  // Persist editor text (challenges + project scratchpads).
  var inputTimer = null;
  document.addEventListener('input', function (e) {
    var el = e.target;

    if (el.matches('[data-project-editor]')) {
      var weekNum = Number(el.closest('[data-scratch]').getAttribute('data-scratch'));
      var entry = state.projects[weekNum] || { checked: [], code: null };
      entry.code = el.value;
      state.projects[weekNum] = entry;
      save();
      return;
    }

    if (el.matches('[data-editor]')) {
      var chId = el.closest('[data-challenge]').getAttribute('data-challenge');
      var saved = state.challenges[chId] || { done: false, code: '' };
      saved.code = el.value;
      state.challenges[chId] = saved;
      save();
    }
  });

  // Tab inserts two spaces in editors.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && e.target.matches('textarea')) {
      e.preventDefault();
      var el = e.target;
      var start = el.selectionStart;
      var end = el.selectionEnd;
      el.value = el.value.slice(0, start) + '  ' + el.value.slice(end);
      el.selectionStart = el.selectionEnd = start + 2;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });

  document.addEventListener('click', async function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var act = btn.getAttribute('data-act');

    /* ---- copy code ---- */
    if (act === 'copy-code') {
      var wrap = btn.closest('.code-wrap');
      var text = wrap.querySelector('code').textContent;
      try {
        await navigator.clipboard.writeText(text);
        var old = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = old; }, 1200);
      } catch (err) {
        btn.textContent = 'Copy failed';
      }
      return;
    }

    /* ---- run a lesson example ---- */
    if (act === 'run-sample') {
      var box = btn.closest('.code-wrap');
      var source = box.querySelector('code').textContent;
      var oldOut = box.querySelector('.output');
      if (oldOut) oldOut.remove();
      btn.disabled = true;
      btn.textContent = 'Running…';
      var res = await runCode(source, null);
      btn.disabled = false;
      btn.textContent = 'Run';
      var out = document.createElement('pre');
      out.className = 'output';
      var lines = res.logs.map(function (l) {
        return l.kind === 'error' ? '<span class="err">' + esc(l.text) + '</span>' : esc(l.text);
      });
      if (res.error) lines.push('<span class="err">' + esc(res.error) + '</span>');
      if (!lines.length) lines.push('<span class="ok">Ran with no output. Add a console.log() to see something.</span>');
      out.innerHTML = lines.join('\n');
      box.appendChild(out);
      return;
    }

    /* ---- lesson completion ---- */
    if (act === 'toggle-lesson') {
      var lessonId = btn.getAttribute('data-id');
      if (state.lessons[lessonId]) {
        delete state.lessons[lessonId];
      } else {
        state.lessons[lessonId] = true;
        markStart();
      }
      save();
      updateHeader();
      btn.className = 'btn ' + (state.lessons[lessonId] ? 'btn-ghost' : 'btn-yellow');
      btn.textContent = state.lessons[lessonId] ? '✓ Completed — undo' : 'Mark lesson complete';
      var nextRef = nextLessonAfter(lessonId);
      if (state.lessons[lessonId] && nextRef) {
        // Offer the next lesson without forcing navigation.
        if (!btn.parentElement.querySelector('[data-next-cta]')) {
          var a = document.createElement('a');
          a.className = 'link-arrow';
          a.href = '#/lesson/' + nextRef.lesson.id;
          a.setAttribute('data-next-cta', '');
          a.textContent = 'Next: ' + nextRef.lesson.title;
          btn.parentElement.appendChild(a);
        }
      } else {
        var stale = btn.parentElement.querySelector('[data-next-cta]');
        if (stale) stale.remove();
      }
      return;
    }

    /* ---- quiz check ---- */
    if (act === 'check-quiz') {
      var weekNum = Number(btn.getAttribute('data-week'));
      var quizEl = document.querySelector('[data-quiz="' + weekNum + '"]');
      var cards = Array.prototype.slice.call(quizEl.querySelectorAll('[data-qcard]'));
      var correct = 0;
      var answered = 0;

      cards.forEach(function (card) {
        var answer = Number(card.getAttribute('data-answer'));
        var picked = card.querySelector('input:checked');
        var opts = Array.prototype.slice.call(card.querySelectorAll('.opt'));
        opts.forEach(function (o) { o.classList.remove('correct', 'wrong'); });
        opts[answer].classList.add('correct');
        if (picked) {
          answered++;
          var idx = Number(picked.value);
          if (idx === answer) correct++;
          else opts[idx].classList.add('wrong');
        }
        card.querySelector('.explain').classList.add('show');
      });

      var scoreEl = document.querySelector('[data-quiz-score]');
      scoreEl.textContent = answered < cards.length
        ? 'You answered ' + answered + ' of ' + cards.length + '. Correct: ' + correct + '.'
        : 'Score: ' + correct + ' / ' + cards.length;

      var prevBest = state.quizzes[weekNum];
      if (!prevBest || correct > prevBest.best) {
        state.quizzes[weekNum] = { best: correct, total: cards.length };
        if (correct > 0) markStart();
        save();
        updateHeader();
      }
      return;
    }

    /* ---- run a challenge ---- */
    if (act === 'run-challenge') {
      var card = btn.closest('[data-challenge]');
      var id = btn.getAttribute('data-id');
      var entry = CHALLENGE_INDEX[id];
      if (!entry) return;
      var ta = card.querySelector('[data-editor]');
      var resultsEl = card.querySelector('[data-results]');
      var statusEl = card.querySelector('[data-status]');
      var flag = card.querySelector('[data-flag]');

      statusEl.textContent = 'Running…';
      statusEl.className = 'status';
      btn.disabled = true;
      var run = await runCode(ta.value, entry.challenge.tests);
      btn.disabled = false;

      var passed = run.results ? run.results.filter(function (r) { return !r.error; }).length : 0;
      var total = run.results ? run.results.length : 0;
      var allPass = total > 0 && passed === total;

      var html = '';
      if (run.results) {
        html += '<ul>' + run.results.map(function (r) {
          return '<li class="' + (r.error ? 'fail' : 'pass') + '">' +
            '<span class="tag">' + (r.error ? '✕' : '✓') + '</span>' +
            '<span>' + esc(r.name) + (r.error ? ' <span class="msg">— ' + esc(r.error) + '</span>' : '') + '</span>' +
          '</li>';
        }).join('') + '</ul>';
      }
      if (run.logs.length) {
        html += '<p class="log">' + run.logs.map(function (l) { return esc(l.text); }).join('\n') + '</p>';
      }
      resultsEl.innerHTML = html;
      resultsEl.hidden = false;

      if (run.error && !allPass) {
        statusEl.textContent = 'Error — read the message';
        statusEl.className = 'status fail';
      } else if (allPass) {
        statusEl.textContent = 'All tests pass 🎉';
        statusEl.className = 'status pass';
        flag.textContent = 'Done';
        flag.classList.add('done');
        var chState = state.challenges[id] || {};
        chState.code = ta.value;
        chState.done = true;
        state.challenges[id] = chState;
        markStart();
        save();
      } else {
        statusEl.textContent = passed + ' of ' + total + ' pass';
        statusEl.className = 'status fail';
      }
      return;
    }

    /* ---- reset challenge ---- */
    if (act === 'reset-challenge') {
      var chCard = btn.closest('[data-challenge]');
      var chId = btn.getAttribute('data-id');
      var data = CHALLENGE_INDEX[chId].challenge;
      chCard.querySelector('[data-editor]').value = data.starter || '';
      chCard.querySelector('[data-results]').hidden = true;
      chCard.querySelector('[data-status]').textContent = '';
      var st = state.challenges[chId] || { done: false, code: '' };
      st.code = data.starter || '';
      state.challenges[chId] = st;
      save();
      return;
    }

    /* ---- toggle solution ---- */
    if (act === 'toggle-solution') {
      var sol = btn.closest('[data-challenge]').querySelector('[data-solution]');
      if (!sol) return;
      sol.hidden = !sol.hidden;
      btn.textContent = sol.hidden ? 'Show solution' : 'Hide solution';
      return;
    }

    /* ---- project requirements ---- */
    if (act === 'toggle-req') {
      var w = Number(btn.getAttribute('data-week'));
      var index = Number(btn.getAttribute('data-index'));
      var project = state.projects[w] || { checked: [], code: null };
      var list = project.checked || [];
      var pos = list.indexOf(index);
      if (pos >= 0) list.splice(pos, 1);
      else list.push(index);
      project.checked = list;
      state.projects[w] = project;
      markStart();
      save();
      btn.closest('.req').classList.toggle('checked', list.indexOf(index) >= 0);
      return;
    }

    /* ---- run project scratchpad ---- */
    if (act === 'run-project') {
      var host = btn.closest('[data-scratch]');
      var pad = host.querySelector('[data-project-editor]');
      var outEl = host.querySelector('[data-results]');
      var stEl = host.querySelector('[data-status]');
      stEl.textContent = 'Running…';
      stEl.className = 'status';
      var r = await runCode(pad.value, null);
      stEl.textContent = r.error ? 'Error' : 'Ran';
      stEl.className = 'status ' + (r.error ? 'fail' : 'pass');
      outEl.innerHTML = '';
      var ul = document.createElement('ul');
      r.logs.forEach(function (l) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="tag">›</span><span>' + esc(l.text) + '</span>';
        ul.appendChild(li);
      });
      if (r.error) {
        var errLi = document.createElement('li');
        errLi.className = 'fail';
        errLi.innerHTML = '<span class="tag">✕</span><span class="msg">' + esc(r.error) + '</span>';
        ul.appendChild(errLi);
      }
      if (!ul.children.length) {
        var quiet = document.createElement('li');
        quiet.innerHTML = '<span class="tag">·</span><span>No console output.</span>';
        ul.appendChild(quiet);
      }
      outEl.appendChild(ul);
      outEl.hidden = false;
      return;
    }

    /* ---- reset project scratchpad ---- */
    if (act === 'reset-project') {
      var wn = Number(btn.getAttribute('data-week'));
      var wk = weekByNumber(wn);
      var pEl = btn.closest('[data-scratch]').querySelector('[data-project-editor]');
      pEl.value = wk.project.starter || '';
      var pState = state.projects[wn] || { checked: [], code: null };
      pState.code = pEl.value;
      state.projects[wn] = pState;
      save();
      return;
    }

    /* ---- reset all progress ---- */
    if (act === 'reset-progress') {
      if (!window.confirm('Delete all saved progress in this browser? This cannot be undone.')) return;
      state = emptyState();
      try { localStorage.removeItem(STORE_KEY); } catch (err) { /* ignore */ }
      route();
      return;
    }
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('storage', function (e) {
    if (e.key === STORE_KEY) route();
  });

  /* -------------------------------------------------------------
     Boot
  ------------------------------------------------------------- */
  if (!location.hash) location.replace('#/');
  route();
  updateHeader();
})();
