/* Weeks 1–4 — foundations, logic, functions, arrays */
window.CURRICULUM = (window.CURRICULUM || []).concat([

  /* =========================== WEEK 1 =========================== */
  {
    number: 1,
    theme: 'Foundations',
    title: 'How JavaScript Works',
    tagline: 'Run your first code, understand values and types, and learn why `const` is your default.',
    goals: [
      'Run JavaScript in the browser console and in a script file',
      'Tell the difference between the seven primitive types',
      'Choose `const` or `let` with confidence',
      'Read and write basic `console` output'
    ],
    lessons: [
      {
        id: 'w1l1',
        title: 'Where JavaScript runs',
        summary: 'The language, the host, and your two best tools.',
        minutes: 18,
        sections: [
          {
            h: 'A language needs a host',
            p: [
              'JavaScript is a programming language. A language alone does nothing. It needs a program that reads your code and runs it. That program is called the host.',
              'The two hosts you will use are the browser and Node.js. The browser runs your code next to the web page. Node.js runs your code on a server or in your terminal.'
            ]
          },
          {
            h: 'The browser has three jobs',
            p: ['When a page loads, the browser does three things in order:'],
            list: [
              '**Parse** the HTML and build the DOM, a tree of page elements.',
              '**Parse** the CSS and work out how each element looks.',
              '**Run** your JavaScript, which can read and change both.'
            ]
          },
          {
            h: 'Your first program',
            p: [
              'Every program starts with data. `console.log` prints a value so you can see it. Run the example, then change the number.'
            ],
            code: `console.log('Hello, JavaScript!');
console.log(2 + 2);
console.log('Today is', new Date().toDateString());`
          },
          {
            h: 'Two places to write code',
            p: [
              'The **console** in DevTools is a scratchpad. Open it with F12, or with Cmd+Option+J on macOS. Type one expression and press Enter. You get the value back at once.',
              'A **script file** is for real work. In HTML you load it with a `script` tag. Put the tag at the end of the body so the page elements exist before your code looks for them.'
            ],
            code: `<body>
  <h1>My page</h1>
  <script src="app.js"></script>
</body>`
          },
          {
            h: 'Errors are normal',
            p: [
              'When something is wrong, the console shows a red message with a line number. Read the first line of the message: it usually names the exact problem. `TypeError: x is not a function` means you called something that is not a function.'
            ],
            code: `const title = 'Bootcamp';
console.log(title.toUpperCase());  // BOOTCAMP
console.log(title.toUpperCase);    // [Function]
console.log(title.toFixed(2));     // TypeError`
          }
        ],
        keyPoints: [
          'JavaScript needs a host: the browser or Node.js.',
          '`console.log()` prints a value to the console.',
          'Load your script at the end of the body.',
          'Read the first line of an error message before anything else.'
        ]
      },
      {
        id: 'w1l2',
        title: 'Values and types',
        summary: 'Strings, numbers, booleans, null, undefined, and objects.',
        minutes: 22,
        sections: [
          {
            h: 'Everything is a value',
            p: [
              'A value is a piece of data. JavaScript has seven primitive types and one complex type. In practice you will use five of them every day.',
              '`typeof` tells you the type of a value. Run the example and look at each line.'
            ],
            code: `console.log(typeof 'hello');    // string
console.log(typeof 42);         // number
console.log(typeof true);       // boolean
console.log(typeof undefined);  // undefined
console.log(typeof null);       // object  (a famous bug)
console.log(typeof { a: 1 });   // object`
          },
          {
            h: 'Strings',
            p: [
              'A string is text inside single quotes, double quotes or backticks. Backticks create a template literal. A template literal can hold other values with `${...}`.',
              'Template literals also keep line breaks. Use them for messages that mix text and data.'
            ],
            code: `const name = 'Ada';
const age = 36;

console.log('Hi, ' + name + '. You are ' + age + '.');
console.log(\`Hi, \${name}. You are \${age}.\`);
console.log(\`Next year: \${age + 1}\`);`
          },
          {
            h: 'Numbers',
            p: [
              'JavaScript has one number type for both integers and decimals. Floating point maths can surprise you: `0.1 + 0.2` is `0.30000000000000004`.',
              'Round when you show money, not when you store it. `toFixed` returns a string.'
            ],
            code: `console.log(0.1 + 0.2);          // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(2)); // '0.30'
console.log(10 / 3);               // 3.3333333333333335
console.log(10 % 3);               // 1  (remainder)`
          },
          {
            h: 'Truthy and falsy',
            p: [
              'Every value can be read as true or false. Only six values are falsy: `false`, `0`, an empty string, `null`, `undefined` and `NaN`. Everything else is truthy, including the string `"0"` and an empty array.',
              'This rule powers every `if` statement you will write.'
            ],
            code: `console.log(Boolean(0));        // false
console.log(Boolean('0'));      // true
console.log(Boolean([]));       // true
console.log(Boolean(''));       // false`
          },
          {
            h: 'Type conversion',
            p: [
              '`Number()`, `String()` and `Boolean()` convert on purpose. The `+` operator is the trap: it joins when one side is a string.',
              'Use `Number()` when you read a value from a form field, because form values are always strings.'
            ],
            code: `console.log('5' + 2);        // '52'
console.log(Number('5') + 2); // 7
console.log(Number('abc'));   // NaN
console.log(parseInt('42px')); // 42`
          }
        ],
        keyPoints: [
          'Use `typeof` to inspect a value.',
          'Six falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`.',
          'Template literals hold values with `${}`.',
          'Convert form input with `Number()` before doing maths.'
        ]
      },
      {
        id: 'w1l3',
        title: 'Variables: let, const and var',
        summary: 'Store values, name them well, and avoid the old keyword.',
        minutes: 20,
        sections: [
          {
            h: 'A variable is a name for a value',
            p: [
              '`const` makes a binding that cannot be reassigned. `let` makes one that can. Use `const` by default. Switch to `let` only when the value must change.',
              '`var` is the keyword from 1995. It leaks out of blocks and allows redeclaration. Do not use it in new code.'
            ],
            code: `const city = 'Berlin';
let score = 0;

score = score + 10;
console.log(score);   // 10

// city = 'Paris';    // TypeError: Assignment to constant variable.`
          },
          {
            h: 'Block scope',
            p: [
              'A block is anything between `{` and `}`. A `let` or `const` declared inside a block exists only there.',
              'This keeps temporary values from leaking into the rest of your program.'
            ],
            code: `if (true) {
  const message = 'inside';
  console.log(message);   // inside
}

console.log(typeof message); // undefined — it was scoped to the block`
          },
          {
            h: 'const does not freeze objects',
            p: [
              '`const` stops reassignment of the name. It does not stop you from changing the contents of an object or array.',
              'If you need real immutability, do not mutate. Create a new object with spread syntax.'
            ],
            code: `const user = { name: 'Ada', role: 'student' };
user.role = 'developer';           // allowed
console.log(user);

const updated = { ...user, role: 'mentor' };
console.log(updated.role);         // mentor`
          },
          {
            h: 'Naming rules that keep code readable',
            p: ['Names are for humans. Follow these rules and your future self will thank you:'],
            list: [
              'Use camelCase for variables: `totalPrice`, not `total_price`.',
              'Booleans read as questions: `isLoggedIn`, `hasPaid`.',
              'Functions start with a verb: `calculateTotal`, `renderList`.',
              'No single letters except loop counters (`i`) or coordinates (`x`).'
            ],
            code: `const pricePerItem = 12.5;
const quantity = 4;
const totalPrice = pricePerItem * quantity;

console.log(\`Total: \$\${totalPrice}\`);  // Total: $50`
          }
        ],
        keyPoints: [
          'Prefer `const`. Use `let` only when reassigning.',
          '`let` and `const` are block scoped.',
          '`const` objects can still be mutated.',
          'Name variables for what they hold, not for their type.'
        ]
      }
    ],
    quiz: [
      {
        q: 'Which keyword should you use by default?',
        options: ['`var`', '`let`', '`const`', '`static`'],
        answer: 2,
        explain: '`const` prevents accidental reassignment and makes the intent clear. Use `let` only when the value must change.'
      },
      {
        q: 'What does `typeof null` return?',
        options: ['`"null"`', '`"object"`', '`"undefined"`', 'It throws an error'],
        answer: 1,
        explain: 'This is a bug from the first version of JavaScript. It was never fixed because too much code depends on it. Test for null with `value === null`.'
      },
      {
        q: 'Which of these values is **truthy**?',
        options: ['`0`', '`""`', '`"0"`', '`NaN`'],
        answer: 2,
        explain: '`"0"` is a non-empty string, so it is truthy. `0`, `""`, `NaN`, `false`, `null` and `undefined` are the only falsy values.'
      },
      {
        q: 'What does `console.log("5" + 2)` print?',
        options: ['`7`', '`"52"`', '`NaN`', '`"7"`'],
        answer: 1,
        explain: 'The `+` operator joins strings when one side is a string. Convert first with `Number()`.'
      }
    ],
    challenges: [
      {
        id: 'w1c1',
        title: 'Build a greeting',
        brief: 'Write a function `greet(name)` that returns a greeting in this exact form: `Hello, Ada!` — with a comma, a space and an exclamation mark. Use a template literal.',
        starter: `function greet(name) {
  // your code here
}

console.log(greet('Ada'));`,
        hints: [
          'The function must `return` a value, not only log it.',
          'Template literal: `` `Hello, ${name}!` ``'
        ],
        tests: [
          { name: "greet('Ada') returns 'Hello, Ada!'", code: "expect(greet('Ada')).toBe('Hello, Ada!');" },
          { name: "greet('Grace') returns 'Hello, Grace!'", code: "expect(greet('Grace')).toBe('Hello, Grace!');" },
          { name: 'Uses the parameter, not a fixed name', code: "expect(greet('')).toBe('Hello, !');" }
        ],
        solution: `function greet(name) {
  return \`Hello, \${name}!\`;
}`
      },
      {
        id: 'w1c2',
        title: 'Describe a value',
        brief: 'Write `describe(value)` that returns the type name as a string. For `null` return `"null"`. For an array return `"array"`. For every other value return the result of `typeof`.',
        starter: `function describe(value) {
  // your code here
}`,
        hints: [
          'Check `value === null` first, because `typeof null` is `"object"`.',
          '`Array.isArray(value)` tells you if a value is an array.'
        ],
        tests: [
          { name: "describe('hi') === 'string'", code: "expect(describe('hi')).toBe('string');" },
          { name: 'describe(3) === number', code: "expect(describe(3)).toBe('number');" },
          { name: 'describe(null) === null', code: "expect(describe(null)).toBe('null');" },
          { name: 'describe([1,2]) === array', code: "expect(describe([1, 2])).toBe('array');" },
          { name: 'describe(true) === boolean', code: "expect(describe(true)).toBe('boolean');" }
        ],
        solution: `function describe(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}`
      }
    ],
    project: {
      title: 'Console Profile Card',
      brief: 'Build a small script that prints a formatted profile card to the console. It must use `const`, a template literal, a boolean and a number conversion.',
      hours: '2–3 hours',
      requirements: [
        'Create an object with at least 5 fields: name, role, city, yearsLearning, isReady',
        'Print a title line with `console.log`',
        'Print each field as `Label: value` using a template literal',
        'Convert a string input to a number with `Number()` before adding 1 to it',
        'Print a final line that says whether the learner is ready, using a boolean and a ternary',
        'Use only `const`, except for one clearly needed `let`',
        'Run it from a real `app.js` file loaded by an HTML page, not only in the console'
      ],
      starter: `// Console Profile Card
const profile = {
  name: 'Your Name',
  role: 'JavaScript learner',
  city: 'Your City',
  yearsLearning: '1',   // string on purpose
  isReady: false
};

console.log('==================');
console.log('     PROFILE      ');
console.log('==================');

// Print the fields here.

// Convert yearsLearning with Number(), add 1, print the result.

// Print a ready / not ready line with a ternary.`,
      hints: [
        'Keep one blank `console.log()` between the title and the fields.',
        '`Number(profile.yearsLearning) + 1` turns the string into a number first.',
        'A ternary looks like `isReady ? "Ready" : "Keep going"`.'
      ],
      stretch: [
        'Add a `skills` array and print it as a comma-separated string with `join(", ")`.',
        'Print the card again inside `console.group()` to make it collapsible.',
        'Add a second profile and print both with a `for...of` loop.'
      ]
    }
  },

  /* =========================== WEEK 2 =========================== */
  {
    number: 2,
    theme: 'Logic',
    title: 'Control Flow',
    tagline: 'Make decisions with conditions and repeat work with loops.',
    goals: [
      'Compare values with `===` and know when `==` bites',
      'Write `if`, `else if`, `else` chains and `switch` statements',
      'Use `for`, `while` and `for...of` for the right job',
      'Stop a loop early with `break` and skip an item with `continue`'
    ],
    lessons: [
      {
        id: 'w2l1',
        title: 'Comparisons and operators',
        summary: 'Equality, logic, and the operator that always surprises beginners.',
        minutes: 20,
        sections: [
          {
            h: 'Strict equality is the rule',
            p: [
              '`===` compares value and type. `==` converts the types first, so `"10" == 10` is true. That conversion causes bugs that are hard to find.',
              'Use `===` and `!==` always. Treat `==` and `!=` as code that needs a comment.'
            ],
            code: `console.log(10 === 10);     // true
console.log('10' === 10);   // false
console.log('10' == 10);    // true  — avoid
console.log(null == undefined);  // true  — avoid`
          },
          {
            h: 'Logic operators',
            p: [
              '`&&` returns the first falsy value, or the last value. `||` returns the first truthy value, or the last value. `??` returns the right side only when the left side is `null` or `undefined`.',
              'The `??` operator is safer for default values, because `0` and `""` are valid but falsy.'
            ],
            code: `const count = 0;

console.log(count || 10);   // 10  — probably a bug
console.log(count ?? 10);   // 0   — keeps a real zero

const user = { name: 'Ada', nickname: '' };
console.log(user.nickname || 'friend');  // friend
console.log(user.nickname ?? 'friend');  // ''`
          },
          {
            h: 'Conditions',
            p: [
              'An `if` statement runs a block when a condition is truthy. Chain cases with `else if`. End with `else` for the catch-all.',
              'Keep conditions positive and short. If a condition needs a comment, move it into a named boolean.'
            ],
            code: `const temperature = 31;

if (temperature >= 35) {
  console.log('Stay inside.');
} else if (temperature >= 25) {
  console.log('T-shirt weather.');
} else {
  console.log('Take a jacket.');
}`
          },
          {
            h: 'switch and the ternary',
            p: [
              '`switch` compares one value against fixed cases. Use it for menus, status names and command names. Each case needs `break`, or the code falls through.',
              'The ternary is a short `if/else` that returns a value. Use it for a single choice, not for nested logic.'
            ],
            code: `const status = 'shipped';

switch (status) {
  case 'draft':
    console.log('Not ready');
    break;
  case 'shipped':
    console.log('On the way');
    break;
  default:
    console.log('Unknown status');
}

const items = 3;
const label = items === 1 ? 'item' : 'items';
console.log(items, label);`
          }
        ],
        keyPoints: [
          'Use `===` and `!==`. Avoid `==`.',
          '`??` keeps `0` and `""`; `||` does not.',
          'Every `switch` case needs `break`.',
          'A ternary returns a value — use it for one decision.'
        ]
      },
      {
        id: 'w2l2',
        title: 'Loops that do real work',
        summary: 'Repeat, count, search, and stop when you have the answer.',
        minutes: 22,
        sections: [
          {
            h: 'The for loop',
            p: [
              'A `for` loop has three parts: start, condition and step. It is best when you know how many times to repeat.',
              'Count from 0 when you work with arrays, because the first index is 0.'
            ],
            code: `for (let i = 0; i < 3; i++) {
  console.log('Step', i);
}

const fruits = ['apple', 'kiwi', 'plum'];
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]);
}`
          },
          {
            h: 'for...of',
            p: [
              '`for...of` gives you each value without an index. It is shorter and safer for arrays.',
              'Use `for...in` only for object keys, and only when you really need them. `Object.keys()` is usually clearer.'
            ],
            code: `const prices = [4.5, 9, 2.25];

let total = 0;
for (const price of prices) {
  total += price;
}
console.log(total);   // 15.75

for (const key of Object.keys({ a: 1, b: 2 })) {
  console.log(key);
}`
          },
          {
            h: 'while and do...while',
            p: [
              'Use `while` when the number of repeats depends on a condition. A guessing game is a good example: keep asking until the answer is right.',
              'A loop that never ends freezes the page. Always change the condition variable inside the loop.'
            ],
            code: `let attempts = 0;
let found = false;

while (!found && attempts < 5) {
  attempts++;
  if (attempts === 3) found = true;
}
console.log('Attempts:', attempts);   // 3`
          },
          {
            h: 'break and continue',
            p: [
              '`break` leaves the loop. `continue` skips to the next round. Use them to keep the loop body flat instead of nesting `if` blocks.',
              'If you use `break` more than once in a loop, a named function is usually clearer.'
            ],
            code: `const numbers = [3, 8, 12, 5, 20];

for (const n of numbers) {
  if (n % 2 !== 0) continue;   // skip odd numbers
  if (n > 10) {
    console.log('First big even number:', n);
    break;
  }
}`
          }
        ],
        keyPoints: [
          '`for` for a known count, `for...of` for values, `while` for a condition.',
          'Arrays start at index 0.',
          '`break` exits, `continue` skips.',
          'Every loop must move toward its exit condition.'
        ]
      },
      {
        id: 'w2l3',
        title: 'FizzBuzz and other puzzles',
        summary: 'Turn a rule set into branch logic without getting lost.',
        minutes: 18,
        sections: [
          {
            h: 'Order your branches carefully',
            p: [
              'The classic FizzBuzz test asks you to print `Fizz` for multiples of 3, `Buzz` for multiples of 5, and `FizzBuzz` for multiples of both.',
              'The both-case must come first. If you test `n % 3 === 0` first, 15 never reaches the both-case.'
            ],
            code: `for (let n = 1; n <= 15; n++) {
  if (n % 15 === 0) {
    console.log('FizzBuzz');
  } else if (n % 3 === 0) {
    console.log('Fizz');
  } else if (n % 5 === 0) {
    console.log('Buzz');
  } else {
    console.log(n);
  }
}`
          },
          {
            h: 'Return instead of print',
            p: [
              'A function that returns a value is easier to test than one that logs. Logging is a side effect. Returning is a result.',
              'Write the logic as a function that returns, then log the result outside. You will use this pattern in every challenge.'
            ],
            code: `function fizzBuzz(n) {
  if (n % 15 === 0) return 'FizzBuzz';
  if (n % 3 === 0) return 'Fizz';
  if (n % 5 === 0) return 'Buzz';
  return String(n);
}

console.log(fizzBuzz(15));  // FizzBuzz
console.log(fizzBuzz(7));   // 7`
          },
          {
            h: 'Guard clauses',
            p: [
              'A guard clause handles a bad case at the top of a function and returns early. The rest of the function then works on valid data.',
              'Guard clauses remove one level of nesting for every case you handle. Prefer them to deep `if` trees.'
            ],
            code: `function gradeFor(score) {
  if (typeof score !== 'number') return 'invalid';
  if (score < 0 || score > 100) return 'invalid';
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

console.log(gradeFor(92));       // A
console.log(gradeFor('92'));     // invalid
console.log(gradeFor(120));      // invalid`
          }
        ],
        keyPoints: [
          'Put the most specific branch first.',
          'Return values from functions; log at the edges.',
          'Guard clauses handle invalid input early.',
          'Test edge cases: 0, 1, the maximum, and the wrong type.'
        ]
      },
      {
        id: 'w2l4',
        title: 'Loop patterns for real data',
        summary: 'Index and value, grids, running totals, and when a loop is the wrong tool.',
        minutes: 24,
        sections: [
          {
            h: 'Index and value together',
            p: [
              '`for...of` gives you the value. When you also need the position, wrap the array in `.entries()` and read both names in the loop head.',
              'Do not keep a separate counter that you forget to increase. Let the loop do the counting.'
            ],
            code: `const steps = ['preheat', 'mix', 'bake'];

for (const [index, step] of steps.entries()) {
  console.log(index + 1, step);
}
// 1 preheat
// 2 mix
// 3 bake`
          },
          {
            h: 'Nested loops for grids',
            p: [
              'A grid needs two loops: the outer loop builds each row, and the inner loop builds each cell in that row.',
              'Name the counters `row` and `col`. Two counters named `i` and `j` are hard to read in a debugger.',
              'Keep the inner work in a function when the body grows past a few lines.'
            ],
            code: `const size = 3;
const rows = [];

for (let row = 0; row < size; row++) {
  let line = '';
  for (let col = 0; col < size; col++) {
    line += row === col ? '#' : '.';
  }
  rows.push(line);
}

console.log(rows);   // ['#..', '.#.', '..#']`
          },
          {
            h: 'Accumulate a result',
            p: [
              'Most real loops build one value: a total, a maximum, a new array or a new object. Start with an empty value, then add one item per round.',
              'Do not change the input array inside a loop over it. Build a new value and return that instead.'
            ],
            code: `const orders = [
  { item: 'tea', total: 4 },
  { item: 'cake', total: 6 },
  { item: 'tea', total: 3 }
];

const byItem = {};
for (const order of orders) {
  byItem[order.item] = (byItem[order.item] || 0) + order.total;
}

console.log(byItem);   // { tea: 7, cake: 6 }`
          },
          {
            h: 'When not to write a loop',
            p: [
              'A `for` loop is not always the answer. `map`, `filter` and `find` say what you want, instead of how to walk the array. You meet them in week 4.',
              'Use a plain loop when you must stop early, when you need two arrays at the same time, or when each round has many steps.'
            ],
            code: `const scores = [58, 91, 74, 88];

const passed = scores.filter((score) => score >= 70);
const best = scores.reduce((max, score) => (score > max ? score : max), 0);

console.log(passed);   // [91, 74, 88]
console.log(best);     // 91`
          }
        ],
        keyPoints: [
          '`.entries()` gives you the index and the value in one loop.',
          'A grid needs an outer loop for rows and an inner loop for cells.',
          'Build a new value and leave the input alone.',
          'Use `map`, `filter` and `find` when the loop is a simple transform.'
        ]
      }
    ],
    quiz: [
      {
        q: 'Which comparison is safest?',
        options: ['`a == b`', '`a === b`', '`a = b`', '`a <> b`'],
        answer: 1,
        explain: '`===` compares without type conversion, so `"1"` and `1` are not equal. `a = b` assigns. `a <> b` is not JavaScript.'
      },
      {
        q: 'What does `0 || 10` return?',
        options: ['`0`', '`10`', '`true`', '`NaN`'],
        answer: 1,
        explain: '`0` is falsy, so `||` moves to the right operand and returns `10`. Use `0 ?? 10` if zero is a valid value.'
      },
      {
        q: 'Which loop gives you each value of an array without an index?',
        options: ['`for (let i = 0; i < arr.length; i++)`', '`for...of`', '`for...in`', '`while`'],
        answer: 1,
        explain: '`for...of` walks the values. `for...in` walks keys and can include inherited properties.'
      },
      {
        q: 'In a `switch`, what happens if a case has no `break`?',
        options: [
          'It throws an error',
          'It exits the switch',
          'It runs the next case too, until a break or the end',
          'The case is skipped'
        ],
        answer: 2,
        explain: 'This is called fallthrough. It is sometimes useful, but usually a bug.'
      }
    ],
    challenges: [
      {
        id: 'w2c1',
        title: 'Grades with guard clauses',
        brief: 'Write `gradeFor(score)` that returns `"A"` for 90–100, `"B"` for 80–89, `"C"` for 70–79, `"D"` for 60–69 and `"F"` below 60. Anything that is not a number between 0 and 100 returns `"invalid"`.',
        starter: `function gradeFor(score) {
  // your code here
}`,
        hints: ['Handle the invalid cases first and return early.', 'Compare from the top down: 90, then 80, then 70.'],
        tests: [
          { name: 'A for 90 and 100', code: "expect(gradeFor(90)).toBe('A'); expect(gradeFor(100)).toBe('A');" },
          { name: 'B for 80–89', code: "expect(gradeFor(80)).toBe('B'); expect(gradeFor(89)).toBe('B');" },
          { name: 'C for 70–79', code: "expect(gradeFor(75)).toBe('C');" },
          { name: 'D for 60–69', code: "expect(gradeFor(60)).toBe('D');" },
          { name: 'F below 60', code: "expect(gradeFor(0)).toBe('F'); expect(gradeFor(59)).toBe('F');" },
          { name: 'Invalid for strings and out-of-range numbers', code: "expect(gradeFor('90')).toBe('invalid'); expect(gradeFor(101)).toBe('invalid'); expect(gradeFor(-1)).toBe('invalid');" }
        ],
        solution: `function gradeFor(score) {
  if (typeof score !== 'number' || Number.isNaN(score)) return 'invalid';
  if (score < 0 || score > 100) return 'invalid';
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}`
      },
      {
        id: 'w2c2',
        title: 'FizzBuzz, return style',
        brief: 'Write `fizzBuzz(n)` that returns `"FizzBuzz"` for multiples of both 3 and 5, `"Fizz"` for multiples of 3, `"Buzz"` for multiples of 5, and the number as a string otherwise.',
        starter: `function fizzBuzz(n) {
  // your code here
}`,
        hints: ['Test the both-case first.', 'Return `String(n)`, not `n`.'],
        tests: [
          { name: 'Multiples of both', code: "expect(fizzBuzz(15)).toBe('FizzBuzz'); expect(fizzBuzz(30)).toBe('FizzBuzz');" },
          { name: 'Multiples of 3', code: "expect(fizzBuzz(9)).toBe('Fizz');" },
          { name: 'Multiples of 5', code: "expect(fizzBuzz(10)).toBe('Buzz');" },
          { name: 'Other numbers become strings', code: "expect(fizzBuzz(7)).toBe('7');" }
        ],
        solution: `function fizzBuzz(n) {
  if (n % 15 === 0) return 'FizzBuzz';
  if (n % 3 === 0) return 'Fizz';
  if (n % 5 === 0) return 'Buzz';
  return String(n);
}`
      },
      {
        id: 'w2c3',
        title: 'Category totals with a loop',
        brief: 'Write `totalsByCategory(items)` that takes an array of `{ category, amount }` objects and returns one object with the total amount per category. Build the result with a loop and do not change the input array.',
        starter: `function totalsByCategory(items) {
  // your code here
}`,
        hints: ['Start with `const totals = {}`.', 'Add each amount with `totals[item.category] = (totals[item.category] || 0) + item.amount`.', 'Return `totals` after the loop.'],
        tests: [
          { name: 'Sums the same category', code: "expect(totalsByCategory([{ category: 'food', amount: 5 }, { category: 'food', amount: 7 }])).toEqual({ food: 12 });" },
          { name: 'Keeps categories apart', code: "expect(totalsByCategory([{ category: 'a', amount: 1 }, { category: 'b', amount: 2 }])).toEqual({ a: 1, b: 2 });" },
          { name: 'Empty list gives an empty object', code: 'expect(totalsByCategory([])).toEqual({});' },
          { name: 'Does not change the input', code: "const items = [{ category: 'x', amount: 1 }]; totalsByCategory(items); expect(items).toEqual([{ category: 'x', amount: 1 }]);" }
        ],
        solution: `function totalsByCategory(items) {
  const totals = {};
  for (const item of items) {
    totals[item.category] = (totals[item.category] || 0) + item.amount;
  }
  return totals;
}`
      }
    ],
    project: {
      title: 'Number Guessing Game',
      brief: 'Build the logic for a guessing game: a secret number between 1 and 100, up to 7 guesses, a hint of "higher" or "lower" after each guess, and a result when the player wins or runs out.',
      hours: '3–4 hours',
      requirements: [
        'A function `playGame(secret, guesses)` returns an object with `won`, `attempts` and `hints`',
        '`hints` is an array like `["higher", "lower"]` — one entry per wrong guess',
        'The game stops at 7 guesses and reports `won: false`',
        'A wrong guess above the secret gives `"lower"`; below gives `"higher"`',
        'Use a loop, not seven copied `if` blocks',
        'Guard against a bad secret: if it is not an integer from 1 to 100, throw an `Error`',
        'A console version runs a real game with `prompt()` and `alert()` in the browser'
      ],
      starter: `function playGame(secret, guesses) {
  const hints = [];
  let won = false;

  for (const guess of guesses.slice(0, 7)) {
    // compare guess with secret
    // push a hint, or set won and stop
  }

  return { won, attempts: hints.length, hints };
}

console.log(playGame(42, [50, 25, 42]));`,
      hints: [
        'Use `break` when the player wins so you do not keep looping.',
        'Throw with `throw new Error("secret must be an integer from 1 to 100")`.',
        'Wrap the prompt game in `while (true)` and break on win.'
      ],
      stretch: [
        'Return a friendly message per hint: "Too high! Try lower."',
        'Track the closest guess and show it when the player loses.',
        'Build the UI version early — you will rebuild it with the DOM in week 6.'
      ]
    }
  },

  /* =========================== WEEK 3 =========================== */
  {
    number: 3,
    theme: 'Abstraction',
    title: 'Functions and Scope',
    tagline: 'Name a block of work, give it inputs, and get a result back.',
    goals: [
      'Choose between a declaration, an expression and an arrow function',
      'Use default parameters, rest parameters and early returns',
      'Explain the scope chain and keep globals out of your code',
      'Write a closure that keeps state private'
    ],
    lessons: [
      {
        id: 'w3l1',
        title: 'Three ways to write a function',
        summary: 'Declarations, expressions and arrows — and when each one fits.',
        minutes: 20,
        sections: [
          {
            h: 'A function is a reusable block',
            p: [
              'A function takes input through parameters and gives output with `return`. A function without `return` gives back `undefined`.',
              'Name functions with a verb: `calculateTotal`, `renderCard`, `isValidEmail`.'
            ],
            code: `function add(a, b) {
  return a + b;
}

console.log(add(2, 3));   // 5`
          },
          {
            h: 'Declarations are hoisted',
            p: [
              'A function declaration can be called before the line that defines it, because JavaScript moves declarations to the top of their scope. This is called hoisting.',
              'A function expression is stored in a variable, so it must be defined before you use it.'
            ],
            code: `console.log(double(4));   // 8 — works

function double(n) {
  return n * 2;
}

// console.log(triple(4));  // ReferenceError
const triple = function (n) {
  return n * 3;
};`
          },
          {
            h: 'Arrow functions',
            p: [
              'An arrow function is shorter. With one expression, the value returns automatically and you can drop the braces.',
              'Arrow functions do not have their own `this`. That makes them perfect for callbacks and wrong for object methods that need `this`.'
            ],
            code: `const square = (n) => n * n;
const greet = (name) => {
  const message = \`Hi, \${name}\`;
  return message;
};

console.log(square(5));       // 25
console.log(greet('Ada'));    // Hi, Ada

console.log([1, 2, 3].map((n) => n * 10));  // [10, 20, 30]`
          },
          {
            h: 'Parameters',
            p: [
              'A default parameter runs when the argument is `undefined`. The rest parameter `...items` collects extra arguments into an array.',
              'Destructured parameters let you accept an object and name only the fields you need.'
            ],
            code: `function total(price, tax = 0.19) {
  return price * (1 + tax);
}

function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

function label({ name, role = 'student' }) {
  return \`\${name} (\${role})\`;
}

console.log(total(100));            // 119
console.log(sum(1, 2, 3, 4));       // 10
console.log(label({ name: 'Ada' }));// Ada (student)`
          }
        ],
        keyPoints: [
          'A function without `return` gives `undefined`.',
          'Declarations hoist; expressions do not.',
          'Arrow functions have no own `this`.',
          'Defaults apply only when the argument is `undefined`.'
        ]
      },
      {
        id: 'w3l2',
        title: 'Pure functions and side effects',
        summary: 'The habit that makes code testable.',
        minutes: 18,
        sections: [
          {
            h: 'Pure means predictable',
            p: [
              'A pure function returns the same output for the same input and changes nothing outside itself. No logging, no DOM changes, no mutation of arguments.',
              'Pure functions are easy to test and safe to reuse. Push side effects (DOM, storage, network) to the edges of your program.'
            ],
            code: `// pure
function addTax(price, rate) {
  return price * (1 + rate);
}

// impure: depends on outside state and prints
let total = 0;
function addToTotal(price) {
  total += price;
  console.log('Total is now', total);
}`
          },
          {
            h: 'Do not mutate arguments',
            p: [
              'A function that sorts the array you pass in changes the caller\'s data. That is a surprise. Copy first with spread.',
              'The same rule applies to objects. Return a new object instead of editing the one you received.'
            ],
            code: `const scores = [90, 40, 75];

function ranked(list) {
  return [...list].sort((a, b) => b - a);
}

console.log(ranked(scores));   // [90, 75, 40]
console.log(scores);           // [90, 40, 75] — unchanged`
          },
          {
            h: 'One job per function',
            p: [
              'If a function name needs "and", split it. `loadAndRenderAndSave` is three functions.',
              'Small functions are easier to name, test and reuse. Aim for a function you can read in one screen.'
            ],
            code: `function formatPrice(cents) {
  return \`$\${(cents / 100).toFixed(2)}\`;
}

function lineItem(name, cents) {
  return \`\${name}: \${formatPrice(cents)}\`;
}

console.log(lineItem('Coffee', 350));   // Coffee: $3.50`
          }
        ],
        keyPoints: [
          'Pure: same input, same output, no outside changes.',
          'Copy arrays and objects before sorting or editing.',
          'One function, one job.',
          'Keep side effects at the edges of your code.'
        ]
      },
      {
        id: 'w3l3',
        title: 'Scope and closures',
        summary: 'Where variables live, and how a function remembers them.',
        minutes: 24,
        sections: [
          {
            h: 'The scope chain',
            p: [
              'A function can read variables from its own scope, then from the scope around it, then from the global scope. Lookup goes outward, never inward.',
              'A variable declared with `let` or `const` inside a function is invisible outside it. That is good: it keeps your program small.'
            ],
            code: `const appName = 'Bootcamp';   // global

function showTitle() {
  const version = '1.0';       // local to showTitle
  console.log(appName, version);
}

showTitle();
// console.log(version);   // ReferenceError`
          },
          {
            h: 'A closure keeps a value alive',
            p: [
              'A closure is a function that remembers the variables from where it was created, even after that outer function has finished.',
              'Closures power counters, private state, event handlers and factories. This is the single most asked JavaScript interview topic.'
            ],
            code: `function makeCounter() {
  let count = 0;              // private

  return function () {
    count += 1;
    return count;
  };
}

const next = makeCounter();
console.log(next());  // 1
console.log(next());  // 2

const other = makeCounter();
console.log(other()); // 1 — its own counter`
          },
          {
            h: 'Factory functions',
            p: [
              'A factory returns an object with methods that close over shared data. It is a clean way to create many similar objects without classes.',
              'In a browser, event handlers are closures too: they remember the data they were created with.'
            ],
            code: `function createBankAccount(start = 0) {
  let balance = start;

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error('Deposit must be positive');
      balance += amount;
      return balance;
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(50);
account.deposit(25);
console.log(account.getBalance());   // 75
console.log(account.balance);        // undefined — private`
          }
        ],
        keyPoints: [
          'Scope lookup goes outward only.',
          'A closure remembers the variables where it was created.',
          'Closures give you private state without classes.',
          'Global variables are shared by every part of the program — avoid them.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What does a function return if it has no `return` statement?',
        options: ['`null`', '`0`', '`undefined`', 'It throws'],
        answer: 2,
        explain: 'Every function returns something. Without `return` the result is `undefined`.'
      },
      {
        q: 'Which function can be called before its definition?',
        options: ['An arrow function', 'A function expression', 'A function declaration', 'None of them'],
        answer: 2,
        explain: 'Function declarations hoist with their bodies, so they can be called earlier in the same scope.'
      },
      {
        q: 'What is a closure?',
        options: [
          'A function that closes the browser tab',
          'A function plus the variables it remembers from where it was created',
          'A block of code that runs once',
          'Another name for a callback'
        ],
        answer: 1,
        explain: 'The inner function keeps access to the outer function\'s variables even after the outer function returns.'
      },
      {
        q: 'Why is `[...list].sort()` safer than `list.sort()`?',
        options: [
          'It is faster',
          'It does not mutate the caller\'s array',
          'It sorts numbers correctly',
          'It removes duplicates'
        ],
        answer: 1,
        explain: '`sort` changes the array in place. The spread copy keeps the original intact. Note that `sort` compares as strings unless you pass a compare function.'
      }
    ],
    challenges: [
      {
        id: 'w3c1',
        title: 'Tip calculator',
        brief: 'Write `calculateTip(bill, percent)` that returns the tip rounded to 2 decimals. Both arguments are numbers. If `bill` is not a positive number, throw an `Error`. A `percent` of 0 is valid.',
        starter: `function calculateTip(bill, percent) {
  // your code here
}`,
        hints: [
          'Throw before you calculate: `if (typeof bill !== "number" || bill <= 0) throw new Error(...)`.',
          '`Math.round(value * 100) / 100` rounds to 2 decimals.'
        ],
        tests: [
          { name: '20% of 50 is 10', code: "expect(calculateTip(50, 20)).toBe(10);" },
          { name: 'Rounds to 2 decimals', code: "expect(calculateTip(43.21, 15)).toBeCloseTo(6.48, 2);" },
          { name: 'Zero percent gives zero', code: "expect(calculateTip(80, 0)).toBe(0);" },
          { name: 'Throws on a bad bill', code: "expect(() => calculateTip(-5, 10)).toThrow(); expect(() => calculateTip('50', 10)).toThrow();" }
        ],
        solution: `function calculateTip(bill, percent) {
  if (typeof bill !== 'number' || !Number.isFinite(bill) || bill <= 0) {
    throw new Error('bill must be a positive number');
  }
  if (typeof percent !== 'number' || percent < 0) {
    throw new Error('percent must be zero or more');
  }
  return Math.round(bill * percent) / 100;
}`
      },
      {
        id: 'w3c2',
        title: 'Private counter',
        brief: 'Write `makeCounter(start)` that returns an object with three methods: `increment()` adds 1 and returns the new value, `decrement()` subtracts 1 and returns the new value, `value()` returns the current number. The number must not be reachable as a property.',
        starter: `function makeCounter(start = 0) {
  // your code here
}

const c = makeCounter(5);
console.log(c.increment());  // 6`,
        hints: [
          'Declare `let count = start` inside the function and return methods that use it.',
          'Return an object literal with three methods.',
          'Do not store the count as a property like `this.count`.'
        ],
        tests: [
          { name: 'Starts at the given value', code: "const c = makeCounter(5); expect(c.value()).toBe(5);" },
          { name: 'increment returns the new value', code: "const c = makeCounter(0); expect(c.increment()).toBe(1); expect(c.increment()).toBe(2);" },
          { name: 'decrement returns the new value', code: "const c = makeCounter(2); expect(c.decrement()).toBe(1);" },
          { name: 'Two counters are independent', code: "const a = makeCounter(0); const b = makeCounter(10); a.increment(); expect(a.value()).toBe(1); expect(b.value()).toBe(10);" },
          { name: 'State is not a public property', code: "const c = makeCounter(3); expect(c.count).toBe(undefined);" }
        ],
        solution: `function makeCounter(start = 0) {
  let count = start;

  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    value() {
      return count;
    }
  };
}`
      }
    ],
    project: {
      title: 'Tip & Split Calculator',
      brief: 'Build the calculation engine for a bill splitter: tip, total, per-person amount and a rounding rule so the cents add up.',
      hours: '3–4 hours',
      requirements: [
        '`calculateTip(bill, percent)` returns the tip rounded to 2 decimals',
        '`splitBill(bill, percent, people)` returns `{ tip, total, perPerson }`',
        '`perPerson` is rounded up to the next cent so the bill is always covered',
        'Throw a clear `Error` for a bill of 0 or less, a negative percent, or fewer than 1 person',
        'Format money with a single `formatMoney(cents)` helper — no duplicated `toFixed` calls',
        'Every function is pure: no `console.log` and no globals inside them',
        'A small console demo prints a table for a €84.50 bill, 12% tip and 3 people'
      ],
      starter: `function calculateTip(bill, percent) {
  // returns the tip, 2 decimals
}

function splitBill(bill, percent, people) {
  // returns { tip, total, perPerson }
}

function formatMoney(amount) {
  // returns a string like '$84.50'
}

console.log(splitBill(84.5, 12, 3));`,
      hints: [
        'Rounding up: `Math.ceil(value * 100) / 100`.',
        'Build `splitBill` from the smaller helpers instead of repeating maths.',
        'Validate every input at the top of each function.'
      ],
      stretch: [
        'Add an uneven split: some people pay more than others.',
        'Return the leftover cents separately so the totals reconcile exactly.',
        'Add a currency parameter and format with `Intl.NumberFormat`.'
      ]
    }
  },

  /* =========================== WEEK 4 =========================== */
  {
    number: 4,
    theme: 'Checkpoint',
    title: 'Arrays and Iteration',
    tagline: 'The methods that do 80% of real JavaScript work: map, filter, reduce and friends.',
    goals: [
      'Create, read, add to and copy arrays',
      'Transform data with `map`, `filter`, `find` and `reduce`',
      'Sort numbers correctly with a compare function',
      'Chain methods to turn raw data into a report'
    ],
    lessons: [
      {
        id: 'w4l1',
        title: 'Array basics',
        summary: 'Indexes, length, and the methods that change or copy.',
        minutes: 20,
        sections: [
          {
            h: 'An array is an ordered list',
            p: [
              'Arrays hold many values in order. Indexes start at 0. `length` is always one more than the last index.',
              'Read with `arr[i]`. Read the last item with `arr[arr.length - 1]` or `arr.at(-1)`.'
            ],
            code: `const tasks = ['buy milk', 'ship code', 'sleep'];

console.log(tasks[0]);          // buy milk
console.log(tasks.at(-1));      // sleep
console.log(tasks.length);      // 3`
          },
          {
            h: 'Mutating methods',
            p: [
              '`push`, `pop`, `shift`, `unshift`, `splice` and `sort` change the array. That is fine for lists you own, risky for data passed in from elsewhere.',
              'Choose the method by the end you need: `push`/`pop` at the end, `shift`/`unshift` at the start.'
            ],
            code: `const queue = ['a', 'b'];

queue.push('c');       // ['a', 'b', 'c']
queue.pop();           // ['a', 'b'] — removes 'c'
queue.unshift('z');    // ['z', 'a', 'b']
queue.shift();         // ['a', 'b'] — removes 'z'

const week = ['mon', 'tue', 'wed', 'thu'];
week.splice(1, 2, 'TUE');   // remove 2 from index 1, insert 'TUE'
console.log(week);          // ['mon', 'TUE', 'thu']`
          },
          {
            h: 'Non-mutating methods',
            p: [
              '`slice`, `concat`, spread, `includes` and `join` leave the original array alone. Prefer them when you pass arrays between functions.',
              '`slice(start, end)` stops before `end`. The second argument is exclusive.'
            ],
            code: `const letters = ['a', 'b', 'c', 'd'];

console.log(letters.slice(1, 3));    // ['b', 'c']
console.log(letters.includes('c'));  // true
console.log(letters.join('-'));      // a-b-c-d
console.log([...letters, 'e']);      // ['a','b','c','d','e']
console.log(letters);                // unchanged`
          },
          {
            h: 'Arrays of objects',
            p: [
              'Most real data is an array of objects: one record per row. Read them with dot notation after you find the right item.',
              'Always check that `find` returned something before you read a property from it.'
            ],
            code: `const people = [
  { id: 1, name: 'Ada', score: 92 },
  { id: 2, name: 'Linus', score: 78 }
];

const ada = people.find((p) => p.id === 1);
console.log(ada.name);            // Ada
console.log(people.find((p) => p.id === 9));  // undefined`
          }
        ],
        keyPoints: [
          'Arrays are zero-indexed.',
          '`slice(start, end)` does not include `end`.',
          'Spread copies the top level of an array.',
          '`find` can return `undefined` — check it.'
        ]
      },
      {
        id: 'w4l2',
        title: 'Transform with map and filter',
        summary: 'Change each item, and keep only the items that pass a test.',
        minutes: 22,
        sections: [
          {
            h: 'map returns a new array',
            p: [
              '`map` runs a function on every item and collects the results. The new array always has the same length.',
              'Use `map` to reshape data: objects to names, prices to formatted strings, numbers to squares.'
            ],
            code: `const prices = [10, 25, 4];

const withTax = prices.map((price) => price * 1.19);
console.log(withTax);                       // [11.9, 29.75, 4.76]

const users = [{ name: 'Ada' }, { name: 'Linus' }];
console.log(users.map((u) => u.name));      // ['Ada', 'Linus']`
          },
          {
            h: 'filter keeps a subset',
            p: [
              '`filter` keeps items where the callback returns a truthy value. The new array is shorter or equal in length.',
              'The callback should read like a rule: `isExpensive`, `isDone`, `hasStock`.'
            ],
            code: `const tasks = [
  { title: 'Write tests', done: true },
  { title: 'Fix header', done: false },
  { title: 'Deploy', done: false }
];

const open = tasks.filter((t) => !t.done);
console.log(open.length);   // 2`
          },
          {
            h: 'Chaining',
            p: [
              'Each method returns an array, so you can chain them. Read a chain from top to bottom as a pipeline: transform, then filter, then take a piece.',
              'Do not chain so much that a step becomes unclear. Split the chain and name the intermediate value.'
            ],
            code: `const orders = [
  { id: 'a1', total: 120, shipped: true },
  { id: 'a2', total: 40, shipped: false },
  { id: 'a3', total: 260, shipped: true }
];

const bigShippedIds = orders
  .filter((o) => o.shipped && o.total > 100)
  .map((o) => o.id);

console.log(bigShippedIds);   // ['a1', 'a3']`
          },
          {
            h: 'some, every and includes',
            p: [
              '`some` is true if at least one item passes. `every` is true only if all items pass.',
              '`every` on an empty array returns `true`. That follows the rules of logic, but it can surprise you.'
            ],
            code: `const scores = [88, 94, 71];

console.log(scores.some((s) => s > 90));    // true
console.log(scores.every((s) => s > 70));   // true
console.log([].every((s) => s > 90));       // true`
          }
        ],
        keyPoints: [
          '`map` keeps the length, `filter` does not.',
          'Both return new arrays; the original is untouched.',
          'Chains read best as short pipelines.',
          '`every` on an empty array is `true`.'
        ]
      },
      {
        id: 'w4l3',
        title: 'reduce, sort and group',
        summary: 'Fold a list into one value, order it correctly, and build summaries.',
        minutes: 24,
        sections: [
          {
            h: 'reduce folds to one value',
            p: [
              '`reduce(callback, initial)` walks the array and keeps an accumulator. The callback gets the accumulator and the current item.',
              'Always pass the initial value. Without it, reduce uses the first item, which breaks on empty arrays.'
            ],
            code: `const cart = [
  { name: 'Book', price: 18, qty: 2 },
  { name: 'Pen', price: 2, qty: 5 }
];

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log(total);   // 46`
          },
          {
            h: 'Grouping with reduce',
            p: [
              'A common task: turn a flat list into a summary object. Start with `{}` and add keys as you go.',
              'Use `(group[key] || 0) + 1` to count. In modern browsers `Object.groupBy` exists, but reduce works everywhere.'
            ],
            code: `const people = [
  { name: 'Ada', team: 'core' },
  { name: 'Linus', team: 'core' },
  { name: 'Grace', team: 'web' }
];

const byTeam = people.reduce((group, person) => {
  group[person.team] = (group[person.team] || 0) + 1;
  return group;
}, {});

console.log(byTeam);   // { core: 2, web: 1 }`
          },
          {
            h: 'Sorting numbers',
            p: [
              '`sort` without a compare function converts items to strings, so `[10, 9, 100].sort()` gives `[10, 100, 9]`. Pass a compare function.',
              '`sort` mutates. Copy with spread first when the original must stay in order.'
            ],
            code: `const nums = [10, 9, 100];

console.log(nums.sort());                  // [10, 100, 9] — wrong
console.log([...nums].sort((a, b) => a - b));  // [9, 10, 100]

const people = [
  { name: 'Ada', score: 92 },
  { name: 'Linus', score: 78 }
];
console.log(people.sort((a, b) => b.score - a.score)[0].name);  // Ada`
          },
          {
            h: 'find, findIndex and flat',
            p: [
              '`find` returns the first matching item, `findIndex` returns its position, and `filter` returns all matches.',
              '`flat` turns nested arrays into one level. `flatMap` maps and flattens in one step.'
            ],
            code: `const rows = [
  { id: 1, tags: ['js', 'web'] },
  { id: 2, tags: ['css'] }
];

const allTags = rows.flatMap((r) => r.tags);
console.log(allTags);   // ['js', 'web', 'css']
console.log(rows.findIndex((r) => r.id === 2));  // 1`
          }
        ],
        keyPoints: [
          'Always give `reduce` an initial value.',
          '`sort` needs `(a, b) => a - b` for numbers.',
          '`sort` mutates — copy first if needed.',
          '`flatMap` maps and flattens in one call.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What does `[1, 2, 3].map(n => n * 2)` return?',
        options: ['`[1, 2, 3]`', '`[2, 4, 6]`', '`6`', '`undefined`'],
        answer: 1,
        explain: '`map` builds a new array with the result of the callback for each item.'
      },
      {
        q: 'What does `[10, 9, 100].sort()` return?',
        options: ['`[9, 10, 100]`', '`[10, 100, 9]`', '`[100, 10, 9]`', 'It throws'],
        answer: 1,
        explain: 'Without a compare function `sort` compares strings: "10" < "100" < "9". Pass `(a, b) => a - b`.'
      },
      {
        q: 'Which method gives you a new array with only some items?',
        options: ['`map`', '`filter`', '`reduce`', '`forEach`'],
        answer: 1,
        explain: '`filter` keeps items whose callback is truthy. `map` keeps all items, `reduce` returns one value.'
      },
      {
        q: 'Why pass an initial value to `reduce`?',
        options: [
          'It runs faster',
          'Without it, an empty array throws and the first item is used as the start',
          'It sorts the array',
          'It is required by the browser'
        ],
        answer: 1,
        explain: '`reduce` without a start value uses the first item. On an empty array that throws `TypeError`.'
      }
    ],
    challenges: [
      {
        id: 'w4c1',
        title: 'Revenue report',
        brief: 'Write `revenueReport(orders)` that takes an array of `{ product, amount, refunded }` and returns `{ total, refunded, net, products }` where `products` is a sorted array of unique product names, and `net` is total minus refunded. Ignore refunded orders in `total`.',
        starter: `function revenueReport(orders) {
  // your code here
}`,
        hints: [
          'Two reduces: one for total, one for refunded.',
          'Unique names: `[...new Set(orders.map((o) => o.product))].sort()`.'
        ],
        tests: [
          { name: 'Sums non-refunded orders', code: "const r = revenueReport([{product:'A',amount:100,refunded:false},{product:'B',amount:50,refunded:false}]); expect(r.total).toBe(150);" },
          { name: 'Tracks refunded amount', code: "const r = revenueReport([{product:'A',amount:100,refunded:false},{product:'B',amount:40,refunded:true}]); expect(r.refunded).toBe(40); expect(r.total).toBe(100);" },
          { name: 'Net = total - refunded', code: "const r = revenueReport([{product:'A',amount:100,refunded:false},{product:'B',amount:40,refunded:true}]); expect(r.net).toBe(60);" },
          { name: 'Unique sorted product names', code: "const r = revenueReport([{product:'Zed',amount:1,refunded:false},{product:'Alpha',amount:1,refunded:false},{product:'Zed',amount:2,refunded:false}]); expect(r.products).toEqual(['Alpha','Zed']);" },
          { name: 'Empty input is safe', code: "const r = revenueReport([]); expect(r.total).toBe(0); expect(r.products).toEqual([]);" }
        ],
        solution: `function revenueReport(orders) {
  const total = orders
    .filter((o) => !o.refunded)
    .reduce((sum, o) => sum + o.amount, 0);

  const refunded = orders
    .filter((o) => o.refunded)
    .reduce((sum, o) => sum + o.amount, 0);

  return {
    total,
    refunded,
    net: total - refunded,
    products: [...new Set(orders.map((o) => o.product))].sort()
  };
}`
      },
      {
        id: 'w4c2',
        title: 'Top scorers',
        brief: 'Write `topScorers(players, count)` that returns the names of the `count` highest scorers, highest first. Return fewer names if there are fewer players. Ties keep the original order.',
        starter: `function topScorers(players, count) {
  // players: [{ name, score }]
}`,
        hints: [
          'Copy with spread before sorting, so you do not mutate the input.',
          '`sort((a, b) => b.score - a.score)` puts the highest first.',
          '`slice(0, count)` takes the top items.'
        ],
        tests: [
          { name: 'Sorts by score, highest first', code: "expect(topScorers([{name:'A',score:10},{name:'B',score:30},{name:'C',score:20}], 2)).toEqual(['B','C']);" },
          { name: 'Respects the count', code: "expect(topScorers([{name:'A',score:1},{name:'B',score:2},{name:'C',score:3}], 1)).toEqual(['C']);" },
          { name: 'Handles a short list', code: "expect(topScorers([{name:'A',score:1}], 5)).toEqual(['A']);" },
          { name: 'Does not mutate the input', code: "const input = [{name:'A',score:1},{name:'B',score:2}]; topScorers(input, 2); expect(input[0].name).toBe('A');" }
        ],
        solution: `function topScorers(players, count) {
  return [...players]
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((p) => p.name);
}`
      }
    ],
    project: {
      title: 'Checkpoint 1 · Expense Report Engine',
      brief: 'Turn a raw list of expenses into a report: totals per category, the biggest expense, a monthly summary and a formatted text table. This is your first portfolio-ready logic project.',
      hours: '5–6 hours',
      requirements: [
        'Data: an array of at least 12 expenses with `id`, `category`, `amount`, `date` and `note`',
        '`totalByCategory(expenses)` returns an object of category → total, using `reduce`',
        '`biggestExpense(expenses)` returns the full expense object',
        '`monthlySummary(expenses)` returns an array of `{ month: "2026-01", total }`, sorted by month',
        '`filterByRange(expenses, from, to)` returns expenses inside a date range, inclusive',
        '`formatReport(expenses)` returns a multi-line string with a title, one line per category and a grand total',
        'Money is always shown with 2 decimals and a currency symbol',
        'No function mutates its input — verify this by logging the array before and after',
        'Edge cases handled: empty array returns zeros and an empty report, never `NaN`'
      ],
      starter: `const expenses = [
  { id: 1, category: 'food', amount: 12.5, date: '2026-01-04', note: 'Lunch' },
  { id: 2, category: 'transport', amount: 3.2, date: '2026-01-04', note: 'Bus' },
  { id: 3, category: 'food', amount: 28, date: '2026-02-11', note: 'Groceries' }
  // add at least 9 more
];

function totalByCategory(expenses) {
  // reduce to { food: 40.5, transport: 3.2 }
}

function biggestExpense(expenses) {
  // return the expense object
}

function monthlySummary(expenses) {
  // [{ month: '2026-01', total: 15.7 }, ...]
}

function filterByRange(expenses, from, to) {
  // inclusive string comparison works for ISO dates
}

function formatReport(expenses) {
  // multi-line string
}

console.log(formatReport(expenses));`,
      hints: [
        'ISO dates like `2026-01-04` compare correctly with `<` and `>` as strings.',
        '`date.slice(0, 7)` gives the `YYYY-MM` month key.',
        'Build the report with an array of lines and `.join("\\n")`.'
      ],
      stretch: [
        'Add a percentage column per category.',
        'Add `topCategories(expenses, n)` using the sorted entries of your totals object.',
        'Write a second version where the data is fetched from a local JSON file — you will do this for real in week 8.'
      ]
    }
  }
]);
