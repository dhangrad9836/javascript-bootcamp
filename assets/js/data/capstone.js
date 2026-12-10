/* The capstone brief — shared requirements for all three options */
window.CAPSTONE = {
  title: 'The capstone project',
  lede: 'Weeks 11 and 12 end with one complete app that you can show to anyone. Pick the brief that you would use yourself, then build it in two sprints. The bar is not "big". The bar is "finished".',
  hours: '15–20 hours across two weeks',

  options: [
    {
      tag: 'Best for portfolios',
      title: 'Habit Tracker',
      summary: 'Track daily habits, show streaks, and celebrate consistency. Great because the data model is small and the UI is visual.',
      features: [
        'Add a habit with a name and a weekly target',
        'Mark a habit done for today, and undo it',
        'Streak count per habit, plus a 7-day grid',
        'Filter: all, done today, not done today',
        'Persist everything in localStorage with a version key',
        'A weekly summary with a simple CSS bar chart'
      ]
    },
    {
      tag: 'Best for API practice',
      title: 'Recipe Book',
      summary: 'Search recipes from a free API, save favourites and build a shopping list. Good if you liked week 8.',
      features: [
        'Search by name or ingredient with a debounced input',
        'Loading, empty and error states on the results screen',
        'Open a recipe detail with ingredients and steps',
        'Favourite recipes saved in localStorage',
        'Build a shopping list from one or more recipes',
        'Remove duplicates from the shopping list with a Set'
      ]
    },
    {
      tag: 'Best for UI skills',
      title: 'Kanban Board',
      summary: 'A three-column task board with drag and drop. The most UI-heavy option and the most impressive on a demo.',
      features: [
        'Columns: To do, Doing, Done',
        'Add a card with a title and an optional due date',
        'Drag a card between columns and reorder inside a column',
        'Keyboard alternative: move a card left or right with buttons',
        'Count per column and an overdue highlight',
        'Persist the board in localStorage'
      ]
    }
  ],

  timeline: [
    { when: 'Week 11 · Day 1', title: 'Choose and plan', detail: 'Pick a brief. Write the state shape, the screens and the actions on one page. Do not write code yet.' },
    { when: 'Week 11 · Day 2', title: 'Scaffold', detail: 'Create the repo, folder structure and empty modules. Deploy the blank app to GitHub Pages so the deploy works before the code exists.' },
    { when: 'Week 11 · Day 3–4', title: 'Core data', detail: 'Build the store, the storage layer and the pure logic. Test the logic with a few unit tests before any UI work.' },
    { when: 'Week 11 · Day 5', title: 'Main screen', detail: 'Render from state. Add the empty state. Add one action end to end: create an item and see it appear.' },
    { when: 'Week 12 · Day 1–2', title: 'All actions', detail: 'Add edit, delete and filter. Each action updates state, then renders. Fix the bugs you feel while using it.' },
    { when: 'Week 12 · Day 3', title: 'States and a11y', detail: 'Add loading and error states, keyboard support, labels and focus handling. Test with a keyboard only.' },
    { when: 'Week 12 · Day 4', title: 'Tests and README', detail: 'Write 8 or more tests for the logic. Write the README with a live URL, a screenshot and what you learned.' },
    { when: 'Week 12 · Day 5', title: 'Ship and show', detail: 'Deploy the final build. Record a 60-second demo. Add the project to your CV and GitHub profile.' }
  ],

  rubric: [
    { area: 'Function', requirement: 'Every feature in your chosen brief works on the live URL, or is listed as out of scope in the README.' },
    { area: 'State', requirement: 'One state object is the single source of truth. Every change goes through a small set of actions.' },
    { area: 'Persistence', requirement: 'A reload keeps the data. Corrupted or old saved data loads a safe default instead of crashing.' },
    { area: 'Structure', requirement: 'Logic, state, view and storage live in separate modules. Logic functions are pure.' },
    { area: 'States', requirement: 'Empty, loading and error states exist wherever data can be missing or slow.' },
    { area: 'Accessibility', requirement: 'The whole app works with the keyboard, focus is always visible, and every input has a label.' },
    { area: 'Safety', requirement: 'No user text goes into `innerHTML`. Any stored or fetched value is validated before use.' },
    { area: 'Tests', requirement: 'At least 8 unit tests for the logic module, and they pass with one command.' },
    { area: 'Docs', requirement: 'A README with a live link, a screenshot, features, run instructions and a short reflection.' },
    { area: 'Demo', requirement: 'A 60-second recording that shows the main action, a reload, and one hard problem you solved.' }
  ],

  grading: [
    '**Ship it** — deployed and usable. This is the only grade that matters to a stranger.',
    '**Explain it** — you can walk a person through any file without reading it line by line.',
    '**Finish it** — the edges are handled: empty, broken, slow, too many items.',
    '**Show it** — a live URL, a screenshot and a 60-second demo exist.',
    '**Next time** — you can name three things you would do differently, and why.'
  ]
};
