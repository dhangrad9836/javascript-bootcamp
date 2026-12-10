/* Weeks 9–12 — modern patterns, tooling, architecture, shipping */
window.CURRICULUM = (window.CURRICULUM || []).concat([

  /* =========================== WEEK 9 =========================== */
  {
    number: 9,
    theme: 'Craft',
    title: 'Modern Syntax and Functional Patterns',
    tagline: 'Write shorter, safer code with destructuring, `Map`, `Set` and function composition.',
    goals: [
      'Destructure and spread objects and arrays with confidence',
      'Use `?.`, `??` and `??=` to handle missing data',
      'Choose between objects, `Map` and `Set`',
      'Build pipelines with higher-order functions'
    ],
    lessons: [
      {
        id: 'w9l1',
        title: 'Destructuring and modern syntax',
        summary: 'The syntax you will see in every codebase.',
        minutes: 22,
        sections: [
          {
            h: 'Destructure everything',
            p: [
              'Destructuring reads fields into variables. You can rename with `:`, set a default with `=`, and skip fields.',
              'Nested destructuring works, but a deep pattern is hard to read. Two levels is enough.'
            ],
            code: `const response = {\n  status: 200,\n  data: { user: { name: 'Ada', email: 'ada@mail.com' } }\n};\n\nconst { status, data: { user } } = response;\nconst { name: fullName, role = 'user' } = user;\n\nconsole.log(status, fullName, role);   // 200 Ada user\n\nconst [first, , third] = ['a', 'b', 'c'];\nconsole.log(first, third);              // a c`
          },
          {
            h: 'Rest and objects',
            p: [
              'The rest pattern `...rest` collects the remaining properties. It pairs well with a "keep everything except these fields" rule.',
              'For arrays, spread copies. For objects, spread merges and later keys win.'
            ],
            code: `const { password, ...safeUser } = { id: 1, name: 'Ada', password: 'secret' };\nconsole.log(safeUser);   // { id: 1, name: 'Ada' }\n\nconst defaults = { theme: 'light', size: 14 };\nconst options = { size: 18 };\nconsole.log({ ...defaults, ...options });   // { theme: 'light', size: 18 }`
          },
          {
            h: 'Optional chaining and nullish',
            p: [
              '`?.` stops evaluation when the value before it is `null` or `undefined`, and returns `undefined` instead of throwing.',
              '`??` supplies a default for `null` or `undefined`, but keeps `0`, `""` and `false`. `??=` assigns only when the target is nullish.'
            ],
            code: `const config = { theme: { font: { size: 14 }, accent: null } };\n\nconsole.log(config.theme?.font?.size);      // 14\nconsole.log(config.theme?.colour?.hex);     // undefined\nconsole.log(config.theme?.accent ?? 'blue'); // blue\n\nlet count;\ncount ??= 5;\nconsole.log(count);   // 5`
          },
          {
            h: 'entries, fromEntries and values',
            p: [
              '`Object.entries` turns an object into `[key, value]` pairs. `Object.fromEntries` turns pairs back into an object.',
              'Together they let you use array methods on objects, such as filtering keys or mapping values.'
            ],
            code: `const scores = { ada: 92, linus: 78, grace: 88 };\n\nconst shortlist = Object.entries(scores)\n  .filter(([, score]) => score >= 85)\n  .map(([name]) => name);\n\nconsole.log(shortlist);   // ['ada', 'grace']\n\nconst doubled = Object.fromEntries(\n  Object.entries(scores).map(([name, score]) => [name, score * 2])\n);\nconsole.log(doubled.ada);  // 184`
          }
        ],
        keyPoints: [
          'Defaults in destructuring apply only to `undefined`.',
          'Spread makes a shallow copy — nested objects stay shared.',
          '`?.` avoids one class of `TypeError`.',
          '`Object.entries` + array methods + `fromEntries` is a full toolkit for objects.'
        ]
      },
      {
        id: 'w9l2',
        title: 'Map, Set and immutability',
        summary: 'The right collection for the job, and updates without surprises.',
        minutes: 22,
        sections: [
          {
            h: 'Map keeps keys of any type',
            p: [
              'An object key is always a string (or a symbol). A `Map` accepts any value as a key, keeps insertion order, and has `size`.',
              'Use a `Map` for lookups keyed by ids or objects. Use a plain object for fixed, named fields.'
            ],
            code: `const scores = new Map();\nconst ada = { name: 'Ada' };\n\nscores.set(ada, 92);\nscores.set('week', 3);\n\nconsole.log(scores.get(ada));   // 92\nconsole.log(scores.size);       // 2\nconsole.log(scores.has('week'));// true`
          },
          {
            h: 'Set removes duplicates',
            p: [
              'A `Set` holds unique values. It is the fastest way to deduplicate an array, and it has `add`, `has` and `delete`.',
              'Convert back to an array with spread. Order follows insertion.'
            ],
            code: `const tags = ['js', 'web', 'js', 'dom', 'web'];\nconst unique = [...new Set(tags)];\n\nconsole.log(unique);            // ['js', 'web', 'dom']\nconsole.log(unique.includes('js'));  // true\n\nconst selected = new Set();\nselected.add('a');\nselected.delete('a');\nconsole.log(selected.size);     // 0`
          },
          {
            h: 'Update immutably',
            p: [
              'To change one item in a list, map over it and return a new object for the matching id.',
              'To delete an item, filter. To add, spread. Three lines replace a whole class of state bugs.'
            ],
            code: `const todos = [\n  { id: 1, text: 'Learn', done: false },\n  { id: 2, text: 'Build', done: false }\n];\n\nconst updated = todos.map((t) => (t.id === 2 ? { ...t, done: true } : t));\nconst removed = updated.filter((t) => t.id !== 1);\nconst added = [...removed, { id: 3, text: 'Ship', done: false }];\n\nconsole.log(added.length);        // 2\nconsole.log(todos[1].done);       // false — original untouched`
          },
          {
            h: 'Shallow copy traps',
            p: [
              'Spread copies the outer container only. Changing `copy.nested.value` also changes the original.',
              'Use `structuredClone(value)` for a real deep copy of plain data. It cannot clone functions or DOM nodes.'
            ],
            code: `const original = { user: { name: 'Ada' } };\nconst shallow = { ...original };\nshallow.user.name = 'Grace';\nconsole.log(original.user.name);   // Grace  — surprise\n\nconst deep = structuredClone(original);\ndeep.user.name = 'Linus';\nconsole.log(original.user.name);   // Grace  — safe`
          }
        ],
        keyPoints: [
          '`Map` keys can be any type; object keys are strings.',
          '`Set` deduplicates in one line.',
          'Map to update one item, filter to remove, spread to add.',
          '`structuredClone` deep-copies plain data.'
        ]
      },
      {
        id: 'w9l3',
        title: 'Higher-order functions',
        summary: 'Functions that take functions, and why that is powerful.',
        minutes: 24,
        sections: [
          {
            h: 'A function is a value',
            p: [
              'You can pass a function to another function, return it, and store it in a variable. A function that takes or returns a function is a higher-order function.',
              '`map`, `filter`, `reduce`, `debounce` and every event listener are higher-order functions.'
            ],
            code: `function repeat(times, action) {\n  for (let i = 0; i < times; i++) action(i);\n}\n\nrepeat(3, (i) => console.log('round', i));\n\nfunction multiplyBy(factor) {\n  return (n) => n * factor;\n}\nconst double = multiplyBy(2);\nconsole.log(double(21));   // 42`
          },
          {
            h: 'Compose small steps',
            p: [
              'A pipeline is a list of small functions applied in order. Each step takes one value and returns one value.',
              'Read `pipe(trim, lowercase, removeSpaces)` left to right. Each step is testable on its own.'
            ],
            code: `const pipe = (...fns) => (value) => fns.reduce((acc, fn) => fn(acc), value);\n\nconst trim = (s) => s.trim();\nconst lower = (s) => s.toLowerCase();\nconst slugify = pipe(\n  trim,\n  lower,\n  (s) => s.replace(/[^a-z0-9]+/g, '-')\n);\n\nconsole.log(slugify('  Hello World!  '));   // hello-world`
          },
          {
            h: 'Currying',
            p: [
              'A curried function takes one argument at a time. It lets you build specialised functions from a general one.',
              'You rarely need formal currying in UI code, but the idea — configure first, apply later — is everywhere.'
            ],
            code: `const add = (a) => (b) => a + b;\nconst addTen = add(10);\nconsole.log(addTen(5));   // 15\n\nconst filterBy = (key) => (value) => (items) =>\n  items.filter((item) => item[key] === value);\n\nconst byStatus = filterBy('status');\nconst activeUsers = byStatus('active');\nconsole.log(activeUsers([{ status: 'active' }, { status: 'idle' }]).length);  // 1`
          },
          {
            h: 'Memoize expensive work',
            p: [
              'Memoization caches results by argument. A pure function is the only safe candidate, because the same input must always give the same output.',
              'Use a `Map` for the cache. Limit the size in long-running apps so memory does not grow forever.'
            ],
            code: `function memoize(fn) {\n  const cache = new Map();\n  return (arg) => {\n    if (cache.has(arg)) return cache.get(arg);\n    const result = fn(arg);\n    cache.set(arg, result);\n    return result;\n  };\n}\n\nlet calls = 0;\nconst slowSquare = memoize((n) => {\n  calls++;\n  return n * n;\n});\n\nconsole.log(slowSquare(9));   // 81\nconsole.log(slowSquare(9));   // 81\nconsole.log(calls);           // 1`
          }
        ],
        keyPoints: [
          'Functions are values: pass them, return them, store them.',
          '`pipe` reads left to right and keeps steps small.',
          'Currying builds specialised functions.',
          'Memoize only pure functions, and watch memory.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What does `a?.b` return when `a` is `null`?',
        options: ['It throws a TypeError', '`undefined`', '`null`', '`false`'],
        answer: 1,
        explain: 'Optional chaining short-circuits and returns `undefined` instead of throwing.'
      },
      {
        q: 'Which value survives `value ?? "default"`?',
        options: ['`null`', '`undefined`', '`0`', 'Nothing, it always uses the default'],
        answer: 2,
        explain: '`??` only replaces `null` and `undefined`, so `0` is kept.'
      },
      {
        q: 'What is the fastest way to remove duplicates from an array?',
        options: ['A nested loop', '`[...new Set(array)]`', '`array.filter()`', '`array.sort()`'],
        answer: 1,
        explain: 'A `Set` only holds unique values. Spread turns it back into an array.'
      },
      {
        q: 'Why is a shallow spread copy sometimes not enough?',
        options: [
          'It is slow',
          'Nested objects are still shared with the original',
          'It removes functions',
          'It converts values to strings'
        ],
        answer: 1,
        explain: 'Spread copies only the top level. Use `structuredClone` for plain nested data.'
      }
    ],
    challenges: [
      {
        id: 'w9c1',
        title: 'Group with a key function',
        brief: 'Write `groupBy(items, keyFn)`. It returns an object of key → array of items. Call `keyFn(item)` for each item to get its key. Never mutate the input.',
        starter: `function groupBy(items, keyFn) {\n  // your code here\n}`,
        hints: [
          'Use `reduce` with `{}` as the start value.',
          'Create the array when the key is missing: `(acc[key] = acc[key] || []).push(item)`.'
        ],
        tests: [
          { name: 'Groups by a string field', code: "const r = groupBy([{t:'a'},{t:'b'},{t:'a'}], (x) => x.t); expect(r.a.length).toBe(2); expect(r.b.length).toBe(1);" },
          { name: 'Works with numbers and a custom function', code: "const r = groupBy([1,2,3,4,5], (n) => n % 2 === 0 ? 'even' : 'odd'); expect(r.even).toEqual([2,4]); expect(r.odd).toEqual([1,3,5]);" },
          { name: 'Empty input gives an empty object', code: "expect(groupBy([], (x) => x)).toEqual({});" },
          { name: 'Keeps item order inside a group', code: "const r = groupBy([{k:'x',v:1},{k:'y',v:2},{k:'x',v:3}], (o) => o.k); expect(r.x.map((o) => o.v)).toEqual([1,3]);" }
        ],
        solution: `function groupBy(items, keyFn) {\n  return items.reduce((acc, item) => {\n    const key = keyFn(item);\n    if (!acc[key]) acc[key] = [];\n    acc[key].push(item);\n    return acc;\n  }, {});\n}`
      },
      {
        id: 'w9c2',
        title: 'Compose a pipeline',
        brief: 'Write `pipe(...fns)` that returns a function. The returned function passes its argument through each function in order and returns the last result. `pipe()` with no functions returns the input unchanged.',
        starter: `function pipe(...fns) {\n  // your code here\n}`,
        hints: ['`fns.reduce((value, fn) => fn(value), input)`', 'Arrow functions in one expression make this a one-liner.'],
        tests: [
          { name: 'Applies functions in order', code: "const fn = pipe((n) => n + 1, (n) => n * 2); expect(fn(3)).toBe(8);" },
          { name: 'Works with strings', code: "const slug = pipe((s) => s.trim(), (s) => s.toLowerCase(), (s) => s.replace(/ /g, '-')); expect(slug('  Hello World ')).toBe('hello-world');" },
          { name: 'Empty pipe is identity', code: "const fn = pipe(); expect(fn('same')).toBe('same');" },
          { name: 'Six steps still work', code: "const fn = pipe((n) => n + 1, (n) => n + 1, (n) => n + 1, (n) => n + 1, (n) => n + 1, (n) => n + 1); expect(fn(0)).toBe(6);" }
        ],
        solution: `function pipe(...fns) {\n  return (input) => fns.reduce((value, fn) => fn(value), input);\n}`
      }
    ],
    project: {
      title: 'Log Analyser',
      brief: 'Turn a raw list of server log records into a readable report with pure functions: counts by level, errors per hour, the slowest requests and a filterable summary.',
      hours: '5–6 hours',
      requirements: [
        'Input: at least 20 records with `level`, `path`, `status`, `ms` and `time` (ISO string)',
        '`countByLevel(logs)` uses `reduce` and returns an object of level → count',
        '`errorsPerHour(logs)` returns a `Map` or object keyed by `YYYY-MM-DDTHH`, counted only for status 500 and above',
        '`slowest(logs, n)` returns the `n` slowest records, richest first',
        '`p95(logs)` returns the 95th percentile response time, rounded to 1 decimal',
        '`summarise(logs)` composes the helpers into one report object',
        '`formatSummary(report)` returns a plain-text report with aligned columns',
        'Every function is pure and takes data as an argument — no globals',
        'A record with a missing field does not crash any function'
      ],
      starter: `const logs = [\n  { level: 'info', path: '/', status: 200, ms: 42, time: '2026-03-01T10:05:00Z' },\n  { level: 'error', path: '/api/users', status: 500, ms: 810, time: '2026-03-01T10:07:00Z' },\n  { level: 'warn', path: '/api/login', status: 401, ms: 120, time: '2026-03-01T11:02:00Z' }\n  // add at least 17 more\n];\n\nfunction countByLevel(logs) {}\nfunction errorsPerHour(logs) {}\nfunction slowest(logs, n = 3) {}\nfunction p95(logs) {}\nfunction summarise(logs) {}\nfunction formatSummary(report) {}\n\nconsole.log(formatSummary(summarise(logs)));`,
      hints: [
        'Sort a copy of the times for the percentile: index `Math.floor(0.95 * (len - 1))` after sorting ascending.',
        'Group by hour with `record.time.slice(0, 13)`.',
        'Guard every function with `Array.isArray(logs)` and filter out records without a number in `ms`.'
      ],
      stretch: [
        'Add `topPaths(logs, n)` and include it in the report.',
        'Add a Markdown export that you can paste into a README.',
        'Compare two log sets and report the change in error rate.'
      ]
    }
  },

  /* =========================== WEEK 10 =========================== */
  {
    number: 10,
    theme: 'Quality',
    title: 'Debugging, Testing and Tooling',
    tagline: 'Find bugs faster, prove the fix, and automate the boring checks.',
    goals: [
      'Read a stack trace and set a breakpoint',
      'Recognise the four error types you meet most',
      'Write unit tests with arrange, act, assert',
      'Set up npm, a test runner, ESLint and Prettier'
    ],
    lessons: [
      {
        id: 'w10l1',
        title: 'Debugging like a professional',
        summary: 'Breakpoints, the scope panel, and the errors you will actually see.',
        minutes: 22,
        sections: [
          {
            h: 'Read the error before the stack',
            p: [
              'The first line of an error names the problem. The stack shows where it happened, from the innermost call outward.',
              'Click a file and line in the console to jump to the source. That is usually faster than searching your code.'
            ],
            code: `try {\n  const user = undefined;\n  console.log(user.name);\n} catch (err) {\n  console.log(err.name);     // TypeError\n  console.log(err.message);  // Cannot read properties of undefined (reading 'name')\n}`
          },
          {
            h: 'Four error types',
            p: ['Most of the errors you meet are one of these four:'],
            list: [
              '`SyntaxError` — the code cannot be parsed. Fix the typo before running.',
              '`ReferenceError` — you used a name that does not exist, often a typo or a scope mistake.',
              '`TypeError` — you used a value as the wrong kind, such as calling a property of `undefined`.',
              '`RangeError` — a value is outside the allowed range, such as an invalid array length.'
            ],
            code: `try { null.x; } catch (e) { console.log(e.name); }          // TypeError\ntry { missingName; } catch (e) { console.log(e.name); }      // ReferenceError\ntry { new Array(-1); } catch (e) { console.log(e.name); }    // RangeError`
          },
          {
            h: 'Breakpoints beat console.log',
            p: [
              'In the Sources panel, click a line number to set a breakpoint. The code pauses there and shows every variable in scope.',
              'Use `debugger;` in code for the same effect. Remove it before you commit.',
              'Step over runs the next line, step into enters a function, step out finishes it. Watch the values change instead of guessing.'
            ],
            code: `function totalFor(items) {\n  let total = 0;\n  for (const item of items) {\n    debugger;   // pauses here when DevTools is open\n    total += item.price * item.qty;\n  }\n  return total;\n}\n\nconsole.log(totalFor([{ price: 2, qty: 3 }]));   // 6`
          },
          {
            h: 'Console tools you did not know',
            p: [
              '`console.table` shows arrays of objects as a grid. `console.assert` logs only when a condition is false. `console.time` measures a block.',
              '`console.group` and `groupEnd` nest output so a long log stays readable.'
            ],
            code: `const rows = [{ id: 1, ms: 40 }, { id: 2, ms: 82 }];\nconsole.table(rows);\n\nconsole.assert(rows.length === 2, 'expected two rows');\nconsole.assert(rows.length === 3, 'this one logs');\n\nconsole.time('sum');\nconst sum = rows.reduce((n, r) => n + r.ms, 0);\nconsole.timeEnd('sum');\nconsole.log('sum', sum);`
          }
        ],
        keyPoints: [
          'Read the first line of an error, then the stack.',
          'Learn the four common error types by name.',
          'A breakpoint shows real values; a guess does not.',
          '`console.table`, `assert` and `time` save minutes every day.'
        ]
      },
      {
        id: 'w10l2',
        title: 'Writing tests that pay for themselves',
        summary: 'Arrange, act, assert — and what makes a test good.',
        minutes: 24,
        sections: [
          {
            h: 'A test is three steps',
            p: [
              'Arrange the data, act on the code, assert the result. If a test needs more than three steps, the unit is too big.',
              'Name the test after the behaviour, not the function: "returns an empty array when the input is empty" beats "test 3".'
            ],
            code: `function addItem(cart, item) {\n  if (!item || !item.name) throw new Error('Invalid item');\n  return [...cart, item];\n}\n\n// Arrange\nconst cart = [];\n// Act\nconst next = addItem(cart, { name: 'Pen', price: 2 });\n// Assert\nconsole.log(next.length === 1);        // true\nconsole.log(cart.length === 0);        // true — no mutation`
          },
          {
            h: 'Test the edges',
            p: [
              'The happy path rarely breaks. Bugs live at the edges: empty arrays, zero, negative numbers, `null`, very long strings, duplicate ids.',
              'For every function, write one test for the normal case and one for each edge you can name.'
            ],
            code: `function average(numbers) {\n  if (!numbers.length) return 0;\n  return numbers.reduce((a, b) => a + b, 0) / numbers.length;\n}\n\nconst cases = [\n  { input: [2, 4], expected: 3 },\n  { input: [], expected: 0 },\n  { input: [-2, 2], expected: 0 }\n];\n\ncases.forEach(({ input, expected }) => {\n  const ok = average(input) === expected;\n  console.log(ok ? 'pass' : 'fail', JSON.stringify(input));\n});`
          },
          {
            h: 'Test-driven development',
            p: [
              'Write a failing test first, then the smallest code that passes it, then improve the code with the test still green.',
              'This cycle is called red, green, refactor. It feels slow for ten minutes and saves hours later, because you always know when the behaviour breaks.'
            ],
            code: `// 1. red: write the test\n// expect(slugify('Hi There')).toBe('hi-there');\n\n// 2. green: make it pass\nconst slugify = (s) => s.toLowerCase().replace(/\\s+/g, '-');\nconsole.log(slugify('Hi There'));   // hi-there\n\n// 3. refactor: keep it green while improving\nconst better = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');\nconsole.log(better('  Hi There! '));   // hi-there`
          },
          {
            h: 'Vitest and npm',
            p: [
              'In a real project you use a runner. Vitest is fast and works with plain JavaScript. Create the project, then add one test file.',
              '`npm test` runs the suite. `npm test -- --watch` reruns on every save.'
            ],
            code: `# terminal\nnpm create vite@latest my-app -- --template vanilla\ncd my-app\nnpm install\nnpm install -D vitest\n\n# package.json\n# "scripts": { "test": "vitest run" }\n\n# src/math.test.js\n# import { expect, test } from 'vitest';\n# import { add } from './math.js';\n# test('adds numbers', () => { expect(add(2, 3)).toBe(5); });`
          }
        ],
        keyPoints: [
          'Arrange, act, assert — one behaviour per test.',
          'Name tests after behaviour.',
          'Edges are where bugs live.',
          'Red, green, refactor.'
        ]
      },
      {
        id: 'w10l3',
        title: 'Git, npm and code style',
        summary: 'The tools every job expects you to know.',
        minutes: 20,
        sections: [
          {
            h: 'Git in five commands',
            p: [
              '`git status` shows what changed. `git add` stages. `git commit` saves a checkpoint. `git push` sends it to GitHub. `git log --oneline` reviews history.',
              'Commit small and often, with a message that says why. "Fix total rounding on split bill" is useful. "update" is not.'
            ],
            code: `# git status\ngit add index.html assets/js/app.js\ngit commit -m "Add project checklist persistence"\ngit log --oneline -5\ngit push origin main`
          },
          {
            h: 'Branches and pull requests',
            p: [
              'One branch per feature keeps `main` working. Create a branch, commit, push, then open a pull request.',
              'Even alone, this habit teaches you to review your own diff before it lands.'
            ],
            code: `git switch -c feat/search\ngit add -A\ngit commit -m "Add contact search"\ngit push -u origin feat/search`
          },
          {
            h: 'npm scripts and dependencies',
            p: [
              '`npm install` reads `package.json` and fills `node_modules`. Add `node_modules` to `.gitignore` — never commit it.',
              'Scripts are the project commands: `dev`, `build`, `test`, `lint`. A new teammate can run the project with two commands.'
            ],
            code: `{\n  "name": "my-app",\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build",\n    "test": "vitest run",\n    "lint": "eslint ."\n  },\n  "devDependencies": { "vite": "^5.0.0" }\n}`
          },
          {
            h: 'Let a machine keep the style',
            p: [
              'Prettier formats on save. ESLint finds real mistakes, such as unused variables and missing `await`.',
              'Do not argue about commas in review. Configure the tools once and let them decide.'
            ],
            code: `npm install -D prettier eslint\n# .prettierrc\n{ "singleQuote": true, "semi": true, "printWidth": 100 }\n\n# .eslintrc.json (classic config)\n{ "extends": "eslint:recommended", "env": { "browser": true, "es2024": true } }`
          }
        ],
        keyPoints: [
          'Small commits with clear messages.',
          'One branch per feature.',
          'Commit `package.json`, ignore `node_modules`.',
          'Let Prettier and ESLint settle style.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What error do you get from `undefined.name`?',
        options: ['`ReferenceError`', '`SyntaxError`', '`TypeError`', '`RangeError`'],
        answer: 2,
        explain: 'Reading a property of `undefined` or `null` is a `TypeError`. Optional chaining (`?.`) avoids it.'
      },
      {
        q: 'What is the correct order of the TDD cycle?',
        options: [
          'Refactor, test, write code',
          'Write test, make it pass, refactor',
          'Write code, write test, deploy',
          'Write test, refactor, run'
        ],
        answer: 1,
        explain: 'Red (failing test), green (smallest passing code), refactor while the test stays green.'
      },
      {
        q: 'Which file should never be committed?',
        options: ['`package.json`', '`node_modules`', '`.gitignore`', '`index.html`'],
        answer: 1,
        explain: '`node_modules` is rebuilt from `package.json` with `npm install`. It is large and machine-specific.'
      },
      {
        q: 'What does a breakpoint do?',
        options: [
          'Stops the whole browser',
          'Pauses execution so you can inspect variables',
          'Logs every line to the console',
          'Removes an error'
        ],
        answer: 1,
        explain: 'Execution pauses at that line. You can read the call stack and every variable in scope.'
      }
    ],
    challenges: [
      {
        id: 'w10c1',
        title: 'Write a test helper',
        brief: 'Write `assertEqual(actual, expected, label)`. Return `true` when the two values are deeply equal. When they differ, throw an `Error` with the message `<label>: expected <expected>, got <actual>`. Use `JSON.stringify` for the values.',
        starter: `function assertEqual(actual, expected, label = 'value') {\n  // your code here\n}`,
        hints: [
          'Compare `JSON.stringify(actual)` with `JSON.stringify(expected)`.',
          'Build the message with a template literal.',
          'Return `true` on success so `assertEqual(...) === true` also works.'
        ],
        tests: [
          { name: 'Equal values return true', code: "expect(assertEqual(2, 2)).toBe(true); expect(assertEqual({a:1}, {a:1})).toBe(true);" },
          { name: 'Different values throw', code: "expect(() => assertEqual(2, 3)).toThrow();" },
          { name: 'Message names the label', code: "let m = ''; try { assertEqual(1, 2, 'count'); } catch (e) { m = e.message; } expect(m).toBe('count: expected 2, got 1');" },
          { name: 'Compares arrays deeply', code: "expect(assertEqual([1,2],[1,2])).toBe(true); expect(() => assertEqual([1],[1,2])).toThrow();" }
        ],
        solution: `function assertEqual(actual, expected, label = 'value') {\n  const a = JSON.stringify(actual);\n  const b = JSON.stringify(expected);\n  if (a !== b) {\n    throw new Error(label + ': expected ' + b + ', got ' + a);\n  }\n  return true;\n}`
      },
      {
        id: 'w10c2',
        title: 'Chunk an array',
        brief: 'Write `chunk(array, size)` that splits the array into groups of `size`. The last group may be shorter. Throw an `Error` if `size` is less than 1. Do not mutate the input.',
        starter: `function chunk(array, size) {\n  // your code here\n}`,
        hints: [
          'A `for` loop that steps by `size` with `array.slice(i, i + size)`.',
          '`slice` returns a copy, so the input is safe.',
          'Validate `size` at the top.'
        ],
        tests: [
          { name: 'Splits evenly', code: "expect(chunk([1,2,3,4], 2)).toEqual([[1,2],[3,4]]);" },
          { name: 'Keeps a short last group', code: "expect(chunk([1,2,3], 2)).toEqual([[1,2],[3]]);" },
          { name: 'Size larger than the array', code: "expect(chunk([1,2], 5)).toEqual([[1,2]]);" },
          { name: 'Empty array gives an empty result', code: "expect(chunk([], 3)).toEqual([]);" },
          { name: 'Rejects a bad size', code: "expect(() => chunk([1], 0)).toThrow(); expect(() => chunk([1], -2)).toThrow();" }
        ],
        solution: `function chunk(array, size) {\n  if (!Number.isInteger(size) || size < 1) throw new Error('size must be a positive integer');\n\n  const out = [];\n  for (let i = 0; i < array.length; i += size) {\n    out.push(array.slice(i, i + size));\n  }\n  return out;\n}`
      }
    ],
    project: {
      title: 'Test Suite for the Log Analyser',
      brief: 'Take your week 9 Log Analyser and make it trustworthy: a real test runner, at least 15 tests, a fixed bug found by a test, and a CI check on GitHub.',
      hours: '4–5 hours',
      requirements: [
        'The project uses npm with `vitest` installed as a dev dependency',
        'At least 15 tests across the analyser functions',
        'Every test has a descriptive name that states the behaviour',
        'Edge cases covered: empty input, missing fields, one record, large values',
        'One real bug found by a test and fixed (write down what it was)',
        '`npm test` passes and `npm run lint` reports no errors',
        'A GitHub Actions workflow runs the tests on every push',
        'A short TESTING.md explains how to run the suite'
      ],
      starter: `# Terminal\nmkdir log-analyser && cd log-analyser\nnpm init -y\nnpm install -D vitest\n\n# package.json -> "scripts": { "test": "vitest run" }\n\n# analyser.test.js\nimport { describe, it, expect } from 'vitest';\nimport { countByLevel, p95 } from './analyser.js';\n\ndescribe('countByLevel', () => {\n  it('counts each level once per record', () => {\n    const logs = [{ level: 'info' }, { level: 'info' }, { level: 'error' }];\n    expect(countByLevel(logs)).toEqual({ info: 2, error: 1 });\n  });\n\n  it('returns an empty object for no logs', () => {\n    expect(countByLevel([])).toEqual({});\n  });\n});`,
      hints: [
        'Move the analyser functions into their own file and export them.',
        'Run one test file first: `npx vitest run analyser.test.js`.',
        'For the CI check, `.github/workflows/test.yml` with `npm ci` then `npm test`.'
      ],
      stretch: [
        'Add coverage with `vitest run --coverage` and get it above 85%.',
        'Add a property-based test that feeds 100 random records.',
        'Add a test that asserts the analyser does not mutate its input.'
      ]
    }
  },

  /* =========================== WEEK 11 =========================== */
  {
    number: 11,
    theme: 'Capstone',
    title: 'Architecture and Performance',
    tagline: 'Structure a real app so you can still change it next month.',
    goals: [
      'Split an app into data, logic and view modules',
      'Run one-way data flow with a small store',
      'Make the app accessible with the keyboard',
      'Find and fix the common performance problems'
    ],
    lessons: [
      {
        id: 'w11l1',
        title: 'Structure that survives change',
        summary: 'Folders, modules and one-way data flow.',
        minutes: 24,
        sections: [
          {
            h: 'Three layers',
            p: [
              'Every app has data, logic and view. Keep them in separate files: `store.js` holds state, `logic.js` holds pure functions, `view.js` talks to the DOM.',
              'The view reads state and calls actions. The logic never touches the DOM. This is what makes logic testable.'
            ],
            code: `src/\n  main.js        // wire up: load state, render, listen\n  store.js       // state + subscribe + update\n  logic.js       // pure functions, no DOM\n  view.js        // render(state) and event handlers\n  storage.js     // localStorage read/write\n  styles.css`
          },
          {
            h: 'A tiny store',
            p: [
              'A store holds one state object. `setState` merges a change, then notifies subscribers. The view renders from the new state.',
              'Twenty lines replace a whole framework for small apps, and you understand every line.'
            ],
            code: `function createStore(initial, onChange) {\n  let state = initial;\n  return {\n    get: () => state,\n    set(patch) {\n      state = { ...state, ...patch };\n      if (onChange) onChange(state);\n      return state;\n    }\n  };\n}\n\nconst store = createStore({ count: 0 }, (s) => console.log('render', s.count));\nstore.set({ count: 1 });\nconsole.log(store.get().count);   // 1`
          },
          {
            h: 'One render function',
            p: [
              'Keep one `render(state)` that draws the whole view. Small and predictable beats clever and partial.',
              'If the view gets slow, optimise inside render — but only after you measure. Most lists are small.'
            ],
            code: `const state = { items: ['a'], filter: '' };\n\nfunction visible(state) {\n  return state.items.filter((i) => i.includes(state.filter));\n}\n\nfunction render(root, state) {\n  root.replaceChildren();\n  visible(state).forEach((item) => {\n    const li = document.createElement('li');\n    li.textContent = item;\n    root.append(li);\n  });\n}\n\nconst root = document.createElement('ul');\nrender(root, state);\nconsole.log(root.children.length);   // 1`
          },
          {
            h: 'Plan before you type',
            p: [
              'Write the state shape first. Every screen must be drawable from it. If a screen needs data that is not in state, add it there.',
              'Then write the actions: add, remove, toggle, filter. Then the render. Most bugs are missing state fields.'
            ],
            code: `// state.js — the whole app in one object\nconst state = {\n  items: [\n    { id: '1', text: 'Ship v0.1', done: false }\n  ],\n  filter: 'all',\n  draft: '',\n  loading: false,\n  error: null\n};\n\nexport default state;`
          }
        ],
        keyPoints: [
          'Separate data, logic and view.',
          'One state object, one render function.',
          'Logic stays pure and testable.',
          'Write the state shape before the UI.'
        ]
      },
      {
        id: 'w11l2',
        title: 'Accessibility and security',
        summary: 'Make it usable for everyone, and safe from untrusted text.',
        minutes: 22,
        sections: [
          {
            h: 'Semantic HTML first',
            p: [
              'A `<button>` is focusable and responds to Enter and Space. A `<label for="x">` names an input. A `<nav>` tells a screen reader what the region is.',
              'Most accessibility work is choosing the right element, not adding attributes.'
            ],
            code: `<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required\n         aria-describedby="email-error">\n  <p id="email-error" class="error" role="alert"></p>\n  <button type="submit">Subscribe</button>\n</form>`
          },
          {
            h: 'Focus and live regions',
            p: [
              'When content changes without a navigation, a screen reader user may never hear it. A live region announces the change.',
              'After deleting a row, move focus to a sensible place — the next row or the list heading. Never leave focus on a removed element.'
            ],
            code: `const status = document.createElement('p');\nstatus.setAttribute('role', 'status');\nstatus.setAttribute('aria-live', 'polite');\n\nfunction announce(message) {\n  status.textContent = '';\n  requestAnimationFrame(() => {\n    status.textContent = message;\n  });\n  console.log('announced:', message);\n}\n\nannounce('Expense deleted');`
          },
          {
            h: 'Stop XSS at the boundary',
            p: [
              'Cross-site scripting happens when untrusted text is treated as HTML. The fix is simple: never put user input in `innerHTML`.',
              'If you must build markup, escape `<`, `>`, `&` and both quote characters first. Prefer `textContent` and `createElement`.',
            ],
            code: `const dangerous = '<img src=x onerror="alert(1)">';\n\nconst safe = document.createElement('p');\nsafe.textContent = dangerous;      // shown as text\nconsole.log(safe.children.length); // 0\n\nconst unsafe = document.createElement('div');\nunsafe.innerHTML = dangerous;      // element created — never do this with user data\nconsole.log(unsafe.children.length); // 1`
          },
          {
            h: 'Check the basics',
            p: [
              'Use the keyboard only for two minutes. Can you reach every action? Do you see where focus is? Does Escape close dialogs?',
              'Check colour contrast and do not rely on colour alone to show state. Add a label or an icon.'
            ],
            code: `// Focus styles must be visible\n// button:focus-visible { outline: 3px solid #2b4bd8; }\n\n// Contrast: dark text on light background, 4.5:1 minimum\n// Do not remove the outline — restyle it instead.\nconsole.log('Keyboard test: Tab through the page, then Enter on each control.');`
          }
        ],
        keyPoints: [
          'Use the right element before adding ARIA.',
          'Announce dynamic changes with `aria-live`.',
          'Never put user data in `innerHTML`.',
          'Test the whole app with the keyboard.'
        ]
      },
      {
        id: 'w11l3',
        title: 'Performance and shipping',
        summary: 'Measure first, then fix the three things that matter.',
        minutes: 20,
        sections: [
          {
            h: 'Measure, do not guess',
            p: [
              'Open the Performance panel, record an interaction, and look for long tasks. A long task is any block of work over 50 ms.',
              'The usual culprits: a big loop on every keystroke, layout thrashing in a render, and too many event listeners.'
            ],
            code: `console.time('render');\n// render work here\nconsole.timeEnd('render');\n\n// Performance panel: record, interact, stop, look at the flame chart.\nconsole.log('Aim for interactions under 100ms on a mid-range laptop.');`
          },
          {
            h: 'Batch and debounce',
            p: [
              'Build DOM off-screen in a fragment, then attach once. Debounce input handlers that filter or fetch.',
              'These two changes fix most slow lists in beginner apps.'
            ],
            code: `function debounce(fn, wait = 250) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), wait);\n  };\n}\n\nconst filter = debounce((term) => console.log('filter for', term), 250);\nfilter('j');\nfilter('js');   // only this runs\nconsole.log('queued');`
          },
          {
            h: 'Lazy work and small files',
            p: [
              'Do not render hidden tabs. Load expensive data when a panel opens, not on page load.',
              'For a static site, keep JavaScript small: no heavy libraries for animation, compress images, and use `defer` on scripts.'
            ],
            code: `const panel = document.querySelector('#details');\n\nif (panel) {\n  panel.addEventListener('toggle', async () => {\n    if (!panel.open) return;\n    // load data only the first time\n    console.log('load details now');\n  });\n}\n\nconsole.log('Page load stays cheap.');`
          },
          {
            h: 'Ship it on GitHub Pages',
            p: [
              'A static app with hash routing needs no build step. Push it, then turn on Pages for the repository.',
              'Use relative paths (`assets/js/app.js`, not `/assets/js/app.js`) so the site works under `https://user.github.io/repo/`.'
            ],
            code: `# Settings → Pages → Source: GitHub Actions (or deploy from branch: main / root)\n# Then push:\ngit add -A\ngit commit -m "Deploy capstone v1"\ngit push origin main\n\n# Your app: https://<user>.github.io/<repo>/`
          }
        ],
        keyPoints: [
          'Record before you optimise.',
          'Batch DOM work and debounce input.',
          'Load work when it is needed.',
          'Relative paths for GitHub Pages.'
        ]
      }
    ],
    quiz: [
      {
        q: 'Why keep DOM code out of your logic functions?',
        options: [
          'The browser forbids it',
          'Pure logic is testable without a page',
          'It makes the page faster',
          'It is required by modules'
        ],
        answer: 1,
        explain: 'A pure function can be tested with data only. That is the difference between a fast suite and clicking through screens.'
      },
      {
        q: 'Which element gives free keyboard support for an action?',
        options: ['`<div onclick>`', '`<span>`', '`<button>`', '`<a href="#">`'],
        answer: 2,
        explain: '`<button>` is focusable, handles Enter and Space, and is announced as a button.'
      },
      {
        q: 'What is a long task in the Performance panel?',
        options: [
          'Any function over 10 lines',
          'Any task that blocks the main thread for more than 50 ms',
          'A network request over 1 second',
          'A render with more than 100 elements'
        ],
        answer: 1,
        explain: 'Long tasks can make the page feel stuck. Break them up or move work off the main thread.'
      },
      {
        q: 'Which path works on a GitHub Pages project site?',
        options: ['`/assets/app.js`', '`assets/js/app.js`', '`C:\\assets\\app.js`', '`../assets/app.js`'],
        answer: 1,
        explain: 'A leading slash points at the domain root, not your repository. Relative paths work under `/<repo>/`.'
      }
    ],
    challenges: [
      {
        id: 'w11c1',
        title: 'Build a tiny store',
        brief: 'Write `createStore(initial)` returning `{ get, set, subscribe }`. `set(patch)` merges the patch into the state and calls every subscriber with the new state. `subscribe(fn)` adds a listener and returns an unsubscribe function. `get()` returns the current state.',
        starter: `function createStore(initial) {\n  // your code here\n}`,
        hints: [
          'Keep `let state = initial` and `const listeners = []` in the closure.',
          '`set` should create a new object with spread, then call each listener.',
          'Unsubscribe removes that exact function.'
        ],
        tests: [
          { name: 'get returns the initial state', code: "const s = createStore({ n: 1 }); expect(s.get().n).toBe(1);" },
          { name: 'set merges and updates', code: "const s = createStore({ n: 1, m: 2 }); s.set({ n: 5 }); expect(s.get().n).toBe(5); expect(s.get().m).toBe(2);" },
          { name: 'Subscribers run on set', code: "const s = createStore({ n: 0 }); let seen = null; s.subscribe((st) => { seen = st.n; }); s.set({ n: 3 }); expect(seen).toBe(3);" },
          { name: 'Unsubscribe stops calls', code: "const s = createStore({ n: 0 }); let calls = 0; const off = s.subscribe(() => calls++); s.set({ n: 1 }); off(); s.set({ n: 2 }); expect(calls).toBe(1);" },
          { name: 'set does not mutate the old state', code: "const s = createStore({ n: 1 }); const before = s.get(); s.set({ n: 2 }); expect(before.n).toBe(1);" }
        ],
        solution: `function createStore(initial) {\n  let state = initial;\n  const listeners = [];\n\n  return {\n    get: () => state,\n    set(patch) {\n      state = { ...state, ...patch };\n      listeners.forEach((fn) => fn(state));\n      return state;\n    },\n    subscribe(fn) {\n      listeners.push(fn);\n      return () => {\n        const i = listeners.indexOf(fn);\n        if (i >= 0) listeners.splice(i, 1);\n      };\n    }\n  };\n}`
      },
      {
        id: 'w11c2',
        title: 'Safe text builder',
        brief: 'Write `escapeHtml(text)` that replaces `&`, `<`, `>`, `"` and `&#39;` with HTML entities, in that order. Then write `safeHtml(template, value)` that returns the template with every `{}` replaced by the escaped value.',
        starter: `function escapeHtml(text) {\n  // your code here\n}\n\nfunction safeHtml(template, value) {\n  // your code here\n}`,
        hints: [
          'Replace `&` first, or you will double-escape the others.',
          '`String(text).replaceAll("{}", escapeHtml(value))`.',
          'Use `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`.'
        ],
        tests: [
          { name: 'Escapes angle brackets', code: "expect(escapeHtml('<b>')).toBe('&lt;b&gt;');" },
          { name: 'Escapes ampersand first', code: "expect(escapeHtml('&lt;')).toBe('&amp;lt;');" },
          { name: 'Escapes quotes', code: "expect(escapeHtml('\"a\"')).toBe('&quot;a&quot;');" },
          { name: 'safeHtml fills every slot', code: "expect(safeHtml('<p>{}</p><p>{}</p>', '<script>')).toBe('<p>&lt;script&gt;</p><p>&lt;script&gt;</p>');" },
          { name: 'Plain text is unchanged', code: "expect(escapeHtml('hello')).toBe('hello');" }
        ],
        solution: `function escapeHtml(text) {\n  return String(text)\n    .replaceAll('&', '&amp;')\n    .replaceAll('<', '&lt;')\n    .replaceAll('>', '&gt;')\n    .replaceAll('"', '&quot;')\n    .replaceAll("'", '&#39;');\n}\n\nfunction safeHtml(template, value) {\n  return String(template).replaceAll('{}', escapeHtml(value));\n}`
      }
    ],
    project: {
      title: 'Capstone Sprint 1 · Plan and Ship v0.1',
      brief: 'Choose your capstone brief and build a working version: data loads, the main screen renders, one core action works, and it is deployed to GitHub Pages. Ugly is allowed. Broken is not.',
      hours: '6–8 hours',
      requirements: [
        'A chosen brief with a one-page plan: state shape, screens, actions',
        'Repository on GitHub with a README that says what the app does',
        'Files split into at least `store.js`, `logic.js`, `view.js`, `main.js`',
        'The main screen renders real data from state',
        'One core action works end to end (add, create, or toggle)',
        'State persists across a page reload',
        'Deployed on GitHub Pages with a working URL',
        'No console errors on load',
        'A list of the next 10 tasks, ordered'
      ],
      starter: `// main.js — the whole app in 12 lines\nimport { createStore } from './store.js';\nimport { render } from './view.js';\nimport { load, save } from './storage.js';\n\nconst store = createStore(load() || { items: [] }, (state) => {\n  save(state);\n  render(document.querySelector('#app'), state);\n});\n\nrender(document.querySelector('#app'), store.get());\n\n// Next: add actions, empty states, and one delegated listener.`,
      hints: [
        'Ship the smallest version that works today, then improve it tomorrow.',
        'If the deploy fails, check that every path is relative and the entry file is named `index.html`.',
        'Write the next 10 tasks before you stop. It makes tomorrow easy.'
      ],
      stretch: [
        'Add a dark theme with CSS variables and a toggle saved in state.',
        'Add an undo stack: keep the last 10 states and restore them.',
        'Add a keyboard shortcut for the main action.'
      ]
    }
  },

  /* =========================== WEEK 12 =========================== */
  {
    number: 12,
    theme: 'Launch',
    title: 'Ship It and Interview Ready',
    tagline: 'Polish, deploy, present — and answer the questions you will be asked.',
    goals: [
      'Finish and deploy the capstone with a real URL',
      'Write a README and a short demo script',
      'Answer the ten most common JavaScript interview questions',
      'Plan the next three months of learning'
    ],
    lessons: [
      {
        id: 'w12l1',
        title: 'The release checklist',
        summary: 'The last 10% that makes a project look finished.',
        minutes: 20,
        sections: [
          {
            h: 'Test like a stranger',
            p: [
              'Open the app in a private window with no saved data. Then use it with an empty state, one item and fifty items. Then break it: bad input, double clicks, a reload mid-action.',
              'Most polish bugs show up in the empty and error states, not the happy path.'
            ],
            code: `1. Fresh load in a private window\n2. Empty state has a clear next step\n3. Reload keeps the data\n4. Double click does not duplicate\n5. Invalid input shows a friendly message\n6. Tab through every control\n7. Works at 375px wide\n8. No console errors`
          },
          {
            h: 'Write the README',
            p: [
              'A README answers four questions in under a minute: what is it, how do I run it, what does it do, and what did you learn?',
              'Add a screenshot and the live URL at the top. Reviewers rarely read past the first screen.'
            ],
            code: `# Habit Tracker\n\nA 12-week habit tracker built with vanilla JavaScript.\n\n**Live:** https://user.github.io/habit-tracker/\n\n## Features\n- Add, complete and delete habits\n- Weekly streak calculation\n- Data saved in localStorage\n\n## Run locally\n\`\`\`bash\nnpx serve .\n\`\`\`\n\n## What I learned\nState management with a small store, accessible form errors, and safe DOM updates.`
          },
          {
            h: 'A 60-second demo script',
            p: [
              'Say the problem, show the main action, show the data surviving a reload, then say one hard thing you solved.',
              'Record it once as a GIF or a 60-second screen capture. Attach it to your portfolio and your CV.'
            ],
            code: `0:00 Problem: "I wanted one place to track three habits."\n0:10 Demo: add a habit, mark it done, see the streak.\n0:30 Reload: the data is still there.\n0:40 Hard part: "I fixed a stale-render bug by making state the single source of truth."\n0:55 Next: reminders and weekly charts.`
          }
        ],
        keyPoints: [
          'Test the empty and error states first.',
          'A README is a sales page for your code.',
          'Record a 60-second demo.',
          'Name one hard problem you solved.'
        ]
      },
      {
        id: 'w12l2',
        title: 'The ten questions you will be asked',
        summary: 'Short answers, correct mental models.',
        minutes: 26,
        sections: [
          {
            h: '1. What is a closure?',
            p: [
              'A function plus the variables it captured where it was created. It keeps private state alive after the outer function returns. Counters, factories and event handlers all use closures.'
            ],
            code: `function once(fn) {\n  let called = false;\n  return (...args) => {\n    if (called) return undefined;\n    called = true;\n    return fn(...args);\n  };\n}\n\nconst init = once(() => 'ready');\nconsole.log(init(), init());   // ready undefined`
          },
          {
            h: '2. var, let and const',
            p: [
              '`var` is function scoped and hoisted with `undefined`. `let` and `const` are block scoped and sit in a temporal dead zone until their line runs. `const` blocks reassignment, not mutation.'
            ],
            code: `function demo() {\n  // console.log(a); // undefined (var hoisted)\n  // console.log(b); // ReferenceError (TDZ)\n  var a = 1;\n  let b = 2;\n  console.log(a + b);\n}\ndemo();`
          },
          {
            h: '3. this',
            p: [
              '`this` depends on the call site. `obj.method()` → `obj`. A plain call in strict mode → `undefined`. Arrow functions inherit `this` from the enclosing scope. `call`, `apply` and `bind` set it explicitly.'
            ],
            code: `const obj = {\n  value: 7,\n  getValue() { return this.value; },\n  getArrow: () => typeof this\n};\n\nconsole.log(obj.getValue());     // 7\nconst fn = obj.getValue;\nconsole.log(fn.call({ value: 9 }));  // 9`
          },
          {
            h: '4. == vs ===',
            p: [
              '`===` compares type and value. `==` converts types first, which produces surprises such as `"" == 0`. Use `===` everywhere except `x == null`, which is a compact null-or-undefined check.'
            ],
            code: `console.log('' == 0);      // true\nconsole.log('' === 0);     // false\nconsole.log(null == undefined);   // true\nconsole.log(null === undefined);  // false`
          },
          {
            h: '5. Shallow vs deep copy',
            p: [
              'Spread and `Object.assign` copy one level. Nested objects stay shared. `structuredClone` copies deeply for plain data. `JSON.parse(JSON.stringify(x))` is an old trick that loses Dates and functions.'
            ],
            code: `const a = { n: { v: 1 } };\nconst b = { ...a };\nb.n.v = 2;\nconsole.log(a.n.v);   // 2 — shared\n\nconst c = structuredClone(a);\nc.n.v = 9;\nconsole.log(a.n.v);   // 2 — safe`
          },
          {
            h: '6. The event loop, in 30 seconds',
            p: [
              'Synchronous code runs first. Promises go to the microtask queue, timers and I/O to the macrotask queue. Microtasks drain completely before the next macrotask. That is why `Promise.resolve().then()` runs before `setTimeout(..., 0)`.'
            ],
            code: `console.log('A');\nsetTimeout(() => console.log('D'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('B');\n// A B C D`
          },
          {
            h: '7. map vs forEach',
            p: [
              '`map` returns a new array of the same length. `forEach` returns `undefined` and exists for side effects. If you need the result, use `map`.'
            ],
            code: `const nums = [1, 2, 3];\nconsole.log(nums.map((n) => n * 2));      // [2, 4, 6]\nconsole.log(nums.forEach((n) => n * 2));  // undefined`
          },
          {
            h: '8. Pure functions and side effects',
            p: [
              'A pure function depends only on its arguments and changes nothing outside. Side effects are DOM updates, storage, network calls and logs. Pure functions are testable; side effects belong at the edges.'
            ],
            code: `const impure = (list) => { list.sort(); return list; };\nconst pure = (list) => [...list].sort();\n\nconst data = [3, 1, 2];\npure(data);\nconsole.log(data);   // [3, 1, 2]`
          },
          {
            h: '9. How do you handle errors in async code?',
            p: [
              'Wrap `await` in `try/catch`, check `response.ok`, and decide the UI state for each failure. For parallel work, `Promise.allSettled` keeps partial results. Always give the user a next step.'
            ],
            code: `async function load(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    return { ok: true, data: await res.json() };\n  } catch (err) {\n    return { ok: false, error: err.message };\n  }\n}\nconsole.log(typeof load);   // function`
          },
          {
            h: '10. How do you debug a problem you cannot reproduce?',
            p: [
              'Add logging at the boundaries, write a failing test with the input you suspect, and check assumptions one at a time. Reduce the case until the bug is unavoidable.',
              'A good answer shows a method, not a lucky guess.'
            ],
            code: `function reproduce(input) {\n  const result = transform(input);\n  console.log({ input, result });\n  return result;\n}\n\nfunction transform(x) { return x; }\nreproduce({ edge: true });`
          }
        ],
        keyPoints: [
          'Answer with a definition, an example and a use case.',
          'Know closures, `this`, the event loop and `===`.',
          'Say "it depends" only with the two cases spelled out.',
          'Show your debugging method.'
        ]
      },
      {
        id: 'w12l3',
        title: 'What next after the bootcamp',
        summary: 'A three-month plan to keep the momentum.',
        minutes: 16,
        sections: [
          {
            h: 'Week by week after this',
            p: [
              'Month 1: build two more small apps from scratch without looking at old code. Rebuilding is the fastest way to prove you know it.',
              'Month 2: learn TypeScript basics and add types to one project. Then try one UI library — React is the most common next step.',
              'Month 3: contribute to one open source project or build something for a real person.'
            ],
            code: `Month 1  two apps, no tutorial\nMonth 2  TypeScript + React basics\nMonth 3  real user, open source, or freelance`
          },
          {
            h: 'Keep a work log',
            p: [
              'Write three lines at the end of each session: what you built, what broke, what you learned.',
              'After twelve weeks you have a study record that is more convincing than a certificate.'
            ],
            code: `2026-03-14\nBuilt: habit delete with confirmation\nBroke: focus lost after delete\nLearned: move focus to the list heading after removal`
          },
          {
            h: 'Apply well',
            p: [
              'Apply to roles where you match about 60% of the list. Write a short note that names the project you built and the problem it solves.',
              'Practise the ten questions out loud. Interviewers hire people who can explain their own code.'
            ],
            code: `Portfolio: 3 projects + 1 capstone with live URLs\nCV: one line per project, with a result\nOutreach: 5 tailored applications per week beats 50 copies`
          }
        ],
        keyPoints: [
          'Rebuild without notes to prove knowledge.',
          'Add TypeScript, then one UI library.',
          'Keep a three-line work log.',
          'Apply where you match about 60%.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What does the executor of a promise do when it calls `reject`?',
        options: [
          'Stops all JavaScript',
          'Settles the promise as rejected',
          'Throws in the current function',
          'Retries the promise'
        ],
        answer: 1,
        explain: 'The promise settles as rejected once. Later `resolve` or `reject` calls are ignored.'
      },
      {
        q: 'Which answer is best for "what is a closure?"',
        options: [
          'A function that closes the page',
          'A function plus the variables it captured where it was created',
          'A function with no parameters',
          'A loop that ends early'
        ],
        answer: 1,
        explain: 'Name the mechanism and give one use case, such as a counter or an event handler.'
      },
      {
        q: 'What order does `A`, `setTimeout(...,0)`, `Promise.then`, `B` log in?',
        options: ['A, B, timers, promise', 'A, B, promise, timer', 'A, promise, B, timer', 'promise, A, B, timer'],
        answer: 1,
        explain: 'Sync code first (A, B), then microtasks (promise), then macrotasks (timer).'
      },
      {
        q: 'What should a README put first?',
        options: [
          'The full source code',
          'What the project is, with a live link and a screenshot',
          'The list of dependencies',
          'A license'
        ],
        answer: 1,
        explain: 'A reader decides in seconds. Show the live app and what it does before anything else.'
      }
    ],
    challenges: [
      {
        id: 'w12c1',
        title: 'Memoize a function',
        brief: 'Write `memoize(fn)` that returns a wrapped function. For the same first argument, `fn` is called only once and the cached result is returned. Use a `Map` for the cache.',
        starter: `function memoize(fn) {\n  // your code here\n}`,
        hints: [
          'Declare `const cache = new Map()` inside `memoize`.',
          'Check `cache.has(arg)` before calling `fn`.',
          'Return the cached value on a hit.'
        ],
        tests: [
          { name: 'Caches repeated calls', code: "let calls = 0; const f = memoize((n) => { calls++; return n * 2; }); f(2); f(2); f(2); expect(calls).toBe(1);" },
          { name: 'Returns the right value', code: "const f = memoize((n) => n + 1); expect(f(1)).toBe(2); expect(f(1)).toBe(2);" },
          { name: 'Different arguments call again', code: "let calls = 0; const f = memoize((n) => { calls++; return n; }); f(1); f(2); expect(calls).toBe(2);" },
          { name: 'Works with string arguments', code: "let calls = 0; const f = memoize((s) => { calls++; return s.toUpperCase(); }); expect(f('a')).toBe('A'); expect(f('a')).toBe('A'); expect(calls).toBe(1);" }
        ],
        solution: `function memoize(fn) {\n  const cache = new Map();\n  return (arg) => {\n    if (cache.has(arg)) return cache.get(arg);\n    const result = fn(arg);\n    cache.set(arg, result);\n    return result;\n  };\n}`
      },
      {
        id: 'w12c2',
        title: 'Flatten deeply',
        brief: 'Write `flatten(value)` that turns a deeply nested array into one flat array. Keep the order. Non-array values are kept as they are. An empty nested array adds nothing.',
        starter: `function flatten(value) {\n  // your code here\n}`,
        hints: [
          'Use `reduce` with `[]` and `Array.isArray`.',
          'Recursion: `flatten(item)` for a nested array.',
          '`[].concat(flatten([1]))` is `[1]`.'
        ],
        tests: [
          { name: 'Flattens one level', code: "expect(flatten([1, [2, 3]])).toEqual([1, 2, 3]);" },
          { name: 'Flattens deeply', code: "expect(flatten([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]);" },
          { name: 'Handles empty nested arrays', code: "expect(flatten([[], [1], []])).toEqual([1]);" },
          { name: 'Keeps plain values', code: "expect(flatten([1, 'a', null])).toEqual([1, 'a', null]);" },
          { name: 'Empty input is empty output', code: "expect(flatten([])).toEqual([]);" }
        ],
        solution: `function flatten(value) {\n  return value.reduce((acc, item) => {\n    if (Array.isArray(item)) return acc.concat(flatten(item));\n    acc.push(item);\n    return acc;\n  }, []);\n}`
      }
    ],
    project: {
      title: 'Capstone Sprint 2 · Polish and Launch',
      brief: 'Finish the capstone: every feature works, every state is designed, the tests pass and the live URL is on your CV. Write the README and record the demo.',
      hours: '8–10 hours',
      requirements: [
        'All planned features work, or the rest are listed as "not now" in the README',
        'Empty, loading and error states exist on every screen that needs them',
        'Keyboard navigation works end to end with a visible focus style',
        'Data survives a reload and a corrupted stored value loads a safe fallback',
        'At least 8 unit tests cover the logic module and they pass',
        'README has a live URL, a screenshot, features, how to run it and what you learned',
        'A 60-second demo recording exists',
        'The app is deployed on GitHub Pages with no console errors',
        'A 5-line "what I would build next" note in the README'
      ],
      starter: `# Release checklist\n\n- [ ] Features complete\n- [ ] Empty / loading / error states\n- [ ] Keyboard pass with visible focus\n- [ ] Reload keeps data\n- [ ] Bad stored JSON falls back safely\n- [ ] 8+ unit tests green\n- [ ] README with live URL + screenshot\n- [ ] 60-second demo recorded\n- [ ] Deployed, console clean\n- [ ] Next steps written\n`,
      hints: [
        'Fix the bug list before you add features. Polish reads as quality.',
        'Ask one person to use the app while you watch. Do not help them.',
        'Add the live URL to your CV, LinkedIn and GitHub profile the same day.'
      ],
      stretch: [
        'Add a second theme and remember it in storage.',
        'Add a shareable link that encodes state in the URL hash.',
        'Write a short blog post that explains one decision you made.'
      ]
    }
  }
]);
