/* Weeks 5–8 — DOM, events, objects/storage, async */
window.CURRICULUM = (window.CURRICULUM || []).concat([

  /* =========================== WEEK 5 =========================== */
  {
    number: 5,
    theme: 'Interfaces',
    title: 'The DOM',
    tagline: 'Read the page, change it, and build elements from your data.',
    goals: [
      'Select elements with `querySelector` and `querySelectorAll`',
      'Change text, classes and attributes safely',
      'Create elements and add them to the page',
      'Render a list from an array without breaking on empty data'
    ],
    lessons: [
      {
        id: 'w5l1',
        title: 'Selecting elements',
        summary: 'Find what you need on the page with CSS selectors.',
        minutes: 20,
        sections: [
          {
            h: 'The document object',
            p: [
              'The browser turns your HTML into a tree of objects called the DOM. `document` is the root. Every element is an object with properties and methods.',
              '`querySelector` returns the first match. `querySelectorAll` returns a `NodeList` of all matches. Both take a CSS selector.'
            ],
            code: `const title = document.querySelector('h1');\nconst cards = document.querySelectorAll('.card');\n\nconsole.log(title.textContent);\nconsole.log(cards.length);\n\ncards.forEach((card) => console.log(card.tagName));`
          },
          {
            h: 'Null is the normal failure',
            p: [
              'When no element matches, `querySelector` returns `null`. Reading a property of `null` throws `TypeError: Cannot read properties of null`.',
              'Check for `null` when the element may not exist. This is the most common beginner error in the browser.'
            ],
            code: `const missing = document.querySelector('#nope');\n\n// console.log(missing.textContent);   // TypeError\nif (missing) {\n  console.log(missing.textContent);\n}\nconsole.log(missing?.textContent ?? 'not on the page');`
          },
          {
            h: 'Reading and writing text',
            p: [
              '`textContent` reads or writes the text of an element. It treats the input as text, never as HTML. That is what you want for user data.',
              '`innerHTML` reads or writes HTML. It is fast for building markup from trusted strings, and dangerous with user input.'
            ],
            code: `const note = document.createElement('p');\nnote.textContent = '<strong>Hello</strong>';\nconsole.log(note.innerHTML);   // &lt;strong&gt;Hello&lt;/strong&gt;\n\nconst box = document.createElement('div');\nbox.innerHTML = '<em>Safe here, trusted string</em>';\nconsole.log(box.textContent);  // Safe here, trusted string`
          },
          {
            h: 'Classes, attributes and data',
            p: [
              '`classList` has `add`, `remove`, `toggle` and `contains`. Use it instead of editing `className` as a string.',
              '`dataset` reads `data-` attributes. `<li data-id="42">` gives `el.dataset.id === "42"`. Attributes are always strings.'
            ],
            code: `const button = document.createElement('button');\nbutton.textContent = 'Save';\nbutton.classList.add('btn', 'btn-primary');\nbutton.classList.toggle('is-busy', true);\nbutton.dataset.id = '42';\nbutton.setAttribute('aria-pressed', 'false');\n\nconsole.log(button.className);       // btn btn-primary is-busy\nconsole.log(button.dataset.id);      // 42\nconsole.log(button.classList.contains('btn-primary'));  // true`
          }
        ],
        keyPoints: [
          '`querySelector` takes any CSS selector; it returns `null` when nothing matches.',
          'Use `textContent` for user data, `innerHTML` only for trusted HTML.',
          '`classList` is the safe way to change classes.',
          '`dataset` values are strings, not numbers.'
        ]
      },
      {
        id: 'w5l2',
        title: 'Creating and updating elements',
        summary: 'Build nodes, add them once, and keep your render code simple.',
        minutes: 22,
        sections: [
          {
            h: 'Create, configure, append',
            p: [
              'The safe recipe is three steps: create the element, set its content and properties, then append it to a parent.',
              '`append` accepts several nodes and text at once. `appendChild` takes one node. Both add at the end.'
            ],
            code: `const list = document.createElement('ul');\n\n['Learn', 'Build', 'Ship'].forEach((label) => {\n  const li = document.createElement('li');\n  li.textContent = label;\n  list.append(li);\n});\n\nconsole.log(list.outerHTML);`
          },
          {
            h: 'Build off-screen, then attach',
            p: [
              'Every change to a node that is already on the page can cause the browser to recalculate layout. Build the whole tree first, then attach it once.',
              'A `DocumentFragment` is a light container. Append to it, then append the fragment to the page in one step.'
            ],
            code: `const fragment = document.createDocumentFragment();\n\nfor (let i = 1; i <= 3; i++) {\n  const row = document.createElement('p');\n  row.textContent = 'Row ' + i;\n  fragment.append(row);\n}\n\nconst host = document.createElement('div');\nhost.append(fragment);\nconsole.log(host.childElementCount);   // 3`
          },
          {
            h: 'The render pattern',
            p: [
              'Real apps keep data in one variable and redraw the view from it. When the data changes, render again. You never hunt for individual elements to patch.',
              'This pattern is the bridge to React and every other UI library. Learn it now with plain DOM calls.'
            ],
            code: `const state = { items: ['One', 'Two'], filter: '' };\n\nfunction render(root) {\n  const visible = state.items.filter((i) => i.includes(state.filter));\n  root.innerHTML = '';\n\n  if (visible.length === 0) {\n    const empty = document.createElement('p');\n    empty.textContent = 'Nothing to show';\n    root.append(empty);\n    return;\n  }\n\n  visible.forEach((text) => {\n    const p = document.createElement('p');\n    p.textContent = text;\n    root.append(p);\n  });\n}\n\nconst root = document.createElement('div');\nrender(root);\nconsole.log(root.childElementCount);   // 2`
          },
          {
            h: 'Remove and replace',
            p: [
              '`element.remove()` takes a node out of the page. `replaceChildren(...nodes)` clears a container and adds the new nodes in one call.',
              '`replaceChildren()` with no arguments empties an element. It is faster and clearer than `innerHTML = ""`.'
            ],
            code: `const box = document.createElement('div');\nbox.innerHTML = '<p>old</p><p>old</p>';\nbox.replaceChildren();\nconsole.log(box.childElementCount);   // 0`
          }
        ],
        keyPoints: [
          'Create → configure → append.',
          'Build off-screen, attach once.',
          'Render from state; do not patch elements by hand.',
          '`replaceChildren()` is the clean way to clear a container.'
        ]
      },
      {
        id: 'w5l3',
        title: 'Lists, empty states and safety',
        summary: 'Render an array of records, including the boring cases.',
        minutes: 22,
        sections: [
          {
            h: 'Every list needs three states',
            p: [
              'A list is loading, empty, or full. Beginners build only the full state, then the page looks broken when the data is empty.',
              'Decide the message for each state before you write the loop.'
            ],
            code: `function renderTasks(root, tasks) {\n  root.replaceChildren();\n\n  if (!tasks.length) {\n    const p = document.createElement('p');\n    p.className = 'empty';\n    p.textContent = 'No tasks yet. Add one above.';\n    root.append(p);\n    return;\n  }\n\n  tasks.forEach((task) => {\n    const row = document.createElement('article');\n    row.className = 'task';\n\n    const title = document.createElement('h3');\n    title.textContent = task.title;\n\n    const meta = document.createElement('p');\n    meta.textContent = task.done ? 'Done' : 'Open';\n\n    row.append(title, meta);\n    root.append(row);\n  });\n}\n\nconst root = document.createElement('div');\nrenderTasks(root, []);\nconsole.log(root.textContent);   // No tasks yet. Add one above.`
          },
          {
            h: 'Templates without the risk',
            p: [
              'Template literals plus `innerHTML` are fine when every value is text you control. When a value comes from a user, escape it first.',
              'The rule: build markup with a template, insert data only after escaping `<`, `>`, `&` and quotes.'
            ],
            code: `function escapeHtml(value) {\n  return String(value)\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/"/g, '&quot;');\n}\n\nconst name = '<img src=x onerror=alert(1)>';\nconst card = document.createElement('div');\ncard.innerHTML = '<p>' + escapeHtml(name) + '</p>';\nconsole.log(card.querySelector('img'));   // null — no element was created`
          },
          {
            h: 'Event delegation',
            p: [
              'When you render many rows, one listener on the container is better than one listener per row. The event bubbles up from the row to the container.',
              'Read the target, walk up to the row with `closest`, then read `dataset.id` to know which record was clicked.'
            ],
            code: `const host = document.createElement('div');\nhost.innerHTML = '<button data-id="1">A</button><button data-id="2">B</button>';\n\nhost.addEventListener('click', (event) => {\n  const btn = event.target.closest('button');\n  if (!btn) return;\n  console.log('clicked', btn.dataset.id);\n});\n\nhost.querySelector('button').click();   // clicked 1`
          }
        ],
        keyPoints: [
          'Handle loading, empty and full states.',
          'Escape user text before it goes into `innerHTML`.',
          'One delegated listener beats many row listeners.',
          '`closest()` finds the ancestor that holds the id.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What does `document.querySelector(".card")` return when there is no match?',
        options: ['An empty element', '`undefined`', '`null`', 'It throws an error'],
        answer: 2,
        explain: 'It returns `null`. Reading a property from `null` throws a `TypeError`, so check first.'
      },
      {
        q: 'Which is the safest way to put untrusted text on the page?',
        options: [
          '`el.innerHTML = text`',
          '`el.textContent = text`',
          '`el.outerHTML = text`',
          '`document.write(text)`'
        ],
        answer: 1,
        explain: '`textContent` treats the value as plain text. HTML in it is shown, not parsed.'
      },
      {
        q: 'Why build a `DocumentFragment` before appending to the page?',
        options: [
          'Fragments can hold more elements',
          'It avoids repeated layout work for each node',
          'It is the only way to create elements',
          'It removes the need for a container'
        ],
        answer: 1,
        explain: 'The fragment stays off-screen. You attach the whole tree once instead of touching the live page for every node.'
      },
      {
        q: 'In event delegation, how do you find the row that was clicked?',
        options: [
          '`event.target` is always the row',
          '`event.target.closest("[data-id]")`',
          '`document.querySelector("row")`',
          '`event.row`'
        ],
        answer: 1,
        explain: '`event.target` may be a child element such as an icon. `closest()` walks up to the element that holds the data.'
      }
    ],
    challenges: [
      {
        id: 'w5c1',
        title: 'Render a list',
        brief: 'Write `renderList(container, items)`. Clear the container, then add one `<li class="item">` per item with the item text inside. If `items` is empty, add one `<p class="empty">` with the text `Nothing here`.',
        starter: `function renderList(container, items) {\n  // container is an empty <ul>\n}`,
        hints: [
          '`container.replaceChildren()` clears it.',
          'Create with `document.createElement("li")` and set `className` and `textContent`.',
          'Return early in the empty case.'
        ],
        tests: [
          { name: 'Adds one li per item', code: "const ul = document.createElement('ul'); renderList(ul, ['a', 'b', 'c']); expect(ul.children.length).toBe(3);" },
          { name: 'Uses the li.item class', code: "const ul = document.createElement('ul'); renderList(ul, ['a']); expect(ul.querySelectorAll('li.item').length).toBe(1);" },
          { name: 'Puts the text in the item', code: "const ul = document.createElement('ul'); renderList(ul, ['Write tests']); expect(ul.querySelector('li').textContent).toBe('Write tests');" },
          { name: 'Empty input shows a message', code: "const ul = document.createElement('ul'); renderList(ul, []); expect(ul.querySelector('p.empty').textContent).toBe('Nothing here');" },
          { name: 'Clears old content first', code: "const ul = document.createElement('ul'); ul.innerHTML = '<li>old</li>'; renderList(ul, ['new']); expect(ul.querySelectorAll('li').length).toBe(1);" }
        ],
        solution: `function renderList(container, items) {\n  container.replaceChildren();\n\n  if (!items.length) {\n    const empty = document.createElement('p');\n    empty.className = 'empty';\n    empty.textContent = 'Nothing here';\n    container.append(empty);\n    return;\n  }\n\n  items.forEach((item) => {\n    const li = document.createElement('li');\n    li.className = 'item';\n    li.textContent = item;\n    container.append(li);\n  });\n}`
      },
      {
        id: 'w5c2',
        title: 'Status badge',
        brief: 'Write `setStatus(element, isActive)`. When active: add the class `is-active`, remove `is-idle`, and set `data-state` to `active`. When not active: do the reverse. It must be safe to call twice with the same value.',
        starter: `function setStatus(element, isActive) {\n  // toggle classes and data-state\n}`,
        hints: [
          '`element.classList.toggle(name, force)` takes a second boolean argument.',
          '`element.dataset.state = "active"` sets `data-state`.'
        ],
        tests: [
          { name: 'Active sets the class and state', code: "const el = document.createElement('div'); setStatus(el, true); expect(el.classList.contains('is-active')).toBe(true); expect(el.dataset.state).toBe('active');" },
          { name: 'Inactive removes it again', code: "const el = document.createElement('div'); setStatus(el, true); setStatus(el, false); expect(el.classList.contains('is-active')).toBe(false); expect(el.classList.contains('is-idle')).toBe(true); expect(el.dataset.state).toBe('idle');" },
          { name: 'Calling twice is safe', code: "const el = document.createElement('div'); setStatus(el, true); setStatus(el, true); expect(el.className.trim()).toBe('is-active');" }
        ],
        solution: `function setStatus(element, isActive) {\n  element.classList.toggle('is-active', isActive);\n  element.classList.toggle('is-idle', !isActive);\n  element.dataset.state = isActive ? 'active' : 'idle';\n}`
      }
    ],
    project: {
      title: 'Interactive Quiz Page',
      brief: 'Build a one-page quiz with real DOM rendering: question counter, answer buttons, instant feedback, score and a restart button. No frameworks, no innerHTML for question text.',
      hours: '4–5 hours',
      requirements: [
        'A `questions` array with at least 5 items, each with `text`, `options` and `answerIndex`',
        '`renderQuestion()` builds the current question from data with `createElement`',
        'Clicking an option marks it correct or wrong, shows the right answer and disables the other options',
        'A progress line shows "Question 2 of 5" and the score',
        'The last question shows a result screen with a score and a "Play again" button that resets the state',
        'State lives in one object (`index`, `score`, `answered`) — no global counters',
        'The page works with an empty or single-question quiz without crashing',
        'Keyboard: `Tab` reaches every option and `Enter` selects it'
      ],
      starter: `const questions = [\n  {\n    text: 'Which keyword declares a block-scoped constant?',\n    options: ['var', 'let', 'const', 'static'],\n    answerIndex: 2\n  }\n  // add at least 4 more\n];\n\nconst state = { index: 0, score: 0, answered: false };\n\nfunction renderQuestion() {\n  // clear the container and build the question\n}\n\nfunction handleAnswer(chosenIndex) {\n  // score it, show feedback, then offer Next\n}\n\nfunction renderResult() {\n  // show the final score and a restart button\n}\n\nrenderQuestion();`,
      hints: [
        'Keep one `container` element in the HTML (for example `<main id="quiz">`) and clear it on every render.',
        'Use `disabled = true` on option buttons after an answer.',
        'Read `state` at the top of each render function and never store DOM values in state.'
      ],
      stretch: [
        'Shuffle the questions with a Fisher-Yates shuffle on page load.',
        'Add a 15-second timer per question with `setInterval`, and stop the timer on answer.',
        'Add a review list at the end showing each question and whether the answer was right.'
      ]
    }
  },

  /* =========================== WEEK 6 =========================== */
  {
    number: 6,
    theme: 'Interaction',
    title: 'Events and Forms',
    tagline: 'React to clicks and keys, read form input, and validate before you save.',
    goals: [
      'Attach listeners with `addEventListener`',
      'Explain bubbling and use event delegation',
      'Read inputs and prevent the default form submit',
      'Validate input and show clear error messages'
    ],
    lessons: [
      {
        id: 'w6l1',
        title: 'Listening to events',
        summary: 'Clicks, keys, input and the event object.',
        minutes: 20,
        sections: [
          {
            h: 'One listener, one handler',
            p: [
              '`addEventListener(type, handler)` runs the handler when the event happens. The handler receives an event object.',
              'Use `addEventListener` instead of the `onclick` attribute. You can add several listeners, and each one can be removed.'
            ],
            code: `const button = document.createElement('button');\nbutton.textContent = 'Click me';\n\nbutton.addEventListener('click', (event) => {\n  console.log('clicked', event.target.textContent);\n  button.textContent = 'Clicked!';\n});\n\nbutton.click();\nconsole.log(button.textContent);   // Clicked!`
          },
          {
            h: 'Reading a key event',
            p: [
              'Keyboard events give you `event.key`. Use it for real behaviour and `event.code` for physical key position (useful for games).',
              'Check `event.key === "Enter"` before you act. Do not use `keyCode`, which is deprecated.'
            ],
            code: `const input = document.createElement('input');\n\ninput.addEventListener('keydown', (event) => {\n  if (event.key === 'Enter') console.log('submitted:', input.value);\n  console.log('key:', event.key);\n});\n\ninput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));`
          },
          {
            h: 'The event object',
            p: [
              '`event.target` is the element that fired the event. `event.currentTarget` is the element whose listener is running — often the container.',
              '`event.preventDefault()` stops the browser default. `event.stopPropagation()` stops the event from bubbling further. Use the second one rarely.'
            ],
            code: `const link = document.createElement('a');\nlink.href = 'https://example.com';\nlink.textContent = 'Docs';\n\nlink.addEventListener('click', (event) => {\n  event.preventDefault();\n  console.log('Navigation blocked');\n});\n\nlink.click();   // Navigation blocked`
          },
          {
            h: 'Remove a listener',
            p: [
              'Pass the same function reference to `removeEventListener`. An inline arrow cannot be removed, because it is a new function each time.',
              'Always remove listeners on elements you are about to delete, when the listener holds heavy data.'
            ],
            code: `function handleClick() {\n  console.log('once');\n  document.body.removeEventListener('click', handleClick);\n}\n\ndocument.body.addEventListener('click', handleClick);\ndocument.body.click();   // once\ndocument.body.click();   // nothing`
          }
        ],
        keyPoints: [
          'Use `addEventListener`, not inline `onclick`.',
          '`event.key` for keys, `event.target` for the element.',
          '`preventDefault()` stops browser default behaviour.',
          'Remove a listener with the same function reference.'
        ]
      },
      {
        id: 'w6l2',
        title: 'Forms and validation',
        summary: 'Get the values out, check them, and tell the user what is wrong.',
        minutes: 24,
        sections: [
          {
            h: 'Stop the page reload',
            p: [
              'A form submit reloads the page by default. Call `event.preventDefault()` in the submit handler, then handle the data yourself.',
              'Read values from the form elements, not from the DOM at large. `new FormData(form)` gathers all named fields at once.'
            ],
            code: `const form = document.createElement('form');\nform.innerHTML = '<input name="email"><button type="submit">Send</button>';\n\nform.addEventListener('submit', (event) => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log('email:', data.get('email'));\n});\n\nform.querySelector('input').value = 'ada@example.com';\nform.dispatchEvent(new Event('submit', { cancelable: true }));`
          },
          {
            h: 'Validate at the edge',
            p: [
              'Validation belongs in a function that returns an object of errors. That function is pure, so you can test it without a browser.',
              'Return `{}` when the input is valid. This makes `Object.keys(errors).length === 0` the single success test.'
            ],
            code: `function validateSignup({ email, password }) {\n  const errors = {};\n\n  if (!email || !email.includes('@')) errors.email = 'Enter a valid email';\n  if (!password || password.length < 8) errors.password = 'Use at least 8 characters';\n\n  return errors;\n}\n\nconsole.log(validateSignup({ email: 'ada@mail.com', password: 'supersecret' })); // {}\nconsole.log(validateSignup({ email: 'nope', password: 'short' }));`
          },
          {
            h: 'Show errors where the user looks',
            p: [
              'Put the message next to the field it belongs to, keep the typed value, and move focus to the first invalid field.',
              'Use `aria-invalid` and `aria-describedby` so screen readers announce the error too.'
            ],
            code: `function showErrors(form, errors) {\n  form.querySelectorAll('.error').forEach((el) => el.remove());\n\n  Object.entries(errors).forEach(([name, message]) => {\n    const input = form.elements[name];\n    if (!input) return;\n    input.setAttribute('aria-invalid', 'true');\n\n    const msg = document.createElement('p');\n    msg.className = 'error';\n    msg.textContent = message;\n    input.after(msg);\n  });\n}`
          },
          {
            h: 'Debounce expensive input',
            p: [
              'An `input` event fires on every keystroke. For live search or a network call, wait until typing pauses.',
              '`debounce` returns a new function that runs only after `delay` ms of quiet.'
            ],
            code: `function debounce(fn, delay = 300) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\n\nconst search = debounce((term) => console.log('searching', term), 300);\nsearch('j');\nsearch('ja');\nsearch('jav');   // only this one runs, 300ms later`
          }
        ],
        keyPoints: [
          '`preventDefault()` on submit stops the reload.',
          '`new FormData(form)` reads every named field.',
          'A validator returns an errors object; `{}` means valid.',
          'Debounce keystroke-driven work.'
        ]
      },
      {
        id: 'w6l3',
        title: 'Event delegation in practice',
        summary: 'One listener for a list that changes all the time.',
        minutes: 16,
        sections: [
          {
            h: 'Why delegate',
            p: [
              'Rows are created and removed constantly. A listener on each row must be added and removed with it — easy to leak or forget.',
              'Put one listener on the list container. It survives every re-render, because the container is never replaced.'
            ],
            code: `const list = document.createElement('ul');\nlist.dataset.role = 'todo-list';\nlist.addEventListener('click', (event) => {\n  const btn = event.target.closest('[data-action]');\n  if (!btn) return;\n  console.log(btn.dataset.action, btn.closest('li').dataset.id);\n});\n\nlist.innerHTML = '<li data-id="7"><button data-action="delete">x</button></li>';\nlist.querySelector('button').click();   // delete 7`
          },
          {
            h: 'Actions in the markup',
            p: [
              'A `data-action` attribute turns any element into a command. One handler reads the action name and calls the matching function.',
              'This keeps the markup declarative and the JavaScript in one place.'
            ],
            code: `const handlers = {\n  delete: (row) => console.log('delete', row.id),\n  toggle: (row) => console.log('toggle', row.id)\n};\n\nfunction onClick(event) {\n  const el = event.target.closest('[data-action]');\n  if (!el) return;\n  const row = el.closest('[data-id]');\n  handlers[el.dataset.action]?.(row.dataset);\n}\n\nconsole.log(typeof handlers.delete);   // function`
          },
          {
            h: 'Keyboard access',
            p: [
              'A `div` with a click listener is not a button. Screen readers do not announce it, and keyboard users cannot reach it.',
              'Use a real `<button>` for actions, or add `tabindex="0"`, `role="button"` and a keydown handler for Enter and Space.'
            ],
            code: `const fakeButton = document.createElement('div');\nfakeButton.setAttribute('role', 'button');\nfakeButton.setAttribute('tabindex', '0');\nfakeButton.textContent = 'Toggle';\n\nfakeButton.addEventListener('keydown', (event) => {\n  if (event.key === 'Enter' || event.key === ' ') {\n    event.preventDefault();\n    console.log('activated');\n  }\n});\n\nfakeButton.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));`
          }
        ],
        keyPoints: [
          'One container listener survives re-renders.',
          '`data-action` plus `closest()` routes clicks.',
          'Use real buttons when you can.',
          'Every mouse action needs a keyboard path.'
        ]
      }
    ],
    quiz: [
      {
        q: 'Which call stops a form from reloading the page?',
        options: ['`event.stopPropagation()`', '`event.preventDefault()`', '`return false` in the handler', '`form.reset()`'],
        answer: 1,
        explain: '`preventDefault()` cancels the browser default action, which for a submit is the page reload.'
      },
      {
        q: 'What is `event.target` in a delegated click handler?',
        options: [
          'Always the container',
          'The element the user actually clicked',
          'The window object',
          'The last clicked element in the document'
        ],
        answer: 1,
        explain: '`target` is the deepest element that received the event. Use `closest()` to find the row or button that matters.'
      },
      {
        q: 'Why is a validator that returns an errors object easy to test?',
        options: [
          'It updates the DOM',
          'It is pure, so you call it with data and compare the result',
          'It throws on every error',
          'It uses a class'
        ],
        answer: 1,
        explain: 'No DOM and no globals means the test needs only an input and an expected output.'
      },
      {
        q: 'A `div` with only a click listener fails which users?',
        options: ['Mouse users', 'Keyboard and screen reader users', 'Mobile users', 'No one'],
        answer: 1,
        explain: 'A div is not focusable and has no button semantics. Use `<button>` or add role and tabindex plus key handling.'
      }
    ],
    challenges: [
      {
        id: 'w6c1',
        title: 'Signup validator',
        brief: 'Write `validateSignup({ email, password })` that returns an object of errors. Rules: `email` must contain `@` and a dot after it; `password` must be at least 8 characters and contain a number. Return `{}` when both are valid. Use the keys `email` and `password`.',
        starter: `function validateSignup(input) {\n  const errors = {};\n  // your code here\n  return errors;\n}`,
        hints: [
          '`email.indexOf("@")` and `email.lastIndexOf(".")` let you check the order.',
          '`/\\d/.test(password)` checks for a digit.',
          'Never return `undefined` — always return the object.'
        ],
        tests: [
          { name: 'Valid input gives no errors', code: "expect(validateSignup({ email: 'ada@mail.com', password: 'secret123' })).toEqual({});" },
          { name: 'Email without an at-sign fails', code: "expect(validateSignup({ email: 'adamail.com', password: 'secret123' })).toEqual({ email: 'Enter a valid email' });" },
          { name: 'Email without a dot after the at-sign fails', code: "expect(validateSignup({ email: 'ada@mail', password: 'secret123' })).toEqual({ email: 'Enter a valid email' });" },
          { name: 'Short password fails', code: "expect(validateSignup({ email: 'ada@mail.com', password: 'abc' })).toEqual({ password: 'Use at least 8 characters' });" },
          { name: 'Password without a number fails', code: "expect(validateSignup({ email: 'ada@mail.com', password: 'abcdefghi' })).toEqual({ password: 'Add at least one number' });" },
          { name: 'Both errors at once', code: "const e = validateSignup({ email: 'bad', password: 'short' }); expect(Object.keys(e).sort()).toEqual(['email', 'password']);" },
          { name: 'Missing input is handled', code: "const e = validateSignup({}); expect(typeof e).toBe('object'); expect(e.email).toBe('Enter a valid email');" }
        ],
        solution: `function validateSignup(input) {\n  const errors = {};\n  const email = input.email || '';\n  const password = input.password || '';\n\n  const at = email.indexOf('@');\n  if (at < 1 || email.lastIndexOf('.') < at + 2) {\n    errors.email = 'Enter a valid email';\n  }\n\n  if (password.length < 8) {\n    errors.password = 'Use at least 8 characters';\n  } else if (!/\\d/.test(password)) {\n    errors.password = 'Add at least one number';\n  }\n\n  return errors;\n}`
      },
      {
        id: 'w6c2',
        title: 'Click counter',
        brief: 'Write `makeClickCounter(button)`. It must set the button text to `0`, then add 1 to the text on every click. Do not keep the count in a global variable.',
        starter: `function makeClickCounter(button) {\n  // your code here\n}`,
        hints: [
          'Declare `let count = 0` inside the function. The listener closes over it.',
          'Convert the text with `Number(button.textContent)` or keep `count` and render it.'
        ],
        tests: [
          { name: 'Starts at zero', code: "const b = document.createElement('button'); makeClickCounter(b); expect(b.textContent).toBe('0');" },
          { name: 'Counts clicks', code: "const b = document.createElement('button'); makeClickCounter(b); b.click(); b.click(); b.click(); expect(b.textContent).toBe('3');" },
          { name: 'Two buttons count separately', code: "const a = document.createElement('button'); const c = document.createElement('button'); makeClickCounter(a); makeClickCounter(c); a.click(); expect(a.textContent).toBe('1'); expect(c.textContent).toBe('0');" }
        ],
        solution: `function makeClickCounter(button) {\n  let count = 0;\n  button.textContent = '0';\n\n  button.addEventListener('click', () => {\n    count += 1;\n    button.textContent = String(count);\n  });\n}`
      }
    ],
    project: {
      title: 'Budget Tracker',
      brief: 'Build a small app: add an expense with a name, amount and category, validate the form, list the expenses, show a running total, and delete items. All state in one object.',
      hours: '5–6 hours',
      requirements: [
        'A form with name, amount and category fields and a submit button',
        '`preventDefault()` on submit; no page reloads',
        'Validation: name is required, amount must be a number greater than 0, category must be selected',
        'Errors appear next to the field and clear when the user fixes the input',
        'Expenses render as a list with name, formatted amount and category',
        'A total is shown and updates on add and delete',
        'Delete uses event delegation with `data-id`',
        'Empty state: "No expenses yet" with a hint to add one',
        'All state lives in one object with a `render()` function'
      ],
      starter: `const state = {\n  expenses: [],\n  nextId: 1,\n  filter: 'all'\n};\n\nfunction addExpense(input) {\n  // validate, then push a new expense and render\n}\n\nfunction removeExpense(id) {\n  // filter it out and render\n}\n\nfunction total() {\n  // sum the amounts\n}\n\nfunction render() {\n  // draw the list and the total from state\n}\n\nrender();`,
      hints: [
        'Keep the amount in cents (integers) to avoid floating point errors, then format on display.',
        'A `category` select gives you a fixed set of options and easier validation.',
        'Render the whole list again after every change; do not patch single rows.'
      ],
      stretch: [
        'Add category filter buttons that re-render the list.',
        'Add a monthly chart with plain CSS bars.',
        'Persist to localStorage — you will learn the pattern in week 7.'
      ]
    }
  },

  /* =========================== WEEK 7 =========================== */
  {
    number: 7,
    theme: 'Data',
    title: 'Objects, Classes and Storage',
    tagline: 'Model your data, group behaviour with classes, and keep data after a reload.',
    goals: [
      'Read and update object properties without mutating shared data',
      'Use `this`, classes and private fields correctly',
      'Convert data to JSON and back',
      'Save and load state with localStorage'
    ],
    lessons: [
      {
        id: 'w7l1',
        title: 'Objects and this',
        summary: 'Records, methods, and the binding rule you must know.',
        minutes: 22,
        sections: [
          {
            h: 'Objects group related data',
            p: [
              'An object holds key–value pairs. Use it for one record: a user, an order, a settings block.',
              'Read with dots, or with brackets when the key is in a variable. `in` checks for a key, `Object.keys` lists them.'
            ],
            code: `const user = { id: 1, name: 'Ada', roles: ['admin'] };\n\nconsole.log(user.name);\nconsole.log(user['name']);\nconsole.log('roles' in user);\nconsole.log(Object.keys(user));\n\nconst key = 'name';\nconsole.log(user[key]);`
          },
          {
            h: 'Update without mutating',
            p: [
              'Spread copies the top level. Change the copy, not the original. This keeps old state intact for comparisons and undo.',
              'This is the same rule as arrays, and it is what makes a render function reliable.'
            ],
            code: `const settings = { theme: 'light', fontSize: 14 };\n\nconst bigger = { ...settings, fontSize: 18 };\nconsole.log(settings.fontSize);   // 14\nconsole.log(bigger.fontSize);     // 18\n\nconst fixed = { ...settings, nested: { a: 1 } };\nfixed.nested.a = 2;   // deep object is still shared — be careful`
          },
          {
            h: 'What this means',
            p: [
              'In a method called as `obj.method()`, `this` is `obj`. In a plain function call, `this` is `undefined` in strict mode.',
              'Passing a method as a callback loses `this`. Bind it, wrap it in an arrow, or use a class field arrow.'
            ],
            code: `const counter = {\n  count: 0,\n  increment() {\n    this.count += 1;\n    return this.count;\n  }\n};\n\nconsole.log(counter.increment());   // 1\n\nconst loose = counter.increment;\n// loose();   // TypeError: Cannot read properties of undefined\n\nconst safe = counter.increment.bind(counter);\nconsole.log(safe());   // 2`
          },
          {
            h: 'Destructuring and defaults',
            p: [
              'Destructuring pulls fields into local names. Defaults apply when the field is `undefined`.',
              'Destructure in function parameters to document exactly what a function needs.'
            ],
            code: `const order = { id: 'A1', total: 42, customer: { name: 'Ada' } };\n\nconst { id, total, customer: { name } } = order;\nconsole.log(id, total, name);   // A1 42 Ada\n\nfunction label({ name, size = 'M' }) {\n  return name + ' (' + size + ')';\n}\nconsole.log(label({ name: 'Hoodie' }));   // Hoodie (M)`
          }
        ],
        keyPoints: [
          'Spread copies one level only.',
          '`this` comes from how a function is called.',
          'A detached method loses `this`.',
          'Destructure parameters to show the shape you need.'
        ]
      },
      {
        id: 'w7l2',
        title: 'Classes and private fields',
        summary: 'A template for objects with behaviour and invariants.',
        minutes: 22,
        sections: [
          {
            h: 'A class is a factory with a contract',
            p: [
              '`class` defines a constructor and methods. `new` creates an instance. Methods live on the prototype, so every instance shares them.',
              'Reach for a class when the data has rules that must always hold: a balance cannot go negative, a date must be valid.'
            ],
            code: `class Expense {\n  constructor({ id, name, cents }) {\n    if (!name) throw new Error('name is required');\n    if (!Number.isInteger(cents) || cents <= 0) throw new Error('cents must be a positive integer');\n\n    this.id = id;\n    this.name = name;\n    this.cents = cents;\n  }\n\n  get amount() {\n    return this.cents / 100;\n  }\n\n  format() {\n    return this.name + ': $' + this.amount.toFixed(2);\n  }\n}\n\nconst lunch = new Expense({ id: 1, name: 'Lunch', cents: 1250 });\nconsole.log(lunch.format());   // Lunch: $12.50`
          },
          {
            h: 'Private fields',
            p: [
              'A field that starts with `#` is truly private. Code outside the class cannot read or write it.',
              'This is how you protect an invariant: all changes go through methods that check the rules.'
            ],
            code: `class Counter {\n  #count = 0;\n\n  increment(by = 1) {\n    if (by < 0) throw new Error('Step must be positive');\n    this.#count += by;\n    return this.#count;\n  }\n\n  get value() {\n    return this.#count;\n  }\n}\n\nconst c = new Counter();\nc.increment(5);\nconsole.log(c.value);   // 5\nconsole.log(c.#count);  // SyntaxError outside the class`
          },
          {
            h: 'Inheritance, used sparingly',
            p: [
              '`extends` lets one class build on another. `super()` calls the parent constructor.',
              'Inheritance is a strong link. Prefer composition (an object holds another object) unless the "is a" relationship is real.'
            ],
            code: `class Vehicle {\n  constructor(wheels) { this.wheels = wheels; }\n  describe() { return 'Vehicle with ' + this.wheels + ' wheels'; }\n}\n\nclass Bike extends Vehicle {\n  constructor() {\n    super(2);\n    this.type = 'bike';\n  }\n  describe() { return 'Bike: ' + super.describe(); }\n}\n\nconsole.log(new Bike().describe());   // Bike: Vehicle with 2 wheels`
          },
          {
            h: 'Class or plain function?',
            p: [
              'If you have one instance of state and a set of functions, a plain module of functions is simpler.',
              'If you create many records with rules, or you need several independent instances, a class is a good fit. Both are fine. Pick the smaller tool.'
            ],
            code: `// Module style: one shared state\nconst store = {\n  items: [],\n  add(item) { this.items.push(item); return this.items.length; }\n};\n\n// Class style: many records\nclass Tag {\n  constructor(name) { this.name = name.trim().toLowerCase(); }\n  toString() { return '#' + this.name; }\n}\nconsole.log(String(new Tag('  JS ')));   // #js`
          }
        ],
        keyPoints: [
          'Classes enforce invariants in the constructor.',
          '`#private` fields cannot be touched from outside.',
          'Use `super()` before `this` in a subclass.',
          'Prefer composition unless inheritance is a true "is a".'
        ]
      },
      {
        id: 'w7l3',
        title: 'JSON, storage and modules',
        summary: 'Save data, load it back, and split code into files.',
        minutes: 24,
        sections: [
          {
            h: 'JSON is text',
            p: [
              '`JSON.stringify` turns a value into a string. `JSON.parse` turns a string back into a value.',
              'JSON has no functions, no `undefined` and no Dates. A Date becomes an ISO string, so convert it back when you read it.'
            ],
            code: `const user = { name: 'Ada', roles: ['admin'], joined: new Date('2026-01-01') };\nconst text = JSON.stringify(user);\nconsole.log(text);\n\nconst back = JSON.parse(text);\nconsole.log(typeof back.joined);          // string\nconsole.log(new Date(back.joined).getFullYear());  // 2026`
          },
          {
            h: 'localStorage',
            p: [
              '`localStorage` stores strings per origin, with no expiry. It is synchronous and limited to about 5 MB.',
              'Wrap it: save with `JSON.stringify`, load with a `try/catch`, and always return a valid default. Never trust stored data.'
            ],
            code: `function saveState(key, value) {\n  try {\n    localStorage.setItem(key, JSON.stringify(value));\n    return true;\n  } catch (err) {\n    return false;   // quota or private mode\n  }\n}\n\nfunction loadState(key, fallback) {\n  try {\n    const raw = localStorage.getItem(key);\n    return raw ? JSON.parse(raw) : fallback;\n  } catch (err) {\n    return fallback;\n  }\n}\n\nsaveState('demo', { count: 3 });\nconsole.log(loadState('demo', {}));`
          },
          {
            h: 'Version your stored data',
            p: [
              'Your data shape will change. Store a version number with it, and write a migration when you bump it.',
              'Without a version, old saved data crashes new code — and the user sees a blank page.'
            ],
            code: `const KEY = 'app.v1';\n\nfunction persist(state) {\n  localStorage.setItem(KEY, JSON.stringify({ version: 1, state }));\n}\n\nfunction restore() {\n  const raw = localStorage.getItem(KEY);\n  if (!raw) return null;\n  try {\n    const parsed = JSON.parse(raw);\n    if (parsed.version !== 1) return null;\n    return parsed.state;\n  } catch (err) {\n    return null;\n  }\n}`
          },
          {
            h: 'Modules',
            p: [
              'Split code into files with `export` and `import`. A module has its own scope, so you stop leaking globals.',
              'The HTML script tag needs `type="module"`. Modules load deferred and are always in strict mode.'
            ],
            code: `<script type="module" src="app.js"></script>\n\n// storage.js\nexport function load(key, fallback) { /* ... */ }\n\n// app.js\nimport { load } from './storage.js';\nconst state = load('app.v1', { items: [] });`
          }
        ],
        keyPoints: [
          'JSON is text; Dates come back as strings.',
          'Wrap localStorage calls and always pass a fallback.',
          'Store a version with saved data.',
          '`type="module"` gives each file its own scope.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What does `JSON.parse` do with invalid JSON?',
        options: ['Returns `null`', 'Returns `{}`', 'Throws an error', 'Returns the original string'],
        answer: 2,
        explain: 'It throws a `SyntaxError`. Always wrap parsing of stored or fetched data in `try/catch`.'
      },
      {
        q: 'In `obj.method()`, what is `this`?',
        options: ['`window`', '`obj`', 'The method function', '`undefined`'],
        answer: 1,
        explain: 'The object before the dot becomes `this`. Store the method in a variable and call it plainly and `this` is lost.'
      },
      {
        q: 'Why spread-copy before changing an object?',
        options: [
          'It is faster',
          'The original stays unchanged, which makes state predictable',
          'It deep-copies nested objects',
          'JSON requires it'
        ],
        answer: 1,
        explain: 'Spread makes a shallow copy. The original is untouched, so you can compare old and new state. Nested objects are still shared.'
      },
      {
        q: 'What can `localStorage` store?',
        options: ['Any JavaScript value', 'Only strings', 'Only JSON objects', 'Only numbers'],
        answer: 1,
        explain: 'Both key and value are strings, usually produced with `JSON.stringify` and read back with `JSON.parse`.'
      }
    ],
    challenges: [
      {
        id: 'w7c1',
        title: 'Bank account class',
        brief: 'Write a class `Account` with a constructor `new Account(owner, start = 0)`. It needs `deposit(amount)`, `withdraw(amount)` and a getter `balance`. Reject a deposit or withdrawal that is not a positive number by throwing an `Error`. Reject a withdrawal larger than the balance. The balance must be private.',
        starter: `class Account {\n  constructor(owner, start = 0) {\n    // your code here\n  }\n  // deposit, withdraw, balance\n}`,
        hints: [
          'Use `#balance` for the private field.',
          'A getter is written as `get balance() { return this.#balance; }`.',
          'Throw `new Error("...")` for each invalid case.'
        ],
        tests: [
          { name: 'Starts with the opening balance', code: "const a = new Account('Ada', 100); expect(a.balance).toBe(100);" },
          { name: 'Deposit increases the balance', code: "const a = new Account('Ada'); a.deposit(50); expect(a.balance).toBe(50);" },
          { name: 'Withdraw decreases the balance', code: "const a = new Account('Ada', 100); a.withdraw(30); expect(a.balance).toBe(70);" },
          { name: 'Rejects negative amounts', code: "const a = new Account('Ada', 10); expect(() => a.deposit(-1)).toThrow(); expect(() => a.withdraw(-1)).toThrow();" },
          { name: 'Rejects overdraft', code: "const a = new Account('Ada', 10); expect(() => a.withdraw(11)).toThrow(); expect(a.balance).toBe(10);" },
          { name: 'Balance is not a public property', code: "const a = new Account('Ada', 5); expect(a.owner).toBe('Ada'); expect(Object.keys(a).includes('balance')).toBe(false);" }
        ],
        solution: `class Account {\n  #balance;\n\n  constructor(owner, start = 0) {\n    this.owner = owner;\n    this.#balance = start;\n  }\n\n  get balance() {\n    return this.#balance;\n  }\n\n  deposit(amount) {\n    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {\n      throw new Error('Deposit must be a positive number');\n    }\n    this.#balance += amount;\n    return this.#balance;\n  }\n\n  withdraw(amount) {\n    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {\n      throw new Error('Withdrawal must be a positive number');\n    }\n    if (amount > this.#balance) throw new Error('Insufficient funds');\n    this.#balance -= amount;\n    return this.#balance;\n  }\n}`
      },
      {
        id: 'w7c2',
        title: 'Safe JSON round trip',
        brief: 'Write `serialize(items)` that returns JSON text for the array, and `deserialize(text, fallback = [])` that parses it. `deserialize` must return `fallback` for invalid JSON, for `null`, or when the result is not an array.',
        starter: `function serialize(items) {\n  // your code here\n}\n\nfunction deserialize(text, fallback = []) {\n  // your code here\n}`,
        hints: [
          '`JSON.stringify(items)` and `JSON.parse(text)`.',
          'Wrap `JSON.parse` in `try/catch`.',
          'Check with `Array.isArray(parsed)`.'
        ],
        tests: [
          { name: 'Round trip keeps the data', code: "const text = serialize([{ id: 1 }, { id: 2 }]); expect(deserialize(text)).toEqual([{ id: 1 }, { id: 2 }]);" },
          { name: 'Invalid JSON gives the fallback', code: "expect(deserialize('{oops')).toEqual([]);" },
          { name: 'Non-array JSON gives the fallback', code: "expect(deserialize('{\"a\":1}')).toEqual([]);" },
          { name: 'Fallback argument is respected', code: "expect(deserialize('bad', ['x'])).toEqual(['x']);" },
          { name: 'serialize returns a string', code: "expect(typeof serialize([1])).toBe('string');" }
        ],
        solution: `function serialize(items) {\n  return JSON.stringify(items);\n}\n\nfunction deserialize(text, fallback = []) {\n  try {\n    const parsed = JSON.parse(text);\n    return Array.isArray(parsed) ? parsed : fallback;\n  } catch (err) {\n    return fallback;\n  }\n}`
      }
    ],
    project: {
      title: 'Contact Book',
      brief: 'Build a contact manager with a form, a searchable list, editing and deletion. All contacts persist in localStorage and survive a page reload.',
      hours: '6–7 hours',
      requirements: [
        'Add a contact with name, email and phone; all three are validated',
        'Contacts render as cards with name, email and phone',
        'Search filters by name or email as you type (debounced)',
        'Delete a contact with a confirmation step',
        'Edit a contact in place and save the change',
        'Snapshot the array with `JSON.stringify` and reload on page load',
        'Saved data has a version key; unknown versions are discarded safely',
        'Ids are unique and stable — no array index as an id',
        'Search with no results shows "No contacts match"'
      ],
      starter: `const KEY = 'contacts.v1';\nconst state = {\n  contacts: [],\n  query: ''\n};\n\nfunction addContact(input) {\n  // validate, create an id, then persist + render\n}\n\nfunction updateContact(id, changes) {\n  // replace one record, persist + render\n}\n\nfunction removeContact(id) {\n  // filter, persist + render\n}\n\nfunction save() {\n  localStorage.setItem(KEY, JSON.stringify({ version: 1, contacts: state.contacts }));\n}\n\nfunction load() {\n  // read, parse, validate, fall back to []\n}\n\nfunction render() {\n  // draw filtered contacts\n}\n\nload();\nrender();`,
      hints: [
        'Use `crypto.randomUUID()` for ids.',
        'Keep filtering in a separate `visibleContacts()` function so render stays small.',
        'Confirm deletes with a two-step button state ("Delete" → "Sure?") instead of `window.confirm` for a smoother UI.'
      ],
      stretch: [
        'Add groups or tags and a filter by group.',
        'Export all contacts as a JSON download with a Blob and an object URL.',
        'Add keyboard shortcuts: `/` to focus search, `N` for a new contact.'
      ]
    }
  },

  /* =========================== WEEK 8 =========================== */
  {
    number: 8,
    theme: 'Checkpoint',
    title: 'Asynchronous JavaScript',
    tagline: 'Fetch data, wait for it, and handle every failure with a clear message.',
    goals: [
      'Explain the event loop and why a callback runs later',
      'Create and consume promises',
      'Use `async`/`await` with `fetch`',
      'Handle loading, empty, error and success states'
    ],
    lessons: [
      {
        id: 'w8l1',
        title: 'The event loop',
        summary: 'Why long work freezes the page, and what to do about it.',
        minutes: 22,
        sections: [
          {
            h: 'One thread, one queue',
            p: [
              'JavaScript runs one piece of code at a time. When you call `setTimeout`, the callback goes into a queue and runs after the current code finishes.',
              'This is why a `setTimeout(fn, 0)` still runs after the next line. It moves to the back of the queue.'
            ],
            code: `console.log('1');\nsetTimeout(() => console.log('3'), 0);\nconsole.log('2');`
          },
          {
            h: 'Blocking work freezes the tab',
            p: [
              'A loop with a million iterations stops the browser from painting or responding to clicks. The page looks dead.',
              'Break the work into chunks with `setTimeout`, or move heavy work into a Web Worker. For waiting, use timers and promises, never a busy loop.'
            ],
            code: `// Freezes the page for a moment\nconst start = Date.now();\nlet n = 0;\nwhile (Date.now() - start < 120) n++;\nconsole.log('blocked for 120ms', n > 0);`
          },
          {
            h: 'Callbacks and error-first style',
            p: [
              'A callback is a function you pass in, to be called later. Node-style callbacks take an error first and a result second.',
              'Callbacks nest badly when steps depend on each other. That is why promises exist.'
            ],
            code: `function readUser(id, callback) {\n  setTimeout(() => {\n    if (!id) return callback(new Error('No id'));\n    callback(null, { id, name: 'Ada' });\n  }, 20);\n}\n\nreadUser(1, (err, user) => {\n  if (err) return console.log('failed:', err.message);\n  console.log('got', user.name);\n});\nconsole.log('this line runs first');`
          }
        ],
        keyPoints: [
          'JavaScript runs one task at a time.',
          'Timers and network work are queued, not run immediately.',
          'Heavy loops block the whole page.',
          'Callbacks come back later; promises make chains readable.'
        ]
      },
      {
        id: 'w8l2',
        title: 'Promises',
        summary: 'Pending, fulfilled, rejected — and how to chain them.',
        minutes: 22,
        sections: [
          {
            h: 'A promise is a future value',
            p: [
              'A promise starts pending. It settles once: fulfilled with a value, or rejected with an error. It never changes after that.',
              '`new Promise((resolve, reject) => {...})` lets you wrap an older callback API.'
            ],
            code: `function wait(ms, value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), ms));\n}\n\nwait(50, 'done')\n  .then((v) => console.log('got', v))\n  .catch((err) => console.log('error', err.message));`
          },
          {
            h: 'Chaining and errors',
            p: [
              '`then` returns a new promise, so you can chain steps. A thrown error or a rejected promise skips to the nearest `catch`.',
              'Put one `catch` at the end of a chain. Use `finally` for cleanup that must always run.'
            ],
            code: `Promise.resolve(2)\n  .then((n) => n * 10)\n  .then((n) => {\n    if (n > 15) throw new Error('too big');\n    return n;\n  })\n  .then((n) => console.log('never runs', n))\n  .catch((err) => console.log('caught:', err.message))\n  .finally(() => console.log('cleanup'));`
          },
          {
            h: 'Parallel work',
            p: [
              '`Promise.all` waits for every promise. It rejects as soon as one fails. Use it when you need all results.',
              '`Promise.allSettled` waits for all and never rejects. Use it when partial success is useful.'
            ],
            code: `const p1 = Promise.resolve(1);\nconst p2 = new Promise((r) => setTimeout(() => r(2), 30));\n\nPromise.all([p1, p2]).then((values) => console.log('all:', values));\n\nPromise.allSettled([p1, Promise.reject(new Error('nope'))])\n  .then((results) => console.log(results.map((r) => r.status)));`
          }
        ],
        keyPoints: [
          'A promise settles once, then never changes.',
          '`then` returns a new promise for chaining.',
          'One `catch` at the end of a chain.',
          '`Promise.all` fails fast; `allSettled` never rejects.'
        ]
      },
      {
        id: 'w8l3',
        title: 'async, await and fetch',
        summary: 'Write asynchronous code that reads like a list of steps.',
        minutes: 26,
        sections: [
          {
            h: 'await pauses one function',
            p: [
              'Inside an `async` function, `await` pauses that function until the promise settles. The rest of the page keeps running.',
              'Always handle rejection with `try/catch`. An unhandled rejection is an error nobody sees.'
            ],
            code: `async function loadUser() {\n  try {\n    const user = await Promise.resolve({ name: 'Ada' });\n    console.log('loaded', user.name);\n  } catch (err) {\n    console.log('failed:', err.message);\n  }\n}\n\nloadUser();\nconsole.log('runs before loadUser finishes');`
          },
          {
            h: 'fetch does not throw on 404',
            p: [
              '`fetch` rejects only on network failure. A 404 or 500 still resolves, with `response.ok === false`.',
              'Check `response.ok` and throw your own error. Then read the body with `response.json()` — also a promise.'
            ],
            code: `async function getJSON(url) {\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error('Request failed: ' + response.status);\n  }\n  return response.json();\n}\n\n// getJSON('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m')\n//   .then((data) => console.log(data.current.temperature_2m))\n//   .catch((err) => console.log(err.message));\nconsole.log('Example is disabled here — it needs network access.');`
          },
          {
            h: 'The four UI states',
            p: [
              'Every network view has four states: loading, error, empty and data. Build all four before you build the happy path.',
              'Disable the button while loading, so a fast double click does not send two requests.'
            ],
            code: `function renderState(state) {\n  if (state.loading) return 'Loading…';\n  if (state.error) return 'Error: ' + state.error;\n  if (!state.items.length) return 'Nothing found';\n  return state.items.map((i) => i.name).join(', ');\n}\n\nconsole.log(renderState({ loading: true, error: null, items: [] }));\nconsole.log(renderState({ loading: false, error: 'Offline', items: [] }));\nconsole.log(renderState({ loading: false, error: null, items: [] }));\nconsole.log(renderState({ loading: false, error: null, items: [{ name: 'Ada' }] }));`
          },
          {
            h: 'Timeouts and cancellation',
            p: [
              'A request can hang. Give the user a way out with an `AbortController` and a timer.',
              '`fetch(url, { signal })` rejects with an `AbortError` when you call `controller.abort()`.'
            ],
            code: `async function getWithTimeout(url, ms = 8000) {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), ms);\n\n  try {\n    const response = await fetch(url, { signal: controller.signal });\n    if (!response.ok) throw new Error('HTTP ' + response.status);\n    return await response.json();\n  } finally {\n    clearTimeout(timer);\n  }\n}`
          }
        ],
        keyPoints: [
          '`await` pauses only the async function.',
          '`fetch` rejects on network errors, not on 404.',
          'Check `response.ok` before parsing.',
          'Build loading, error, empty and data states.'
        ]
      }
    ],
    quiz: [
      {
        q: 'What does `console.log("1"); setTimeout(() => console.log("3"), 0); console.log("2");` print?',
        options: ['1, 3, 2', '1, 2, 3', '3, 1, 2', '1, 2, 3 in random order'],
        answer: 1,
        explain: 'The timer callback goes to the queue and runs after the current synchronous code finishes.'
      },
      {
        q: 'When does `fetch` reject?',
        options: [
          'On any response that is not 200',
          'On a 404 or 500',
          'On a network failure, such as being offline or a DNS error',
          'It never rejects'
        ],
        answer: 2,
        explain: 'HTTP error statuses still resolve. Check `response.ok` and throw your own error.'
      },
      {
        q: 'Which method waits for all promises and never rejects?',
        options: ['`Promise.all`', '`Promise.race`', '`Promise.allSettled`', '`Promise.any`'],
        answer: 2,
        explain: '`allSettled` resolves with an array of status objects once every promise settles.'
      },
      {
        q: 'Where does `await` pause execution?',
        options: [
          'The whole page',
          'Only the enclosing async function',
          'The browser tab',
          'The event loop'
        ],
        answer: 1,
        explain: 'Other code continues to run. The async function resumes when the promise settles.'
      }
    ],
    challenges: [
      {
        id: 'w8c1',
        title: 'Safe profile loader',
        brief: 'Write `async function loadProfile(id, fetchUser)`. `fetchUser(id)` returns a promise that may reject. Return `{ ok: true, data }` on success, or `{ ok: false, error: message }` when it rejects. Never throw. Also return the error case when `id` is missing.',
        starter: `async function loadProfile(id, fetchUser) {\n  // your code here\n}`,
        hints: [
          'Wrap the await in `try/catch`.',
          'Return the error message string, not the error object.',
          'Test with `async () => { throw new Error("offline") }`.'
        ],
        tests: [
          {
            name: 'Success returns ok and data',
            code: "const fn = (id) => Promise.resolve({ id, name: 'Ada' }); const r = await loadProfile(1, fn); expect(r.ok).toBe(true); expect(r.data.name).toBe('Ada');"
          },
          {
            name: 'Rejection returns ok false and a message',
            code: "const fn = () => Promise.reject(new Error('offline')); const r = await loadProfile(1, fn); expect(r.ok).toBe(false); expect(r.error).toBe('offline');"
          },
          {
            name: 'Missing id is handled without calling the loader',
            code: "let called = false; const fn = () => { called = true; return Promise.resolve({}); }; const r = await loadProfile(null, fn); expect(r.ok).toBe(false); expect(called).toBe(false);"
          }
        ],
        solution: `async function loadProfile(id, fetchUser) {\n  if (!id) return { ok: false, error: 'id is required' };\n\n  try {\n    const data = await fetchUser(id);\n    return { ok: true, data };\n  } catch (err) {\n    return { ok: false, error: err && err.message ? err.message : String(err) };\n  }\n}`
      },
      {
        id: 'w8c2',
        title: 'Retry with a limit',
        brief: 'Write `async function retry(fn, attempts = 3, delayMs = 10)`. Call `fn()`. If it rejects, wait `delayMs` and try again, up to `attempts` total calls. Return the first successful value. If all attempts fail, throw the last error. Do not retry when `attempts` is 0.',
        starter: `async function retry(fn, attempts = 3, delayMs = 10) {\n  // your code here\n}`,
        hints: [
          'Keep the last error in a variable outside the loop.',
          'Wait with `await new Promise((r) => setTimeout(r, delayMs))`.',
          'Count the calls, not the retries.'
        ],
        tests: [
          {
            name: 'Returns the first success',
            code: "let calls = 0; const fn = async () => { calls++; if (calls < 3) throw new Error('boom'); return 'ok'; }; const v = await retry(fn, 5, 5); expect(v).toBe('ok'); expect(calls).toBe(3);"
          },
          {
            name: 'Stops at the attempt limit',
            code: "let calls = 0; const fn = async () => { calls++; throw new Error('always'); }; let msg = ''; try { await retry(fn, 3, 1); } catch (e) { msg = e.message; } expect(calls).toBe(3); expect(msg).toBe('always');"
          },
          {
            name: 'Does not call with zero attempts',
            code: "let calls = 0; const fn = async () => { calls++; return 1; }; let threw = false; try { await retry(fn, 0, 1); } catch (e) { threw = true; } expect(calls).toBe(0); expect(threw).toBe(true);"
          }
        ],
        solution: `async function retry(fn, attempts = 3, delayMs = 10) {\n  if (attempts < 1) throw new Error('attempts must be at least 1');\n\n  let lastError;\n  for (let i = 0; i < attempts; i++) {\n    try {\n      return await fn();\n    } catch (err) {\n      lastError = err;\n      if (i < attempts - 1) {\n        await new Promise((resolve) => setTimeout(resolve, delayMs));\n      }\n    }\n  }\n  throw lastError;\n}`
      }
    ],
    project: {
      title: 'Checkpoint 2 · Weather Dashboard',
      brief: 'Build a weather app with a real public API: search a city, show current conditions and a 5-day forecast, and handle loading, empty and error states.',
      hours: '6–8 hours',
      requirements: [
        'Search by city name and press Enter or click Search',
        'Use the Open-Meteo geocoding API to turn a city name into latitude and longitude',
        'Use the Open-Meteo forecast API for current weather and a daily forecast',
        'Show city name, temperature, wind and a weather description',
        'Show 5 daily cards with min and max temperature',
        'Loading state: a message and a disabled button while a request runs',
        'Error state: a clear message for an unknown city and for network failure',
        'Empty state before the first search: "Search for a city to begin"',
        'The last searched city is remembered in localStorage',
        'No API key in the source code — Open-Meteo needs none'
      ],
      starter: `const GEO = 'https://geocoding-api.open-meteo.com/v1/search';\nconst FORECAST = 'https://api.open-meteo.com/v1/forecast';\n\nasync function geocode(city) {\n  const url = GEO + '?name=' + encodeURIComponent(city) + '&count=1';\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Search failed');\n  const data = await res.json();\n  if (!data.results || !data.results.length) throw new Error('City not found');\n  return data.results[0];\n}\n\nasync function getForecast(lat, lon) {\n  const url = FORECAST +\n    '?latitude=' + lat + '&longitude=' + lon +\n    '&current=temperature_2m,wind_speed_10m,weather_code' +\n    '&daily=temperature_2m_max,temperature_2m_min' +\n    '&timezone=auto';\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Forecast failed');\n  return res.json();\n}\n\nasync function search(city) {\n  // set loading, then call geocode + getForecast, then render or show the error\n}\n\nsearch('Berlin');`,
      hints: [
        'Always `encodeURIComponent(city)` before putting it in a URL.',
        '`weather_code` is a number; map it to text with a small object of the common codes.',
        'Store the UI state in one object: `{ loading, error, place, current, daily }`.'
      ],
      stretch: [
        'Add geolocation with `navigator.geolocation` and a "Use my location" button.',
        'Cache the last successful response in localStorage and show it while the network loads.',
        'Add a °C / °F toggle — the API accepts `temperature_unit=fahrenheit`.'
      ]
    }
  }
]);
