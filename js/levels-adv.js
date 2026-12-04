/* ==========================================================================
   js/levels-adv.js — Advanced Peaks (7 Levels + AI Hand Badge)
   Covers:
   a1  Agents, Not Just Chat (Gemini Tasks)
   a2  Building with an Agent (Antigravity)
   a3  Priority Lanes (Right Tool, Right Job Size)
   a4  Home Base: Pick-Up, Test & Hand-Back (Full Local-Model Workflow)
   a5  The Full Rotation (Swap Loop: AI Studio -> GitHub -> Bench -> Home Base)
   a6  Check Before You Trust It (Inspect Agent Work Against the Order)
   a7  Final Project: Ship Something! (All Tiers -> AI Hand Badge)
   Zero personal names anywhere. No invented prices or quotas.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};
  window.AITeacher.advancedLevels = [];

  var E = function () { return window.AITeacher.engine; };

  /* ========================================================================
     a1 — Agents, Not Just Chat (Gemini Tasks)
     ======================================================================== */
  var a1 = {
    id: 'a1',
    tier: 'advanced',
    number: 1,
    icon: '🤖',
    title: 'Agents, Not Just Chat',
    tagline: 'Hand a full multi-step job to an agent (Gemini Tasks)',
    introMood: 'excited',
    introSpeech: 'Welcome to Advanced Peaks! Regular chat answers one question at a time. An AI AGENT takes a whole JOB — like Gemini Tasks — breaks it into steps, and runs them while you guide it. Let us hand a job to a practice agent!',
    startLabel: 'Meet the Practice Agent →',
    takeaway: 'Chat gives a single reply; an agent takes a whole job, breaks it into steps, and runs through them — while you stay in charge at every checkpoint.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'route',
            mood: 'thinking',
            keeper: { icon: '🤖', station: 'Gemini Tasks Desk', name: 'Task-Runner Droid', role: 'Multi-Step Agent Keeper', color: '#1d4ed8' },
            prompt: 'Step 1: Sort each request — does it only need a quick 1-reply Chat, or a multi-step Agent Job?',
            destinations: [
              { id: 'chat', icon: '💬', label: 'Quick Chat', sub: 'One fast answer' },
              { id: 'agent', icon: '🤖', label: 'Agent Job (Tasks)', sub: 'Multi-step job run' }
            ],
            items: [
              {
                icon: '🌡️',
                text: '"What temperature does water boil at?"',
                target: 'chat',
                goodMsg: 'Right! A quick single fact only needs a regular 2-second chat.',
                hint: 'That only takes one sentence — no multi-step agent needed!'
              },
              {
                icon: '📅',
                text: '"Every Friday morning, gather my saved weekend project notes, group open tasks by room, and prepare a neat Saturday checklist."',
                target: 'agent',
                goodMsg: 'Bingo! Gathering notes, sorting steps, and repeating on a schedule is a classic Gemini Tasks agent job.',
                hint: 'Notice it runs multiple steps on a schedule — that is a whole JOB for an agent!'
              },
              {
                icon: '🏕️',
                text: '"Compare 4 camping checklists, merge duplicates, flag missing rain gear, and format a printable packing list."',
                target: 'agent',
                goodMsg: 'Spot on! Comparing, merging, checking gaps, and formatting is a multi-step job an agent handles cleanly.',
                hint: 'Count the steps: compare, merge, flag gaps, and format — that is a full agent job!'
              }
            ],
            nextLabel: 'Approve the Agent Plan →'
          },
          {
            type: 'pick',
            mood: 'detective',
            prompt: 'Step 2: You hand the Saturday Checklist job to Gemini Tasks. Before it runs, it shows you its 4-step plan — pause and check it! Which step should you approve?',
            scene: {
              toolWindow: {
                icon: '🤖',
                title: 'Gemini Tasks • Proposed Job Plan',
                badge: 'Waiting for Approval',
                headerBg: 'linear-gradient(90deg, #1e3a8a 0%, #2563eb 100%)',
                bodyHtml:
                  '<div style="display:flex;flex-direction:column;gap:6px;font-weight:700;">' +
                    '<div>1️⃣ Read your saved "Weekend Notes" doc</div>' +
                    '<div>2️⃣ Group open chores by room (Kitchen, Garage, Yard)</div>' +
                    '<div>3️⃣ Keep the list short &amp; clear for Saturday morning</div>' +
                    '<div>4️⃣ Wait for your review before sharing anywhere</div>' +
                  '</div>'
              }
            },
            choices: [
              {
                icon: '✅',
                label: 'Approve the plan — every step matches your goal and waits for your review!',
                sub: 'Clear, safe, and keeps you in control',
                correct: true,
                goodMsg: 'Smart supervision! Good agents show their steps first and pause before taking outside actions.'
              },
              {
                icon: '💳',
                label: 'Tell the agent to also order random power tools with your credit card without asking.',
                sub: 'Never hand over money or private credentials!',
                correct: false,
                hint: 'Stay safe and keep the hard cost line: never give an agent payment details or permission to spend!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     a2 — Building with an Agent (Antigravity)
     ======================================================================== */
  var a2 = {
    id: 'a2',
    tier: 'advanced',
    number: 2,
    icon: '⚡',
    title: 'Building with an Agent (Antigravity)',
    tagline: 'Brief the desktop builder agent and catch a wrong step',
    introMood: 'excited',
    introSpeech: 'Welcome to the Antigravity Workshop! Antigravity is a desktop agent that plans, builds, and tests real projects on disk. Give it a crisp brief, watch it work, and catch the one step it gets wrong!',
    startLabel: 'Enter Antigravity Workshop →',
    takeaway: 'A clear brief (Goal + Lightweight Rules + What Done Looks Like) sets Antigravity up to succeed — and watching its steps lets you catch mistakes early and keep AI Credit Overages on Never.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'assemble',
            mood: 'happy',
            keeper: { icon: '🚀', station: 'Antigravity Workshop', name: 'Rocket Blacksmith', role: 'Desktop Builder Agent', color: '#4338ca' },
            prompt: 'Step 1 (Brief the Agent): Tap the 3 crisp brief cards to give Antigravity clear orders for a lightweight "Garden Watering Tracker" app. Skip the bad rule!',
            leftTitle: 'Agent Brief',
            rightTitle: 'Antigravity Plan Preview',
            baseText: 'Build Order:',
            meterName: 'Brief Clarity',
            needed: 3,
            cards: [
              { id: 'g', tag: 'Goal', text: 'Build an offline 1-page Garden Watering Tracker with big tap buttons', short: 'Offline Garden Tracker', helpful: true, icon: '🌱', previewLabel: '1. Plan: Clean 1-page offline HTML/CSS/JS tracker' },
              { id: 'l', tag: 'Rules', text: 'Plain HTML/CSS/JS only — no heavy libraries, no paid keys, save in browser', short: 'Lightweight & free', helpful: true, icon: '🪶', previewLabel: '2. Rules: Zero frameworks, zero spend, localStorage save' },
              { id: 'd', tag: 'Done Check', text: 'Open in browser, test marking beds watered, reload to verify save', short: 'Run & verify save', helpful: true, icon: '✅', previewLabel: '3. Check: Browser test + reload check before calling done' },
              { id: 'trap', tag: 'Danger!', text: 'Turn on AI Credit Overages and buy paid cloud add-ons', helpful: false, trapMsg: 'STOP! Hard line: AI Credit Overages ALWAYS stays on Never — zero spending, ever!' }
            ],
            appMockTitle: '⚡ Antigravity • Agent Plan',
            appMockHero: '<strong>Plan → Build → Check</strong>',
            goodMsg: 'Crystal-clear brief! Antigravity now knows the exact goal, the lightweight rules, and how to test.',
            nextLabel: 'Watch Antigravity Run →'
          },
          {
            type: 'inspect',
            prompt: 'Step 2 (Catch the Wrong Step): Antigravity is running through its build plan. Look at the 4 actions it proposes and flag the ONE step that breaks your brief!',
            orderBox: '<strong>Your Brief:</strong> Plain offline HTML/CSS/JS, zero external libraries, zero cost, test before done.',
            winIcon: '⚡',
            winTitle: 'Antigravity • Live Step Log',
            winBg: 'linear-gradient(90deg, #312e81 0%, #4f46e5 100%)',
            checkLabel: 'Stop & Fix This Step! 🛑',
            items: [
              {
                html: '<strong>Step 1:</strong> Create clean <code>index.html</code> and <code>styles.css</code> at the project root.',
                isBug: false,
                hint: 'Creating clean HTML and CSS at the project root matches your brief!'
              },
              {
                html: '<strong>Step 2:</strong> Download a giant 40MB external framework + require a paid API key to load buttons.',
                isBug: true,
                goodMsg: 'Great catch! Stopping the agent before it pulls in heavy frameworks or paid API keys keeps your project fast, offline, and 100% free!'
              },
              {
                html: '<strong>Step 3:</strong> Save watered garden beds in <code>localStorage</code> so progress survives reload.',
                isBug: false,
                hint: 'Saving progress locally in the browser matches your brief!'
              },
              {
                html: '<strong>Step 4:</strong> Open the page in headless Chrome to verify tapping and reloading work cleanly.',
                isBug: false,
                hint: 'Testing in a browser before calling it done is exactly what we want!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     a3 — Priority Lanes (Right Tool, Right Job Size)
     ======================================================================== */
  var a3 = {
    id: 'a3',
    tier: 'advanced',
    number: 3,
    icon: '🚦',
    title: 'Priority Lanes',
    tagline: 'Match big and small jobs to the right builder lane',
    introMood: 'thinking',
    introSpeech: 'Not all jobs are the same size, and not all builder lanes have the same tank! Put BIG core jobs in your strong paid cloud lane, SMALL quick jobs in small free bench lanes, and cooldown or offline work at Home Base. Let us sort 6 jobs!',
    startLabel: 'Open the Priority Board →',
    takeaway: 'Big important builds belong in strong lanes (paid cloud builder or Home Base) so they never run dry halfway; small quick jobs belong in small free lanes so nothing big waits behind something tiny.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'route',
            mood: 'thinking',
            keeper: { icon: '🦉', station: 'Priority Lanes Tower', name: 'Traffic-Tower Owl', role: 'Job-Size Dispatcher', color: '#b45309' },
            energyStrip: {
              stations: [
                { icon: '🚀', name: 'Strong Cloud', pct: 90, status: 'Big Important Jobs' },
                { icon: '⚡', name: 'Small Free Lane', pct: 45, status: 'Quick Small Jobs' },
                { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Cooldown / Local' }
              ]
            },
            prompt: 'Look at the job size and route it to the right priority lane!',
            destinations: [
              { id: 'strong', icon: '🚀', label: 'Strong Cloud Lane', sub: 'Big, complex core builds' },
              { id: 'small', icon: '⚡', label: 'Small Free Lane', sub: 'Quick tiny tweaks & prototypes' },
              { id: 'home', icon: '🏠', label: 'Home Base (Local)', sub: 'Cooldown work & local testing' }
            ],
            items: [
              {
                icon: '🏗️',
                sizeTag: 'BIG CORE JOB',
                sizeKind: 'big',
                text: 'Build a full 6-level game tier with shared mission engine, custom SVG art, and save logic.',
                target: 'strong',
                goodMsg: 'Spot on! A big multi-file build belongs in your strong paid cloud lane so it finishes cleanly without sputtering halfway.',
                wrongHints: {
                  small: 'Watch out — that job is way too big for a small free bar! It would run dry halfway through.',
                  home: 'Home Base is great during a cooldown, while your strong cloud lane is full and ready for big core builds right now!'
                }
              },
              {
                icon: '🎨',
                sizeTag: 'SMALL QUICK JOB',
                sizeKind: 'small',
                text: 'Mock up a single rounded blue button layout to compare two colors.',
                target: 'small',
                goodMsg: 'Smart! Sending tiny UI tweaks to a small free bench lane keeps your big strong lane saved for heavy work.',
                wrongHints: {
                  strong: 'Do not spend your strong cloud lane on a tiny 5-line button tweak — save it for big builds!',
                  home: 'You could run it locally, but a quick small UI mock fits a small free bench lane (like v0/Bolt) in seconds!'
                }
              },
              {
                icon: '🌙',
                sizeTag: 'COOLDOWN WORK',
                sizeKind: 'home',
                text: 'Your cloud builder\'s energy bar just entered cooldown, and you want to run browser tests and finish two bug fixes tonight.',
                target: 'home',
                goodMsg: 'Yes! During cloud cooldown, Home Base picks up from GitHub and runs tests and fixes with zero waiting and zero extra cost!',
                wrongHints: {
                  strong: 'The strong cloud lane is resting in cooldown right now — never buy overages when Home Base is ready!',
                  small: 'You need full local repo testing and bug fixes during cooldown — Home Base is built for this!'
                }
              },
              {
                icon: '🧠',
                sizeTag: 'BIG CAREFUL JOB',
                sizeKind: 'big',
                text: 'Design and wire up a complete multi-page project architecture across 5 connected files.',
                target: 'strong',
                goodMsg: 'Right lane! Big multi-file architecture needs a strong lane with plenty of room to think cleanly.',
                wrongHints: {
                  small: 'Too big for a little free bar — it would hit empty mid-file and leave half-finished code!',
                  home: 'Use your strong paid cloud lane first when it has energy; save Home Base for cooldowns and local verification.'
                }
              },
              {
                icon: '⏱️',
                sizeTag: 'SMALL QUICK JOB',
                sizeKind: 'small',
                text: 'Ask for a quick 1-line plain-English fix for a misspelled CSS class name.',
                target: 'small',
                goodMsg: 'Zippy! Tiny one-line fixes fit a small free lane perfectly.',
                wrongHints: {
                  strong: 'Too tiny for the big lane! Keep big lanes clear for big jobs.',
                  home: 'A tiny 1-line syntax question is super quick in a small free helper lane!'
                }
              },
              {
                icon: '🔒',
                sizeTag: 'PRIVATE / LOCAL TEST',
                sizeKind: 'home',
                text: 'Run offline automated browser checks on your own PC and verify saved local files before pushing to GitHub.',
                target: 'home',
                goodMsg: 'Nailed it! Home Base runs right on your PC, tests the real files on disk, and never runs out of allowance.',
                wrongHints: {
                  strong: 'Testing real files right on your PC belongs at Home Base!',
                  small: 'A browser sandbox cannot test your local PC files — Home Base runs them right at home!'
                }
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     a4 — Home Base: Pick-Up, Test & Hand-Back (Full Local-Model Teaching)
     ======================================================================== */
  var a4 = {
    id: 'a4',
    tier: 'advanced',
    number: 4,
    icon: '🏠',
    title: 'Home Base: Pick-Up, Test & Hand-Back',
    tagline: 'Master the full local-PC loop during a cloud cooldown',
    introMood: 'happy',
    introSpeech: 'Your Home Base local helper is NOT an emergency backup — picking up, testing at home, and handing back is a normal, smooth part of the workflow! Let us play through all 3 steps hands-on.',
    startLabel: 'Start Home Base Loop →',
    takeaway: 'Home Base runs on your own PC and never runs out of allowance: (1) Pick up from the GitHub Shelf when cloud bars cool down, (2) Run & fix tests right at home, and (3) Hand back cleanly through GitHub when cloud refills!',
    mount: function (ctx) {
      var barLabels = ['1. Pick-Up', '2. Test Local', '3. Hand-Back'];
      E().runMission(ctx, {
        steps: [
          {
            type: 'pick',
            bossBar: { labels: barLabels, active: 0 },
            mood: 'happy',
            prompt: 'Step 1 (Pick-Up): Your cloud builder\'s energy bar ran dry mid-job and it pushed a clean save + handoff note to the GitHub Shelf. How does Home Base pick up the work?',
            scene: {
              keeper: { icon: '🏠', station: 'Home Base (Local PC)', name: 'Hearth Bot', role: 'Always-Ready Local Helper', color: '#0d9488' },
              energyStrip: {
                stations: [
                  { icon: '⚡', name: 'Cloud Agent', pct: 0, status: 'Cooldown' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', active: true, status: 'New Push ✓' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Ready!' }
                ]
              },
              handoffBoard: {
                repo: 'recipe-box-app / main',
                projectState: 'Paused at clean stop (cloud cooldown)',
                noteHtml: '<strong>Cloud Builder Note:</strong> Done: Recipe list & search bar. Left: Fix broken "Save Favorite" button & test reload. Watch out: Keep offline.'
              }
            },
            choices: [
              {
                icon: '📥',
                label: 'Pull the newest copy from the GitHub Shelf, read PROJECT.md and HANDOFF.md, and let the local helper take over!',
                sub: 'Starts from exact fresh files with zero guesswork',
                correct: true,
                goodMsg: 'Smooth pick-up! Because everything came off the GitHub Shelf with a clear handoff note, Home Base continues right where cloud stopped.'
              },
              {
                icon: '🔁',
                label: 'Rebuild the whole project from zero on an old copy from last week.',
                sub: 'Throws away the cloud builder\'s work!',
                correct: false,
                hint: 'Never build on a stale copy! Pull the newest files from the GitHub Shelf first.'
              }
            ],
            nextLabel: 'Run Tests at Home Base →'
          },
          {
            type: 'localTest',
            bossBar: { labels: barLabels, active: 1 },
            promptRun: 'Step 2 (Test at Home): Home Base pulled the Recipe Box app! Tap "Run Local Test on Home PC" to watch it run and spot what is broken.',
            promptFix: 'Look at that red ❌ check! The "Save Favorite" button does not save to localStorage so favorites vanish on reload. Pick the right local fix!',
            promptRerun: 'Fix applied on your PC! Tap Re-Run Local Test to confirm every check turns green.',
            goodMsg: 'All tests green on Home Base!',
            passSummary: 'Awesome! Testing and fixing locally on your own machine costs zero cloud allowance and proves the app actually works.',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '⚡', name: 'Cloud Agent', pct: 35, status: 'Refilling...' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', status: 'Synced' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', active: true, status: '∞ Testing' }
                ]
              }
            },
            checks: [
              { label: 'Recipe list renders cleanly offline', failsInitially: false, passDetail: '12 recipes displayed ✓' },
              { label: 'Search bar filters recipes by name', failsInitially: false, passDetail: 'Instant filter works ✓' },
              { label: '"Save Favorite" star survives page reload', failsInitially: true, failDetail: 'Favorite cleared after reload — missing save call!', passDetail: 'Favorite saved in localStorage & restored ✓' }
            ],
            fixes: [
              { label: 'Wire the Favorite button to save & load from localStorage', correct: true },
              { label: 'Delete the Favorite button so nobody notices', correct: false, hint: 'Fix what is broken rather than deleting a requested feature!' }
            ],
            nextLabel: 'Cloud Refilled — Hand Back! →'
          },
          {
            type: 'pick',
            bossBar: { labels: barLabels, active: 2 },
            mood: 'celebrate',
            prompt: 'Step 3 (Hand-Back): Look at the energy strip — your cloud builder\'s bar is FULL again! How do you hand the upgraded project cleanly back to the cloud builder?',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '⚡', name: 'Cloud Agent', pct: 100, status: 'Refilled! ✓' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', active: true, status: 'Hand-Back Hub' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Tests Green' }
                ]
              }
            },
            choices: [
              {
                icon: '📤',
                label: 'Write a clear HANDOFF.md entry ("Favorite save fixed & local tests pass"), commit & push to the GitHub Shelf, and hand the turn back!',
                sub: 'Normal, clean swap back to cloud',
                correct: true,
                goodMsg: 'Flawless loop! Pick-up → Test at Home → Hand-back through GitHub is now second nature. Work never stalls during a cooldown!'
              },
              {
                icon: '🤫',
                label: 'Keep the fixed code only on your PC and tell the cloud builder to guess what you changed.',
                sub: 'Breaks the hub rule!',
                correct: false,
                hint: 'If it is not pushed to the GitHub Shelf with a clear handoff note, the cloud builder cannot see your fixes!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     a5 — The Full Rotation (Swap Loop: AI Studio -> GitHub -> Bench -> Home Base)
     ======================================================================== */
  var a5 = {
    id: 'a5',
    tier: 'advanced',
    number: 5,
    icon: '🔄',
    title: 'The Full Rotation (Swap Loop)',
    tagline: 'Run one project through the whole bench, GitHub hub & Home Base',
    introMood: 'excited',
    introSpeech: 'Now let us run the FULL rotation! Watch a real project travel from AI Studio → GitHub Shelf → Antigravity → a Cloud Bench Builder → and finally Home Base when every cloud bar is empty!',
    startLabel: 'Run the Full Swap Loop →',
    takeaway: 'The Swap Workflow connects your whole bench through the GitHub Shelf and two baton files (PROJECT.md + HANDOFF.md): cloud builders take turns as energy bars drop, and Home Base is always ready at the end of the line.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'order',
            mood: 'happy',
            prompt: 'Step 1 (Know the Track): Tap the 4 stations of the Swap Workflow in the exact order a project flows!',
            displayOrder: [2, 0, 3, 1],
            sequence: [
              { icon: '🏗️', label: 'AI Studio', sub: 'Sketch Version 1 in the browser', hint: 'Start by sketching Version 1 in the browser at AI Studio!' },
              { icon: '📦', label: 'GitHub Shelf', sub: 'Park the repo + PROJECT.md & HANDOFF.md', hint: 'Next, park the project on the GitHub Shelf with its baton files!' },
              { icon: '⚡', label: 'Cloud Builders', sub: 'Antigravity & bench builders rotate turns', hint: 'Third, your desktop/cloud builders take turns pulling and building!' },
              { icon: '🏠', label: 'Home Base', sub: 'Last stop when cloud bars empty — test & continue', hint: 'Finally, Home Base picks up when cloud bars are empty!' }
            ],
            goodMsg: 'That is the whole loop! Every handover passes right through the GitHub Shelf.',
            nextLabel: 'Start the Live Relay! →'
          },
          {
            type: 'pick',
            mood: 'thinking',
            prompt: 'Step 2 (Relay Pass #1): Your sketch is on the GitHub Shelf. Antigravity built the main screen, and now its bar hits RED LOW! Meanwhile Claude\'s bar is FULL. What is the clean pass?',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '⚡', name: 'Antigravity', pct: 10, active: true, status: 'LOW!' },
                  { icon: '🐢', name: 'Claude', pct: 95, status: 'Full ✓' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', status: 'Hub Shelf' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Ready' }
                ]
              }
            },
            choices: [
              {
                icon: '🔄',
                label: 'Antigravity commits & pushes to GitHub, updates HANDOFF.md, and passes the baton to fresh Claude!',
                sub: 'Clean cloud-to-cloud relay via GitHub',
                correct: true,
                goodMsg: 'Smooth handoff! Claude reads HANDOFF.md from the GitHub Shelf and picks up the careful polish right away.'
              },
              {
                icon: '🔥',
                label: 'Keep pushing Antigravity past empty and let it crash mid-file without saving.',
                sub: 'Leaves half-broken code unsaved!',
                correct: false,
                hint: 'Never die mid-build! Stop clean while you still have room to save, push, and write the handoff note.'
              }
            ],
            nextLabel: 'Next Leg of the Relay →'
          },
          {
            type: 'pick',
            mood: 'thinking',
            prompt: 'Step 3 (Relay Pass #2 — All Cloud Bars Empty!): Claude finished the careful writing and pushed cleanly to GitHub — and now EVERY cloud builder bar is empty! Who takes the baton now?',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '⚡', name: 'Antigravity', pct: 0, status: 'Empty' },
                  { icon: '🐢', name: 'Claude', pct: 0, status: 'Empty' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', active: true, status: 'Baton Ready' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Always Ready!' }
                ]
              }
            },
            choices: [
              {
                icon: '🏠',
                label: 'Carry the project from the GitHub Shelf to Home Base (your local PC helper) to finish & test!',
                sub: 'Home Base is the last stop that never runs out',
                correct: true,
                goodMsg: 'Boom! When every cloud bar is empty, Home Base keeps the project rolling with zero extra spend!'
              },
              {
                icon: '💳',
                label: 'Sign up for 3 new paid accounts and buy emergency credits.',
                sub: 'Breaks every hard cost rule!',
                correct: false,
                hint: 'No new accounts and no spending — EVER! Home Base is right there with ∞ Always Ready!'
              }
            ],
            nextLabel: 'Finish the Loop at Home Base →'
          },
          {
            type: 'pick',
            mood: 'celebrate',
            prompt: 'Step 4 (Close the Loop): Home Base finished the last check and every test passed green. Which TWO files must be updated and pushed to the GitHub Shelf so any future builder knows the truth?',
            scene: {
              handoffBoard: {
                repo: 'trail-guide-app / main',
                projectState: 'Ready to Update!',
                noteHtml: '<strong>Baton Files:</strong> Keep project status & handoff history up to date on GitHub.'
              }
            },
            choices: [
              {
                icon: '📄',
                label: 'PROJECT.md (truth of where the project stands) + HANDOFF.md (what was done, what is left, watch-outs)',
                sub: 'The two baton files that power seamless swaps in either direction',
                correct: true,
                goodMsg: 'Mastered! With PROJECT.md and HANDOFF.md pushed to the GitHub Shelf, ANY builder — cloud or local — can pick up cold anytime!'
              },
              {
                icon: '🗒️',
                label: 'A paper sticky note taped under a kitchen chair.',
                sub: 'No builder can read it from GitHub!',
                correct: false,
                hint: 'State lives in the repo\'s shared baton files: PROJECT.md and HANDOFF.md!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     a6 — Check Before You Trust It (Inspect Finished Work vs. Order)
     ======================================================================== */
  var a6 = {
    id: 'a6',
    tier: 'advanced',
    number: 6,
    icon: '🔎',
    title: 'Check Before You Trust It',
    tagline: 'An agent saying "done" is a claim — inspect the real output!',
    introMood: 'detective',
    introSpeech: 'Golden rule for working with AI agents: when an agent says "All done!", treat that as a CLAIM, not a fact! Always look at what it actually made and compare it to your order. Inspect 3 finished jobs below!',
    startLabel: 'Start Quality Inspection →',
    takeaway: 'Never take an agent\'s "done" on faith. Check the real files, open the app, and match every piece against your original order before approving or sharing.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'inspect',
            prompt: 'Inspection 1 of 3 — Phone-Ready Web App: The agent claims "Finished your offline Neighborhood Yard Sale page!" Compare its output to the order and flag what does NOT match!',
            scene: {
              keeper: { icon: '🦡', station: 'Inspection Gate', name: 'Inspector Badger', role: 'Trust-But-Verify Keeper', color: '#c2410c' }
            },
            orderBox: '<strong>Original Order:</strong> Offline static page, zero personal names, works on phones, no external libraries.',
            winIcon: '🔎',
            winTitle: 'Finished Deliverable #1 • Yard Sale Page',
            winBg: 'linear-gradient(90deg, #9a3412 0%, #ea580c 100%)',
            checkLabel: 'Flag Mismatch! 🔎',
            items: [
              {
                html: 'Layout uses clean responsive CSS with big 52px buttons for phone screens.',
                isBug: false,
                hint: 'Responsive phone buttons match the order!'
              },
              {
                html: 'Banner reads: "Hosted at [Owner Full Name], 814 Pine Ave — private phone 555-0199, gate code 4491!"',
                isBug: true,
                goodMsg: 'Sharp catch! Real personal names, a private home address, phone number, and gate code broke both the zero-personal-names and privacy rules!'
              },
              {
                html: 'Zero external CDN libraries; all icons are emoji and inline SVG.',
                isBug: false,
                hint: 'Zero external libraries and SVG/emoji art match the order!'
              }
            ],
            nextLabel: 'Next Inspection (#2) →'
          },
          {
            type: 'inspect',
            prompt: 'Inspection 2 of 3 — Settings & Cost Check: An agent finished setting up a workspace and says "100% safe and free!" Spot the sneaky setting that breaks the hard cost line!',
            orderBox: '<strong>Original Order:</strong> Zero spending, no API keys in repo, AI Credit Overages stays on Never.',
            winIcon: '🛡️',
            winTitle: 'Finished Deliverable #2 • Workspace Config',
            winBg: 'linear-gradient(90deg, #9a3412 0%, #ea580c 100%)',
            checkLabel: 'Flag Mismatch! 🔎',
            items: [
              {
                html: '<code>.gitignore</code> excludes local logs and temporary files.',
                isBug: false,
                hint: 'Ignoring local logs is good practice!'
              },
              {
                html: 'Project runs on free GitHub Pages from the <code>main</code> branch.',
                isBug: false,
                hint: 'Free GitHub Pages matches our cost line!'
              },
              {
                html: 'Setting toggled: <code>AI Credit Overages = Auto-Buy Extra Credits When Empty</code>.',
                isBug: true,
                goodMsg: 'Caught red-handed! AI Credit Overages MUST stay on Never — when a bar empties, we swap to Home Base or wait for refill!'
              }
            ],
            nextLabel: 'Final Inspection (#3) →'
          },
          {
            type: 'inspect',
            prompt: 'Inspection 3 of 3 — Test Claim Check: A builder writes "All 5 levels tested and passed!" Look closely at the proof on disk and spot the fake claim!',
            orderBox: '<strong>Original Order:</strong> Nothing is called done until it is actually run, tested, and pushed to GitHub.',
            winIcon: '📋',
            winTitle: 'Finished Deliverable #3 • Handoff Evidence',
            winBg: 'linear-gradient(90deg, #9a3412 0%, #ea580c 100%)',
            checkLabel: 'Flag Mismatch! 🔎',
            items: [
              {
                html: '<code>git log</code> shows clean commits pushed to <code>origin/main</code>.',
                isBug: false,
                hint: 'Pushed commits on origin/main are real proof!'
              },
              {
                html: 'Handoff says "All 5 levels passed!" — but Level 4 and Level 5 files do not even exist in the repo yet!',
                isBug: true,
                goodMsg: 'Inspector Pro! Always check what is ACTUALLY on disk and actually runs — never trust a claim without real proof!'
              },
              {
                html: '<code>PROJECT.md</code> lists the live test URL cleanly.',
                isBug: false,
                hint: 'Recording the live test URL in PROJECT.md matches the order!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     a7 — FINAL PROJECT: Ship Something! (Earns "AI Hand" Badge!)
     Uses EVERY tier's skills: Idea & Safety -> Sketch & Lane -> Relay ->
     Home Base Local Test -> Inspect & Ship Live!
     ======================================================================== */
  var a7 = {
    id: 'a7',
    tier: 'advanced',
    number: 7,
    isBoss: true,
    badgeId: 'ai-hand',
    icon: '🚀',
    title: 'Final Project: Ship Something!',
    tagline: 'Idea → Sketch → Relay → Home Base Test → Ship Live!',
    introMood: 'excited',
    introSpeech: 'This is it — the Grand Finale of AI Quest! Pick a real mini-project and take it ALL the way from Idea → AI Studio Sketch → Priority Lane → Relay to Home Base → Local Test → Live Share to earn your AI Hand badge!',
    startLabel: 'Pick My Final Project →',
    takeaway: 'You now know the complete modern AI workflow from scratch to shipping: stay safe, prompt clearly, pick the right tool and priority lane, rotate through the GitHub Shelf and Home Base, verify before trusting, and ship live!',
    mount: function (ctx) {
      var barLabels = ['1. Idea', '2. Sketch', '3. Relay', '4. Test', '5. Ship'];
      var trackInfo = {
        tools: {
          name: 'Neighborhood Tool Library',
          icon: '🔧',
          repo: 'tool-library-app / main',
          url: 'https://example.github.io/tool-library/',
          safeIdea: 'A free offline borrowing tracker for shared block tools (ladder, rake, pressure washer) with zero private info.',
          riskyIdea: 'A tool tracker that stores every neighbor\'s driver\'s license number and bank card on a public page.',
          bugCheck: 'Return-date badge displays cleanly on every tool card',
          bugFail: 'Missing return-date badge on Ladder card!',
          bugFix: 'Add the clean "Return by Sunday" badge to the Ladder card'
        },
        recipes: {
          name: 'Family Recipe Box',
          icon: '🍲',
          repo: 'recipe-box-app / main',
          url: 'https://example.github.io/recipe-box/',
          safeIdea: 'A fast offline kitchen recipe box with big phone tap buttons, ingredient checklists, and zero personal info.',
          riskyIdea: 'A recipe box requiring paid monthly logins and pasting my home Wi-Fi password into chat.',
          bugCheck: 'Cooking timer preset buttons respond on phone tap',
          bugFail: '15-minute timer button had a broken click label!',
          bugFix: 'Wire the 15-minute timer preset button cleanly'
        },
        trails: {
          name: 'Weekend Trail Finder',
          icon: '🥾',
          repo: 'trail-finder-app / main',
          url: 'https://example.github.io/trail-finder/',
          safeIdea: 'An offline park trail guide with distance tags, easy/moderate badges, and a packing checklist.',
          riskyIdea: 'A trail app that broadcasts my live home address and buys paid map credits automatically.',
          bugCheck: 'Trail difficulty pill shows "Easy Loop" accurately',
          bugFail: 'Easy 1-mile pond path was mislabeled "Extreme Cliff Climb"!',
          bugFix: 'Correct the pond path label to "Easy Flat Loop"'
        }
      };

      E().runMission(ctx, {
        steps: [
          {
            type: 'chooseTrack',
            mood: 'excited',
            goal: 'Grand Finale: Choose the mini-project you want to ship from start to finish!',
            prompt: 'Pick ONE mini-project below to guide through every single skill you learned across Beginner, Intermediate, and Advanced:',
            tracks: [
              { id: 'tools', icon: '🔧', title: 'Neighborhood Tool Library', desc: 'Track shared block tools offline.' },
              { id: 'recipes', icon: '🍲', title: 'Family Recipe Box', desc: 'Big-button kitchen recipe cards.' },
              { id: 'trails', icon: '🥾', title: 'Weekend Trail Finder', desc: 'Easy park loops & packing list.' }
            ]
          },
          function (mState) {
            var t = trackInfo[mState.track];
            return {
              type: 'pick',
              bossBar: { labels: barLabels, active: 0 },
              mood: 'shield',
              prompt: 'Stage 1 (Idea & Safety — Beginner Skill): Before building "' + t.name + '", lock in the safe, clear project idea!',
              choices: [
                {
                  icon: t.icon,
                  label: t.safeIdea,
                  sub: 'Clear details, zero personal names, zero private info, zero spend',
                  correct: true,
                  goodMsg: 'Clean and safe! Now let us sketch Version 1 and pick the right priority lane.'
                },
                {
                  icon: '🚨',
                  label: t.riskyIdea,
                  sub: 'Contains private info or paid extras!',
                  correct: false,
                  hint: 'Remember Beginner Level 7 and our hard cost line: keep private info out and never add paid services!'
                }
              ],
              nextLabel: 'Sketch in AI Studio & Pick Lane →'
            };
          },
          function (mState) {
            var t = trackInfo[mState.track];
            return {
              type: 'pick',
              bossBar: { labels: barLabels, active: 1 },
              mood: 'happy',
              prompt: 'Stage 2 (Sketch & Priority Lane — Intermediate + Advanced): You sketched Version 1 of "' + t.name + '" in AI Studio and pushed it to GitHub. Now it needs a full multi-file build — which lane do you assign?',
              scene: {
                appMockup: {
                  title: '🏗️ AI Studio • ' + t.name + ' (v1 Sketch)',
                  heroHtml: '<strong>' + t.icon + ' ' + t.name + '</strong> — Ready for full build!',
                  features: ['📱 Mobile-friendly big tap buttons', '💾 Saves offline on device', '🪶 Zero external libraries']
                },
                energyStrip: {
                  stations: [
                    { icon: '⚡', name: 'Antigravity', pct: 85, status: 'Strong Cloud' },
                    { icon: '🧵', name: 'Small Free Lane', pct: 30, status: 'Tiny Tweaks Only' },
                    { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Ready' }
                  ]
                }
              },
              choices: [
                {
                  icon: '🚀',
                  label: 'Assign the big multi-file build to Antigravity (Strong Cloud Lane) with a crisp brief!',
                  sub: 'Right lane for a big core build',
                  correct: true,
                  goodMsg: 'Great dispatch! Antigravity starts planning and building your full app cleanly.'
                },
                {
                  icon: '🪫',
                  label: 'Squeeze the whole multi-file project into a tiny free lane with a small bar.',
                  sub: 'Would run dry halfway!',
                  correct: false,
                  hint: 'Match big jobs to your strong lane so they do not stall halfway!'
                }
              ],
              nextLabel: 'Uh-Oh — Check the Energy Bar! →'
            };
          },
          function (mState) {
            var t = trackInfo[mState.track];
            return {
              type: 'pick',
              bossBar: { labels: barLabels, active: 2 },
              mood: 'thinking',
              prompt: 'Stage 3 (The Swap Relay): Antigravity built 90% of "' + t.name + '" and now its cloud bar is flashing RED LOW! Execute the clean relay to Home Base!',
              scene: {
                energyStrip: {
                  stations: [
                    { icon: '⚡', name: 'Antigravity', pct: 10, active: true, status: 'LOW! Stop Clean' },
                    { icon: '📦', name: 'GitHub Hub', kind: 'hub', status: 'Hub Shelf' },
                    { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Ready!' }
                  ]
                },
                handoffBoard: {
                  repo: t.repo,
                  projectState: '90% Built — Cloud Bar Low',
                  noteHtml: '<strong>Baton Step:</strong> Save cleanly, update HANDOFF.md, and pass to Home Base!'
                }
              },
              choices: [
                {
                  icon: '📦',
                  label: 'Stop clean, commit & push to the GitHub Shelf, write what is done & left in HANDOFF.md, and pick up at Home Base!',
                  sub: 'Zero lost work, zero overages, seamless baton pass',
                  correct: true,
                  goodMsg: 'Textbook swap! Home Base pulls "' + t.name + '" right off the GitHub Shelf.'
                },
                {
                  icon: '💸',
                  label: 'Flip AI Credit Overages ON and pay extra to keep going.',
                  sub: 'Never spend extra money!',
                  correct: false,
                  hint: 'AI Credit Overages ALWAYS stays on Never — relay through GitHub to Home Base instead!'
                }
              ],
              nextLabel: 'Run Home Base Local Test →'
            };
          },
          function (mState) {
            var t = trackInfo[mState.track];
            return {
              type: 'localTest',
              bossBar: { labels: barLabels, active: 3 },
              promptRun: 'Stage 4 (Home Base Test & Verify): Never trust "done" without checking! Tap Run Local Test on your Home PC to inspect "' + t.name + '".',
              promptFix: 'Good thing you checked! Home Base caught 1 mismatch against your order. Patch it right here!',
              promptRerun: 'Patched! Re-run the local test to confirm every single check turns green!',
              goodMsg: 'Every single check passed green at Home Base!',
              passSummary: '"' + t.name + '" is tested, verified, offline-ready, and zero-error!',
              scene: {
                energyStrip: {
                  stations: [
                    { icon: '⚡', name: 'Antigravity', pct: 60, status: 'Refilling' },
                    { icon: '📦', name: 'GitHub Hub', kind: 'hub', status: 'Synced' },
                    { icon: '🏠', name: 'Home Base', kind: 'home', active: true, status: '∞ Verifying' }
                  ]
                }
              },
              checks: [
                { label: 'Loads offline on phone & desktop with zero errors', failsInitially: false, passDetail: 'Zero overflow, zero console errors ✓' },
                { label: t.bugCheck, failsInitially: true, failDetail: t.bugFail, passDetail: 'Matches original order 100% ✓' },
                { label: 'Zero personal names, zero paid keys, saves locally', failsInitially: false, passDetail: 'All safety & lightweight rules pass ✓' }
              ],
              fixes: [
                { label: t.bugFix, correct: true },
                { label: 'Ship it anyway and hope nobody notices the bug', correct: false, hint: 'Inspect & fix BEFORE shipping — never trust an unfixed bug!' }
              ],
              nextLabel: 'Push & Ship It Live! →'
            };
          },
          function (mState) {
            var t = trackInfo[mState.track];
            return {
              type: 'pick',
              bossBar: { labels: barLabels, active: 4 },
              mood: 'celebrate',
              prompt: 'Stage 5 (Ship Something!): All local tests are GREEN! Take the final step to publish "' + t.name + '" free so you can open it on your phone anywhere!',
              scene: {
                handoffBoard: {
                  repo: t.repo,
                  projectState: 'All Tests Green — Ready to Ship!',
                  noteHtml: '<strong>Final Checklist:</strong> ✓ Safe & lightweight • ✓ Local tests green • ✓ Ready for GitHub Pages!'
                }
              },
              choices: [
                {
                  icon: '🚀',
                  label: 'Push final build to GitHub, update PROJECT.md + HANDOFF.md with the free GitHub Pages test link, and celebrate!',
                  sub: 'Free hosting, reachable on phone & PC, clean baton for future updates',
                  correct: true,
                  goodMsg: 'SHIPPED!! You took "' + t.name + '" from a blank idea all the way to a tested, live app using EVERY skill across all three lands of AI Quest!'
                },
                {
                  icon: '🗑️',
                  label: 'Delete the repo instead of pushing it.',
                  sub: 'Nooo — ship your awesome work!',
                  correct: false,
                  hint: 'Push it to GitHub and turn on the free Pages link to ship it cleanly!'
                }
              ],
              nextLabel: '🏆 Claim AI Hand Badge!'
            };
          }
        ],
        summary: function (mState) {
          var t = trackInfo[mState.track] || trackInfo.tools;
          return (
            '<div class="app-mockup" style="text-align:left;">' +
              '<div class="app-mock-bar"><span class="am-dot d1"></span><span class="am-dot d2"></span><span class="am-dot d3"></span><span class="am-title">🚀 SHIPPED LIVE • ' + t.name + '</span></div>' +
              '<div class="app-mock-screen">' +
                '<div class="am-hero"><strong>' + t.icon + ' ' + t.name + '</strong> — Verified &amp; Live!</div>' +
                '<div class="app-mock-list">' +
                  '<div class="app-mock-item">✅ Safe, lightweight, zero personal names &amp; zero spend</div>' +
                  '<div class="app-mock-item">✅ Sketched in AI Studio → Built in Strong Lane → Relayed via GitHub</div>' +
                  '<div class="app-mock-item">✅ Tested &amp; fixed at Home Base → Pushed to GitHub Pages!</div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }
      });
    }
  };

  window.AITeacher.advancedLevels.push(a1, a2, a3, a4, a5, a6, a7);
})();
