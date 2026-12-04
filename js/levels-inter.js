/* ==========================================================================
   js/levels-inter.js — Intermediate Town (10 Levels + Getting Handy Badge)
   Covers:
   i1  Build Your Own Helper (Gems)
   i2  Deep Research (Report & Source Check)
   i3  Your Own Notebook (Gemini Notebook / NotebookLM)
   i4  The Right Door (Gmail, Docs, Search AI Mode, Gemini App)
   i5  First Build in AI Studio (Build & Remix)
   i6  Bench Tour: Chat & Thinkers (ChatGPT, Claude, Grok, DeepSeek)
   i7  Bench Tour: App & UI Builders (GitHub Copilot, Bolt, Lovable, v0)
   i8  Making Media with Flow (Pillowfort Sketch + Flow Storyboard)
   i9  Home Base & The GitHub Shelf (First Local PC & Hub Lessons)
   i10 Boss: First Relay Handover (Energy Bar -> GitHub -> Home Base -> Badge)
   Zero personal names anywhere. No invented prices or quotas.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};
  window.AITeacher.intermediateLevels = [];

  var E = function () { return window.AITeacher.engine; };

  /* ========================================================================
     i1 — Build Your Own Helper (Gems)
     ======================================================================== */
  var i1 = {
    id: 'i1',
    tier: 'intermediate',
    number: 1,
    icon: '💎',
    title: 'Build Your Own Helper (Gems)',
    tagline: 'Save instructions once so your mini-Gemini remembers',
    introMood: 'excited',
    introSpeech: 'Welcome to Intermediate Town! Tired of typing the same rules into Gemini every time? A Gem is your own custom mini-Gemini with saved instructions. Let us assemble one and put it to work!',
    startLabel: 'Build a Gem →',
    takeaway: 'Gems let you save a role, clear rules, and tone once — so every new chat with that Gem starts ready to go without repeating yourself.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'assemble',
            mood: 'happy',
            keeper: { icon: '🕰️', station: 'Gem Workshop', name: 'Crystal Clockmaker', role: 'Saved-Rules Keeper', color: '#7c3aed' },
            prompt: 'Step 1: Assemble a "Meal-Prep Helper" Gem by tapping the 3 helpful instruction cards. Skip the messy trap card!',
            leftTitle: 'Gem Saved Instructions',
            rightTitle: 'Gem Card Preview',
            baseText: 'Custom Gem Rules:',
            meterName: 'Gem Setup',
            needed: 3,
            cards: [
              { id: 'role', tag: 'Role', text: 'Act as a friendly weeknight dinner planner', short: 'Friendly dinner planner', helpful: true, icon: '🍳', previewLabel: 'Role: Weeknight Dinner Planner' },
              { id: 'rule1', tag: 'Rule', text: 'Keep every recipe under 30 minutes with common ingredients', short: 'Under 30 min, everyday food', helpful: true, icon: '⏱️', previewLabel: 'Rule: Under 30 mins & simple ingredients' },
              { id: 'rule2', tag: 'Format', text: 'Always end with a short grouped grocery list', short: 'Include grocery list', helpful: true, icon: '🛒', previewLabel: 'Format: Short grocery list included' },
              { id: 'trap', tag: 'Watch out!', text: 'Write random poems instead of answering the question', helpful: false, trapMsg: 'Haha! Random poems will make dinner planning harder. Pick clear rules you want the Gem to follow every single time!' }
            ],
            appMockTitle: '💎 Gem: Weeknight Meal Helper',
            appMockHero: '<strong>Saved Instructions Active</strong> — No need to re-type these!',
            goodMsg: 'Your Gem is saved! Now every time you open it, it already knows your rules.',
            nextLabel: 'Put Your Gem to Work →'
          },
          {
            type: 'pick',
            mood: 'excited',
            prompt: 'Step 2: Now open your saved Gem on a busy Tuesday! Because your rules are ALREADY saved inside it, which quick message is all you need to send?',
            scene: {
              toolWindow: {
                icon: '💎',
                title: 'Meal-Prep Helper Gem',
                badge: 'Rules Saved ✓',
                headerBg: 'linear-gradient(90deg, #6d28d9 0%, #8b5cf6 100%)',
                bodyHtml: '<div class="chat-msg ai" style="max-width:100%;">Ready! I remember your rules: under 30 minutes, everyday ingredients, plus a short grocery list. What is in your kitchen tonight?</div>'
              }
            },
            choices: [
              {
                icon: '⚡',
                label: '"I have ground turkey, bell peppers, and rice — what is for dinner?"',
                sub: 'Short and fast — the Gem already knows your time & list rules!',
                correct: true,
                goodMsg: 'Boom! Because the Gem holds your saved rules, one short line gets you a 25-minute stuffed-pepper skillet AND a tidy grocery list!'
              },
              {
                icon: '📜',
                label: 'Re-type a 3-paragraph explanation of every rule from scratch again.',
                sub: 'Takes way longer every single day',
                correct: false,
                hint: 'That is the old way! A Gem already stores your rules so you only have to type today\'s quick question.'
              },
              {
                icon: '🗑️',
                label: 'Delete the Gem and start a blank chat with zero rules.',
                sub: 'Loses all your saved setup',
                correct: false,
                hint: 'Keep your Gem! The whole point of a Gem is reusing your saved instructions whenever you need them.'
              }
            ],
            solvedScene: {
              toolWindow: {
                icon: '💎',
                title: 'Meal-Prep Helper Gem',
                badge: 'Auto-Formatted ✓',
                headerBg: 'linear-gradient(90deg, #6d28d9 0%, #8b5cf6 100%)',
                bodyHtml:
                  '<div class="chat-msg user" style="margin-bottom:8px;">I have ground turkey, bell peppers, and rice — what is for dinner?</div>' +
                  '<div class="chat-msg ai" style="max-width:100%;"><strong>25-Min Skillet Pepper Bowls</strong><br>• Brown turkey with diced peppers & garlic (12 min).<br>• Stir in cooked rice & tomato sauce (8 min).<br><strong>🛒 Quick List:</strong> Garlic, canned tomato sauce, shredded cheese.</div>'
              }
            }
          }
        ]
      });
    }
  };

  /* ========================================================================
     i2 — Deep Research
     ======================================================================== */
  var i2 = {
    id: 'i2',
    tier: 'intermediate',
    number: 2,
    icon: '📚',
    title: 'Deep Research',
    tagline: 'Ask for a full report and check where its facts came from',
    introMood: 'detective',
    introSpeech: 'Need more than a quick reply? Gemini Deep Research goes out, reads across many web pages, and builds a full report with sources. First pick a job worth a full report — then inspect its sources!',
    startLabel: 'Open Research Desk →',
    takeaway: 'Use Deep Research for big multi-part topics that need comparison and sources — and always click and check where a report\'s key facts came from.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'pick',
            mood: 'thinking',
            prompt: 'Step 1: Deep Research takes a few minutes because it reads lots of sources and writes a full report. Which question below is actually WORTH launching Deep Research for?',
            scene: {
              keeper: { icon: '🦉', station: 'Deep Research Desk', name: 'Archivist Owl', role: 'Report & Citation Keeper', color: '#2563eb' }
            },
            choices: [
              {
                icon: '⏰',
                label: '"What time is it right now?"',
                sub: 'One-second quick lookup',
                correct: false,
                hint: 'Waiting for a whole multi-page report just to check the clock is overkill! Look for the big comparison question.'
              },
              {
                icon: '⛺',
                label: '"Compare beginner-friendly state parks within 3 hours: camping rules, best seasons, and family trails."',
                sub: 'Big multi-part research across many official pages',
                correct: true,
                goodMsg: 'Spot on! Comparing several parks, rules, and seasons across official pages is exactly where Deep Research shines.'
              },
              {
                icon: '➕',
                label: '"What is 14 + 29?"',
                sub: 'Instant mental math',
                correct: false,
                hint: 'Simple math takes half a second in regular chat — save Deep Research for big topics with lots of pages to read!'
              }
            ],
            nextLabel: 'Inspect the Finished Report →'
          },
          {
            type: 'inspect',
            prompt: 'Step 2: Deep Research finished your State Park Report with source links! Read the 3 lines below and flag the ONE line with a shaky, untrusted source.',
            orderBox: '<strong>Goal:</strong> Only trust park fees, trail rules, and safety facts backed by official or reliable sources.',
            winIcon: '📚',
            winTitle: 'Deep Research Report • Sources Check',
            winBg: 'linear-gradient(90deg, #1d4ed8 0%, #0284c7 100%)',
            checkLabel: 'Flag Shaky Source! 🔎',
            items: [
              {
                html: '<strong>Pine Ridge Park:</strong> Tent sites allow quiet hours starting at 10 PM.<br><span style="font-size:0.84rem;color:#15803d;">🔗 Source: Official State Parks Department (.gov)</span>',
                isBug: false,
                hint: 'An official State Parks (.gov) site is a strong, primary source for park rules!'
              },
              {
                html: '<strong>Cedar Creek Trail:</strong> Flat 2-mile loop marked open for strollers and easy walking.<br><span style="font-size:0.84rem;color:#15803d;">🔗 Source: Official Park Trail Map & Ranger Bulletin</span>',
                isBug: false,
                hint: 'The official park trail map and ranger bulletin are trustworthy sources!'
              },
              {
                html: '<strong>Secret Free Cabin Pass:</strong> Tell the gate ranger a secret riddle to stay free all summer!<br><span style="font-size:0.84rem;color:#b91c1c;">🔗 Source: Random unverified forum rumor from 6 years ago (no official page)</span>',
                isBug: true,
                goodMsg: 'Sharp eye! Deep Research shows its sources so YOU can judge them — an old random rumor is never a match for an official park site.'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     i3 — Your Own Notebook (Gemini Notebook / NotebookLM)
     ======================================================================== */
  var i3 = {
    id: 'i3',
    tier: 'intermediate',
    number: 3,
    icon: '📓',
    title: 'Your Own Notebook',
    tagline: 'Feed Gemini Notebook your own pages — get audio, cards & quizzes',
    introMood: 'happy',
    introSpeech: 'NotebookLM — now called Gemini Notebook — is special: you feed it YOUR own notes, manuals, or handouts, and it answers ONLY from those pages! It can even turn them into a podcast-style audio overview, flashcards, or a quiz.',
    startLabel: 'Open Gemini Notebook →',
    takeaway: 'Gemini Notebook stays grounded in YOUR uploaded pages (not random internet guesses) and turns them into audio overviews, flashcards, quizzes, or slides.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'assemble',
            mood: 'happy',
            keeper: { icon: '🦊', station: 'Gemini Notebook', name: 'Binder Fox', role: 'Your-Pages Librarian', color: '#059669' },
            prompt: 'Step 1: You are studying a new home smoker & grill setup. Load the 3 relevant source pages into your notebook (skip the unrelated file!).',
            leftTitle: 'Sources Loaded',
            rightTitle: 'Notebook Shelf',
            baseText: 'My Grill Notebook:',
            meterName: 'Sources Ready',
            needed: 3,
            cards: [
              { id: 's1', tag: 'PDF Manual', text: 'Owner Manual: Safe Setup & Heat Dial Guide', short: 'Owner Manual', helpful: true, icon: '📘', previewLabel: '📘 Owner Manual (Heat Dial & Safety)' },
              { id: 's2', tag: 'My Notes', text: 'Wood Chip Flavor Chart (Apple, Hickory, Cherry)', short: 'Wood Chip Chart', helpful: true, icon: '📝', previewLabel: '📝 Wood Chip Flavor Chart' },
              { id: 's3', tag: 'Checklist', text: 'Grill Cleaning & Grease Tray Checklist', short: 'Cleaning Checklist', helpful: true, icon: '✅', previewLabel: '✅ Cleaning & Care Checklist' },
              { id: 'trap', tag: 'Unrelated!', text: '2019 Lawn Mower Tire Receipt', helpful: false, trapMsg: 'Keep your notebook focused! Mixing in unrelated receipts clutters your sources.' }
            ],
            appMockTitle: '📓 Gemini Notebook • Backyard Grill',
            appMockHero: '<strong>Grounded in YOUR Sources Only</strong>',
            goodMsg: 'Nice! All 3 of your own grill pages are loaded in the notebook.',
            nextLabel: 'Ask Your Notebook →'
          },
          {
            type: 'pick',
            mood: 'detective',
            prompt: 'Step 2: You ask your notebook: "What is the best local pizza shop downtown?" Remember — Gemini Notebook ONLY answers from the 3 grill pages you gave it! What should happen?',
            scene: {
              toolWindow: {
                icon: '📓',
                title: 'Gemini Notebook • Sources Active (3)',
                badge: 'Your Pages Only',
                headerBg: 'linear-gradient(90deg, #047857 0%, #10b981 100%)',
                bodyHtml: '<div style="font-weight:700;">Loaded pages: 📘 Owner Manual • 📝 Wood Chip Chart • ✅ Cleaning Checklist</div>'
              }
            },
            choices: [
              {
                icon: '📄',
                label: 'It tells you that your 3 uploaded pages do not mention downtown pizza shops.',
                sub: 'Stays strictly faithful to your sources',
                correct: true,
                goodMsg: 'Exactly! That is why Gemini Notebook is so trustworthy for manuals, class handouts, and notes — it sticks to YOUR pages.'
              },
              {
                icon: '🎲',
                label: 'It invents a fake pizza restaurant name and pretends it was on page 4.',
                sub: 'Makes up an outside answer',
                correct: false,
                hint: 'Nope! Unlike a wild guess, Gemini Notebook is built to stay grounded in your own uploaded sources.'
              }
            ],
            nextLabel: 'Pick a Study Format →'
          },
          {
            type: 'pick',
            mood: 'excited',
            prompt: 'Step 3: You learn best by LISTENING while you walk or drive. Which Gemini Notebook feature turns your 3 grill pages into something you can listen to like a friendly show?',
            choices: [
              {
                icon: '🎧',
                label: 'Audio Overview (Podcast-Style Summary)',
                sub: 'Two friendly voices talk through your own notes out loud!',
                correct: true,
                goodMsg: 'Awesome! Audio Overview turns your dry manual and notes into a lively audio discussion — and you can also generate Flashcards, a Quiz, or Slides anytime!'
              },
              {
                icon: '🖨️',
                label: 'Print 200 blank white sheets of paper',
                sub: 'Not an audio feature',
                correct: false,
                hint: 'Look for the button that lets you LISTEN to your notes!'
              },
              {
                icon: '🔒',
                label: 'Lock the notebook so nobody can open it',
                sub: 'Does not help you learn',
                correct: false,
                hint: 'Gemini Notebook can turn your pages into an Audio Overview, Flashcards, or a Quiz — pick the listening one!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     i4 — The Right Tool for the Job (Gmail, Docs, Search AI Mode, Gemini App)
     ======================================================================== */
  var i4 = {
    id: 'i4',
    tier: 'intermediate',
    number: 4,
    icon: '🧭',
    title: 'The Right Tool for the Job',
    tagline: 'Route everyday jobs to Gmail, Docs, Search AI Mode, or Gemini',
    introMood: 'happy',
    introSpeech: 'On Google AI Pro, AI is not only in one app — it also lives right inside Gmail, Google Docs, and AI Mode in Search! Route each everyday job below through the right door.',
    startLabel: 'Open the Switchboard →',
    takeaway: 'Use AI inside Gmail for email replies, inside Docs for editing documents, AI Mode in Search for live web comparisons, and the Gemini app for open-ended chats, Gems, and deep work.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'route',
            mood: 'thinking',
            keeper: { icon: '🎛️', station: 'Google AI Switchboard', name: 'Switchboard Bot', role: 'Door Router', color: '#ea580c' },
            prompt: 'Tap the best Google AI door for this job!',
            destinations: [
              { id: 'gmail', icon: '📧', label: 'AI in Gmail', sub: 'Emails & replies' },
              { id: 'docs', icon: '📄', label: 'AI in Docs', sub: 'Write & polish docs' },
              { id: 'search', icon: '🔎', label: 'Search AI Mode', sub: 'Live web lookups' },
              { id: 'gemini', icon: '✨', label: 'Gemini App', sub: 'Main chat & Gems' }
            ],
            items: [
              {
                icon: '📩',
                text: 'A long email thread from a contractor has 12 replies — you need a quick summary and polite reply right in your inbox.',
                target: 'gmail',
                goodMsg: 'Right door! AI built right into Gmail summarizes the thread and drafts your reply without copying anything out.',
                hint: 'You are already reading an email thread — pick the tool built right inside your inbox!'
              },
              {
                icon: '📝',
                text: 'You are writing a 2-page community yard-sale flyer in Google Docs and want to tighten up the wording.',
                target: 'docs',
                goodMsg: 'Spot on! AI inside Google Docs helps draft, rewrite, and tighten paragraphs right on the page.',
                hint: 'Look at where the document already lives — there is AI help built directly inside Docs!'
              },
              {
                icon: '🌤️',
                text: 'You want to check today\'s local hardware store hours and compare live web results for cordless drills.',
                target: 'search',
                goodMsg: 'Nice! AI Mode in Google Search pulls live web info and links together right in Search.',
                hint: 'When you need live web pages, store hours, and shopping links, AI Mode in Search is the fastest door!'
              },
              {
                icon: '💎',
                text: 'You want to brainstorm weekend gift ideas, steer them back and forth, and save a reusable Gem helper.',
                target: 'gemini',
                goodMsg: 'Exactly! The main Gemini app is home base for open back-and-forth chats, custom Gems, and Deep Research.',
                hint: 'For open-ended brainstorming and saving custom Gems, open the main Gemini app!'
              },
              {
                icon: '📬',
                text: 'Turn rough bullet notes inside a new email draft into a warm RSVP message to send right now.',
                target: 'gmail',
                goodMsg: 'Smooth! "Help me write" inside Gmail polishes email drafts right where you hit Send.',
                hint: 'Since you are drafting an email to send immediately, AI in Gmail is right at your fingertips!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     i5 — First Build in AI Studio (Build & Remix)
     ======================================================================== */
  var i5 = {
    id: 'i5',
    tier: 'intermediate',
    number: 5,
    icon: '🏗️',
    title: 'First Build in AI Studio',
    tagline: 'Describe a small app in the browser and remix version 1',
    introMood: 'excited',
    introSpeech: 'Welcome to the Google AI Studio sketch pad! You do not need to write code by hand to start an idea — describe what you want in plain words, watch Version 1 appear, and remix it!',
    startLabel: 'Enter AI Studio →',
    takeaway: 'Google AI Studio lets you sketch a working first version of an app in your browser using plain words, then remix it one clear tweak at a time.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'assemble',
            mood: 'happy',
            keeper: { icon: '🦫', station: 'Google AI Studio', name: 'Blueprint Beaver', role: 'Browser Sketch-Pad Keeper', color: '#0284c7' },
            prompt: 'Step 1: Describe a tiny "Garage Tool Tracker" app in plain words by tapping the 3 clear feature cards. Watch Version 1 appear on the right!',
            leftTitle: 'Your Plain-Word App Idea',
            rightTitle: 'AI Studio Live Preview',
            baseText: 'Build a clean mobile app:',
            meterName: 'Version 1 Build',
            needed: 3,
            cards: [
              { id: 'c1', tag: 'Main List', text: 'Big button list of tools (Drill, Saw, Level) with In / Lent Out toggle', short: 'Tool In/Out toggles', helpful: true, icon: '🔧', previewLabel: '🔧 Big Tool List: Drill [In] • Saw [Out] • Level [In]' },
              { id: 'c2', tag: 'Quick Note', text: 'Short note box for where a tool was put (like "Red Shelf")', short: 'Shelf location note', helpful: true, icon: '📍', previewLabel: '📍 Location Tag: "Top Red Shelf"' },
              { id: 'c3', tag: 'Save Local', text: 'Save the list on the device so it stays after reload', short: 'Save automatically', helpful: true, icon: '💾', previewLabel: '💾 Auto-Saved on Device' },
              { id: 'trap', tag: 'Too Much!', text: 'Require a paid cloud billing server and 15 login screens', helpful: false, trapMsg: 'Whoa — keep Version 1 light and free! Never add paid servers or giant login walls to a simple tracker.' }
            ],
            appMockTitle: '🏗️ AI Studio • Garage Tool Tracker v1',
            appMockHero: '<strong>Version 1 Appeared!</strong> Clean, light, runs right in the browser.',
            goodMsg: 'Version 1 is alive in AI Studio! Now let us remix it with one quick improvement.',
            nextLabel: 'Remix Version 1 →'
          },
          {
            type: 'pick',
            mood: 'excited',
            prompt: 'Step 2 (Remix!): Version 1 works, and you notice it is hard to find one tool when your list gets long. Pick the clearest remix request for AI Studio!',
            scene: {
              appMockup: {
                title: '🏗️ AI Studio • Garage Tool Tracker v1',
                heroHtml: '<strong>24 tools listed...</strong> scrolling takes a while!',
                features: ['🔧 Cordless Drill — Red Shelf', '🪚 Hand Saw — Pegboard', '📏 Tape Measure — Bench Drawer']
              }
            },
            choices: [
              {
                icon: '🔎',
                label: '"Keep everything working, and add a big Search box at the top to filter tools by name."',
                sub: 'One clear, specific remix change',
                correct: true,
                goodMsg: 'Nailed the remix! Asking to keep what works and adding ONE clear upgrade at a time is the secret to building smoothly in AI Studio.'
              },
              {
                icon: '🌪️',
                label: '"Throw away the whole app and rebuild it into a space video game."',
                sub: 'Destroys your working app',
                correct: false,
                hint: 'Your tool tracker already works! Remix means making a targeted upgrade, not starting over.'
              },
              {
                icon: '❓',
                label: '"Make it better somehow."',
                sub: 'Too vague for AI Studio to know what you want',
                correct: false,
                hint: 'Remember Beginner Level 3 — specific details ("add a Search box at the top") beat vague wishes!'
              }
            ],
            solvedScene: {
              appMockup: {
                title: '🏗️ AI Studio • Garage Tool Tracker v1.1 (Remixed!)',
                heroHtml: '<div style="background:#fff;border:2px solid #3b82f6;border-radius:10px;padding:6px 10px;font-weight:800;color:#1d4ed8;">🔎 Search tools... [Drill]</div>',
                features: ['🔧 Cordless Drill — Red Shelf (In ✅)']
              }
            }
          }
        ]
      });
    }
  };

  /* ========================================================================
     i6 — Bench Tour: Chat & Careful Thinkers (ChatGPT, Claude, Grok, DeepSeek)
     ======================================================================== */
  var i6 = {
    id: 'i6',
    tier: 'intermediate',
    number: 6,
    icon: '🧠',
    title: 'Bench Tour: Chat & Thinkers',
    tagline: 'Visit ChatGPT, Claude, Grok, and DeepSeek stations',
    introMood: 'excited',
    introSpeech: 'Gemini is not the only helper in town! Intermediate Town has a whole builder bench. Visit 4 chat-and-thinking stations — ChatGPT, Claude, Grok, and DeepSeek — try each one, and learn when to pick it!',
    startLabel: 'Visit the 4 Stations →',
    takeaway: 'Every bench helper has a sweet spot: ChatGPT (strong all-around chat & code), Claude (long, careful work), Grok (quick, plain-spoken fixes), and DeepSeek (careful step-by-step reasoning).',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'pick',
            mood: 'happy',
            prompt: 'Station 1 of 4 — ChatGPT (strong chat-and-code builder): You want a tiny calculator snippet for splitting a restaurant bill with tip. Pick the best prompt for ChatGPT!',
            scene: {
              keeper: { icon: '🤖', station: 'ChatGPT Station', name: 'All-Rounder Droid', role: 'Strong Chat & Code Builder', color: '#10a37f' },
              toolWindow: {
                icon: '💬',
                title: 'ChatGPT • Practice Workbench',
                badge: 'Chat + Code',
                headerBg: 'linear-gradient(90deg, #059669 0%, #10b981 100%)',
                bodyHtml: 'Ready to chat or write clean code! Give me a clear job.'
              }
            },
            choices: [
              {
                icon: '🧮',
                label: '"Write a tiny offline HTML bill-splitter with total, tip %, and number of people."',
                sub: 'Clear, self-contained chat-and-code request',
                correct: true,
                goodMsg: 'Clean! ChatGPT shines as a strong all-around chat and code builder.'
              },
              {
                icon: '🙈',
                label: '"Guess what number I am thinking of with zero clues."',
                sub: 'Does not build your tool',
                correct: false,
                hint: 'Give ChatGPT the real bill-splitter job with clear inputs!'
              }
            ],
            nextLabel: 'Next Station: Claude →'
          },
          {
            type: 'pick',
            mood: 'happy',
            prompt: 'Station 2 of 4 — Claude (great at long, careful work): You have a long 5-section project plan and want careful, thorough feedback without shortcuts. How do you put Claude to work?',
            scene: {
              keeper: { icon: '🐢', station: 'Claude Station', name: 'Craftsman Tortoise', role: 'Long & Careful Work Keeper', color: '#c2410c' },
              toolWindow: {
                icon: '📜',
                title: 'Claude • Careful Studio',
                badge: 'Deep & Careful',
                headerBg: 'linear-gradient(90deg, #b45309 0%, #ea580c 100%)',
                bodyHtml: 'Slow is smooth, smooth is fast. Share the full plan and tell me what to check carefully.'
              }
            },
            choices: [
              {
                icon: '🔍',
                label: '"Read all 5 sections carefully, list any missing steps, and tighten unclear instructions."',
                sub: 'Uses Claude\'s strength for long, careful review',
                correct: true,
                goodMsg: 'Spot on! Claude is a powerhouse when a job needs long, patient, careful attention to detail.'
              },
              {
                icon: '🏃',
                label: '"Skip reading half of it and just reply with one random emoji."',
                sub: 'Wastes careful review ability',
                correct: false,
                hint: 'Claude excels at reading long work carefully — ask it to check all 5 sections thoroughly!'
              }
            ],
            nextLabel: 'Next Station: Grok →'
          },
          {
            type: 'pick',
            mood: 'happy',
            prompt: 'Station 3 of 4 — Grok (quick, plain-spoken code helper): A button on your tiny webpage is not centering and you want a fast, plain-English answer without fluff. Tap the right move!',
            scene: {
              keeper: { icon: '🐇', station: 'Grok Station', name: 'Quick-Spark Hare', role: 'Fast Plain-Spoken Helper', color: '#334155' },
              toolWindow: {
                icon: '⚡',
                title: 'Grok • Quick Fix Desk',
                badge: 'Fast & Plain',
                headerBg: 'linear-gradient(90deg, #1e293b 0%, #475569 100%)',
                bodyHtml: 'Show me the stuck CSS line — I will give you the straight fix right away.'
              }
            },
            choices: [
              {
                icon: '🎯',
                label: '"Here are my 4 lines of CSS — in plain English, why is my button stuck on the left?"',
                sub: 'Direct question for a fast, plain-spoken fix',
                correct: true,
                goodMsg: 'Zip! Grok gives you the straight, plain-spoken fix (`display:block; margin:0 auto;` or flex center) in seconds.'
              },
              {
                icon: '📚',
                label: '"Write a 40-page history of web browsers from 1991 first."',
                sub: 'Slow and off-topic',
                correct: false,
                hint: 'Use Grok for quick, straight-to-the-point code help!'
              }
            ],
            nextLabel: 'Next Station: DeepSeek →'
          },
          {
            type: 'pick',
            mood: 'detective',
            prompt: 'Station 4 of 4 — DeepSeek (careful reasoner): Your score counter gives 1 star when mistakes = 0, and 3 stars when mistakes = 5 — totally backwards! Ask DeepSeek to trace the logic step by step.',
            scene: {
              keeper: { icon: '🦡', station: 'DeepSeek Station', name: 'Lantern Badger', role: 'Step-by-Step Reasoner', color: '#2563eb' },
              toolWindow: {
                icon: '🔦',
                title: 'DeepSeek • Reasoning Bench',
                badge: 'Step-by-Step Logic',
                headerBg: 'linear-gradient(90deg, #1e40af 0%, #2563eb 100%)',
                bodyHtml: '<code>if (mistakes === 0) stars = 1; else stars = 3;</code><br><em>Hmm... let us trace that line by line!</em>'
              }
            },
            choices: [
              {
                icon: '🧩',
                label: '"Walk through this rule step by step, spot why it is flipped, and show the fixed logic."',
                sub: 'Perfect match for careful reasoning & fact-checking logic',
                correct: true,
                goodMsg: 'Logic fixed! DeepSeek traces `mistakes === 0 -> 3 stars` step by step so hidden bugs cannot slip past.'
              },
              {
                icon: '🎨',
                label: '"Ignore the backwards math and just paint the screen neon pink."',
                sub: 'Leaves the logic bug broken',
                correct: false,
                hint: 'DeepSeek is your careful reasoner — ask it to walk through the logic step by step!'
              }
            ],
            nextLabel: 'Quick Match Challenge →'
          },
          {
            type: 'route',
            mood: 'excited',
            prompt: 'Final Check: Match each quick job to the station you just visited!',
            destinations: [
              { id: 'chatgpt', icon: '🤖', label: 'ChatGPT', sub: 'All-round chat & code' },
              { id: 'claude', icon: '🐢', label: 'Claude', sub: 'Long, careful work' },
              { id: 'grok', icon: '🐇', label: 'Grok', sub: 'Quick plain-spoken fix' },
              { id: 'deepseek', icon: '🦡', label: 'DeepSeek', sub: 'Step-by-step logic' }
            ],
            items: [
              {
                icon: '📜',
                text: 'Carefully edit and organize a long, detailed multi-chapter workshop guide.',
                target: 'claude',
                goodMsg: 'Yes! Long, careful work is right in Claude\'s wheelhouse.',
                hint: 'Which station keeper was the Craftsman Tortoise for long, careful work?'
              },
              {
                icon: '🔦',
                text: 'Check a tricky math rule step by step to find why two totals do not match.',
                target: 'deepseek',
                goodMsg: 'Right! DeepSeek is built for careful step-by-step reasoning and checking.',
                hint: 'Which station was the step-by-step reasoner (Lantern Badger)?'
              },
              {
                icon: '⚡',
                text: 'Get a quick, plain-spoken answer on why a one-line script gave an error.',
                target: 'grok',
                goodMsg: 'Quick and clear — Grok fits fast plain-spoken code fixes!',
                hint: 'Remember Quick-Spark Hare — fast, plain-spoken code help!'
              },
              {
                icon: '💬',
                text: 'Brainstorm features and draft a clean all-around starter script in chat.',
                target: 'chatgpt',
                goodMsg: 'Great match! ChatGPT is a strong everyday chat-and-code builder.',
                hint: 'Pick the All-Rounder Droid for strong general chat-and-code work!'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     i7 — Bench Tour: Rapid App & UI Builders (Copilot, Bolt, Lovable, v0)
     ======================================================================== */
  var i7 = {
    id: 'i7',
    tier: 'intermediate',
    number: 7,
    icon: '🛠️',
    title: 'Bench Tour: App & UI Builders',
    tagline: 'Visit GitHub Copilot, Bolt, Lovable, and v0 stations',
    introMood: 'excited',
    introSpeech: 'Time to visit the second half of the builder bench! Meet 4 tools made for coding faster and shaping great-looking screens: GitHub Copilot, Bolt, Lovable, and v0.',
    startLabel: 'Visit the 4 Builders →',
    takeaway: 'GitHub Copilot finishes lines beside you as you type; Bolt builds fast in the browser; Lovable makes friendly, good-looking web apps; v0 crafts polished screens and buttons.',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'pick',
            mood: 'happy',
            prompt: 'Station 1 of 4 — GitHub Copilot (sits beside you while you write and finishes your lines): You start typing a greeting line in your editor. Accept the right Copilot suggestion!',
            scene: {
              keeper: { icon: '🦅', station: 'GitHub Copilot Station', name: 'Co-Pilot Falcon', role: 'Beside-You Line Finisher', color: '#0f172a' },
              toolWindow: {
                icon: '⌨️',
                title: 'Code Editor • Copilot Inline Suggestion',
                badge: 'Tab to Accept',
                headerBg: 'linear-gradient(90deg, #0f172a 0%, #334155 100%)',
                bodyHtml: '<code>function greetPlayer(stars) {<br>&nbsp;&nbsp;<span style="color:#64748b;">// Copilot ghost text waiting...</span><br>}</code>'
              }
            },
            choices: [
              {
                icon: '✅',
                label: 'return "Great job! You earned " + stars + " stars!";',
                sub: 'Clean, accurate line completion',
                correct: true,
                goodMsg: 'Accepted! GitHub Copilot watches what you are typing and suggests the next line — you still stay the pilot and check every suggestion!'
              },
              {
                icon: '💥',
                label: 'deleteAllMySavedProgressForever();',
                sub: 'Whoa — bad line!',
                correct: false,
                hint: 'Always read Copilot\'s ghost text before hitting Tab — never accept a line that breaks your app!'
              }
            ],
            nextLabel: 'Next Station: Bolt →'
          },
          {
            type: 'pick',
            mood: 'happy',
            prompt: 'Station 2 of 4 — Bolt (fast in-browser builder): Describe a quick kitchen timer so Bolt spins up a working version right in the browser!',
            scene: {
              keeper: { icon: '⚡', station: 'Bolt Station', name: 'Lightning Forge Bot', role: 'Fast In-Browser Builder', color: '#0284c7' },
              appMockup: {
                title: '⚡ Bolt • In-Browser Builder',
                heroHtml: '<strong>Describe it → Watch it appear fast!</strong>',
                features: ['⏱️ Waiting for your prompt...']
              }
            },
            choices: [
              {
                icon: '⏱️',
                label: '"Make a big-button kitchen timer with 5, 10, and 15 minute presets and a Start/Reset button."',
                sub: 'Fast, clear browser app description',
                correct: true,
                goodMsg: 'Flash! Bolt spins up a working kitchen timer right in your browser in moments.'
              },
              {
                icon: '🌫️',
                label: '"Make... something... with buttons maybe?"',
                sub: 'Too vague to build cleanly',
                correct: false,
                hint: 'Bolt builds super fast when you give it clear buttons and features!'
              }
            ],
            solvedScene: {
              appMockup: {
                title: '⚡ Bolt • Kitchen Timer (Live!)',
                heroHtml: '<div style="font-size:1.4rem;font-weight:900;text-align:center;">⏱️ 10:00</div>',
                features: ['[ 5 min ]  [ 10 min ]  [ 15 min ]', '▶ Start Timer   ↺ Reset']
              }
            },
            nextLabel: 'Next Station: Lovable →'
          },
          {
            type: 'pick',
            mood: 'artist',
            prompt: 'Station 3 of 4 — Lovable (friendly builder for good-looking web apps): You want a warm, inviting community swap-meet webpage. Pick the best Lovable direction!',
            scene: {
              keeper: { icon: '🦊', station: 'Lovable Station', name: 'Studio Fox', role: 'Friendly Web-App Builder', color: '#db2777' },
              appMockup: {
                title: '💖 Lovable • Web App Studio',
                heroHtml: '<strong>Good-looking web apps made friendly!</strong>',
                features: ['🏡 Community Swap Meet — Saturday 9 AM']
              }
            },
            choices: [
              {
                icon: '🌸',
                label: '"Build a warm, friendly Community Swap Meet page with event cards, big readable text, and a clear map section."',
                sub: 'Playful, good-looking complete web app',
                correct: true,
                goodMsg: 'Looking sharp! Lovable is awesome for turning ideas into friendly, good-looking web apps quickly.'
              },
              {
                icon: '🧱',
                label: '"Put tiny gray text on a gray background with zero spacing."',
                sub: 'Hard to read and dull',
                correct: false,
                hint: 'Lovable shines at clean, friendly web apps — ask for big readable text and neat cards!'
              }
            ],
            nextLabel: 'Next Station: v0 →'
          },
          {
            type: 'pick',
            mood: 'artist',
            prompt: 'Station 4 of 4 — v0 (interface builder: polished screens & buttons): A phone screen has tiny cramped buttons that overlap. Ask v0 to polish the UI!',
            scene: {
              keeper: { icon: '🧵', station: 'v0 Station', name: 'Pixel Tailor', role: 'Screens & Buttons Specialist', color: '#4f46e5' },
              appMockup: {
                title: '🎨 v0 • Interface Tailor',
                heroHtml: '<strong>Before:</strong> <span style="font-size:0.74rem;background:#fee2e2;padding:2px 4px;">[Save][Del][Help][Back]</span> ← cramped!',
                features: ['Needs big tap-friendly buttons & clean layout!']
              }
            },
            choices: [
              {
                icon: '✨',
                label: '"Redesign this control bar with big thumb-friendly buttons, clear icons, high contrast, and clean spacing."',
                sub: 'Uses v0\'s UI & screen-polish superpower',
                correct: true,
                goodMsg: 'Crisp and clean! v0 specializes in polished interfaces, buttons, cards, and layouts.'
              },
              {
                icon: '🕳️',
                label: '"Hide all the buttons so nobody can tap anything."',
                sub: 'Breaks the screen!',
                correct: false,
                hint: 'v0 is all about making screens and buttons look sharp and easy to tap!'
              }
            ],
            nextLabel: 'Quick Match Challenge →'
          },
          {
            type: 'route',
            mood: 'excited',
            prompt: 'Final Check: Route each build job to Copilot, Bolt, Lovable, or v0!',
            destinations: [
              { id: 'copilot', icon: '🦅', label: 'GitHub Copilot', sub: 'Finishes lines as you type' },
              { id: 'bolt', icon: '⚡', label: 'Bolt', sub: 'Fast in-browser builder' },
              { id: 'lovable', icon: '🦊', label: 'Lovable', sub: 'Good-looking web apps' },
              { id: 'v0', icon: '🧵', label: 'v0', sub: 'Polished screens & buttons' }
            ],
            items: [
              {
                icon: '⌨️',
                text: 'Sit beside you inside your code editor and suggest the next line while you type.',
                target: 'copilot',
                goodMsg: 'Bingo! GitHub Copilot is your inline coding co-pilot.',
                hint: 'Which tool sits beside you in the editor finishing lines?'
              },
              {
                icon: '🎛️',
                text: 'Craft a crisp, modern dashboard card with clean spacing and polished buttons.',
                target: 'v0',
                goodMsg: 'Yes! v0 is the Pixel Tailor for sharp UI screens and buttons.',
                hint: 'Which builder focuses specifically on polished screens and buttons?'
              },
              {
                icon: '⚡',
                text: 'Describe a small calculator app and watch a working version pop up fast in the browser.',
                target: 'bolt',
                goodMsg: 'Right! Bolt is built for super-fast in-browser prototypes.',
                hint: 'Think of Lightning Forge Bot — fast in-browser app building!'
              },
              {
                icon: '💖',
                text: 'Spin up a friendly, good-looking neighborhood club website from plain words.',
                target: 'lovable',
                goodMsg: 'Spot on! Lovable specializes in friendly, good-looking web apps.',
                hint: 'Which station keeper was Studio Fox for friendly, good-looking web apps?'
              }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     i8 — Making Media with Flow (+ Pillowfort Sketch-First Idea)
     ======================================================================== */
  var i8 = {
    id: 'i8',
    tier: 'intermediate',
    number: 8,
    icon: '🎬',
    title: 'Making Media with Flow',
    tagline: 'Sketch an idea, order video shots, and fix the off one',
    introMood: 'artist',
    introSpeech: 'Want to make pictures and short video scenes? Sketch the idea visually first (like with Pillowfort), then direct your shots in Google Flow! Order your 3-shot story and fix the shot that came out wrong.',
    startLabel: 'Lights, Camera, Action →',
    takeaway: 'Great AI media starts with a visual sketch (like Pillowfort), then clear ordered shots in Flow — and if one shot looks off, re-direct just that shot!',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'pick',
            mood: 'artist',
            prompt: 'Step 1 (Sketch First): Before directing a video clip in Flow, why is sketching your rough scene as a quick picture first (like in Pillowfort) so helpful?',
            scene: {
              keeper: { icon: '🦢', station: 'Flow & Sketch Studio', name: 'Director Crane', role: 'Visual Storyboard Keeper', color: '#dc2626' }
            },
            choices: [
              {
                icon: '🖍️',
                label: 'It lets you see the layout and mood clearly before generating video shots.',
                sub: 'Visual-first planning saves time and gets better results',
                correct: true,
                goodMsg: 'Exactly! Seeing your rough picture first makes directing your shots in Flow way easier and more accurate.'
              },
              {
                icon: '🙈',
                label: 'Because videos should always be made totally blind with zero plan.',
                sub: 'Leads to random messy scenes',
                correct: false,
                hint: 'Planning a visual sketch first helps you get the exact scene you picture!'
              }
            ],
            nextLabel: 'Order Your 3 Flow Shots →'
          },
          {
            type: 'order',
            mood: 'excited',
            prompt: 'Step 2 (Direct the Storyboard): You are making a 10-second promo clip for a sunny morning farmers market. Tap the 3 Flow shots in story order (Beginning → Middle → End)!',
            displayOrder: [2, 0, 1],
            sequence: [
              { icon: '🌅', label: 'Opening Wide Shot', sub: 'Sunrise over colorful market tents opening up', hint: 'Start with the Opening Wide Shot that introduces the sunny morning market!' },
              { icon: '🍓', label: 'Close-Up Action', sub: 'Fresh berries and warm bread placed on wooden tables', hint: 'Next comes the middle Close-Up Action showing the fresh food!' },
              { icon: '😊', label: 'Happy Ending Shot', sub: 'Shoppers smiling with full baskets + "Open Saturday 8 AM!"', hint: 'Wrap up with the Happy Ending Shot and the Saturday sign!' }
            ],
            goodMsg: 'Great directing! Beginning, middle, and ending flow smoothly together.',
            nextLabel: 'Review the Generated Clip →'
          },
          {
            type: 'pick',
            mood: 'detective',
            prompt: 'Step 3 (Fix the Off Shot): Flow rendered your 3 shots — look at Shot 2! Something does not match your sunny farmers market. Pick the right director fix!',
            scene: {
              storyboard: {
                shots: [
                  { art: '🌅⛺', caption: 'Sunny market tents opening', tag: 'OK ✓' },
                  { art: '❄️🐧', caption: 'Blizzard penguins on icebergs?!', tag: 'OFF! ❌', glitch: true },
                  { art: '🧺😊', caption: 'Happy shoppers • Sat 8 AM', tag: 'OK ✓' }
                ]
              }
            },
            choices: [
              {
                icon: '🎬',
                label: '"Keep Shots 1 and 3! Replace Shot 2 with a bright warm close-up of fresh strawberries and bread on a wooden table."',
                sub: 'Fixes only the broken shot while keeping the good ones',
                correct: true,
                goodMsg: 'Cut and print! Re-directing just the one off shot keeps your good shots untouched and makes the whole clip shine!'
              },
              {
                icon: '🗑️',
                label: '"Delete Shots 1 and 3 and make the whole farmers market ad about icebergs."',
                sub: 'Wrong theme completely',
                correct: false,
                hint: 'Shots 1 and 3 look awesome — only fix Shot 2 so it matches the sunny market!'
              }
            ],
            solvedScene: {
              storyboard: {
                shots: [
                  { art: '🌅⛺', caption: 'Sunny market tents opening', tag: 'OK ✓', fixed: true },
                  { art: '🍓🥖', caption: 'Warm close-up: berries & bread', tag: 'FIXED! ✨', fixed: true },
                  { art: '🧺😊', caption: 'Happy shoppers • Sat 8 AM', tag: 'OK ✓', fixed: true }
                ]
              }
            }
          }
        ]
      });
    }
  };

  /* ========================================================================
     i9 — Meet Home Base & The GitHub Shelf (First Local PC & Hub Lessons)
     ======================================================================== */
  var i9 = {
    id: 'i9',
    tier: 'intermediate',
    number: 9,
    icon: '🏠',
    title: 'Home Base & The GitHub Shelf',
    tagline: 'Learn the town hub shelf and your always-ready local PC',
    introMood: 'happy',
    introSpeech: 'Before your first relay race, meet the two anchors of the whole town: the GitHub Shelf in the center of town (where every project lives) and Home Base — your own PC and local helper that NEVER runs out of allowance!',
    startLabel: 'Visit the Hub & Home Base →',
    takeaway: 'Every project lives on the GitHub Shelf so nothing is trapped on one device, and Home Base (your own PC & local helper) never runs out of cloud allowance — you can test and build there anytime!',
    mount: function (ctx) {
      E().runMission(ctx, {
        steps: [
          {
            type: 'pick',
            mood: 'happy',
            prompt: 'Lesson 1 — The GitHub Shelf: Why does every project live on the GitHub Shelf in the middle of town instead of only sitting on one builder\'s desk?',
            scene: {
              keeper: { icon: '🗿', station: 'GitHub Hub Shelf', name: 'Shelf-Keeper Golem', role: 'Central Project Hub', color: '#7c3aed' },
              handoffBoard: {
                repo: 'my-town-app / main',
                projectState: 'Saved & Safe on GitHub',
                noteHtml: '<strong>Why the Shelf matters:</strong> Every builder pulls the newest copy from here and saves finished work back here.'
              }
            },
            choices: [
              {
                icon: '📦',
                label: 'So any builder (cloud or Home Base) can pull the newest copy and nothing is ever lost on one machine!',
                sub: 'GitHub is the shared hub every handover passes through',
                correct: true,
                goodMsg: 'Exactly! If work is not saved and pushed to the GitHub Shelf, the next builder cannot see it.'
              },
              {
                icon: '🤫',
                label: 'So you can hide your project in a secret drawer where no other builder can reach it.',
                sub: 'Blocks handovers',
                correct: false,
                hint: 'The GitHub Shelf is for SHARING the newest copy cleanly across all your builders!'
              }
            ],
            nextLabel: 'Visit Home Base (Local PC) →'
          },
          {
            type: 'pick',
            mood: 'excited',
            prompt: 'Lesson 2 — Home Base (Your Local PC): Look at the energy bars below! Why does Home Base show "∞ Always Ready" even when a cloud builder\'s bar runs low?',
            scene: {
              keeper: { icon: '🏠', station: 'Home Base (Local PC)', name: 'Hearth Bot', role: 'Local Helper Keeper', color: '#0d9488' },
              energyStrip: {
                stations: [
                  { icon: '🏗️', name: 'Cloud Builder', pct: 18, status: 'Running Low!' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', status: 'Hub Shelf' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', active: true, status: '∞ Always Ready' }
                ]
              }
            },
            choices: [
              {
                icon: '🖥️',
                label: 'Because the local helper runs on your own PC at home — it is yours and never runs out of cloud allowance!',
                sub: 'Always available for building and testing',
                correct: true,
                goodMsg: 'You got it! Home Base is your own machine with your local helper — no cloud timer, no extra charges, always ready!'
              },
              {
                icon: '💳',
                label: 'Because it secretly buys expensive extra credits every minute.',
                sub: 'Never! Hard cost line says zero extra spend',
                correct: false,
                hint: 'Never spend extra money! Home Base runs locally on hardware you already own.'
              }
            ],
            nextLabel: 'Run Your First Local Test →'
          },
          {
            type: 'localTest',
            promptRun: 'Lesson 3 — First Home Base Test: Tap "Run Local Test on Home PC" to see how easy it is to test a project right at home!',
            promptFix: 'Aha! Your Home Base test caught 1 issue right away: the page title says "Untitled App" instead of "Town Checklist". Pick the right fix!',
            promptRerun: 'Patched! Now tap Re-Run Local Test to watch every check turn green!',
            goodMsg: 'All green on your own machine!',
            passSummary: 'Awesome! Testing at Home Base is fast, free, and shows you what is really working before you share it.',
            scene: {
              keeper: { icon: '🏠', station: 'Home Base (Local PC)', name: 'Hearth Bot', role: 'Local Test Bench', color: '#0d9488' }
            },
            checks: [
              { label: 'App opens offline in browser', failsInitially: false, passDetail: 'Loads cleanly with zero errors' },
              { label: 'Header shows "Town Checklist"', failsInitially: true, failDetail: 'Found "Untitled App" instead!', passDetail: 'Header reads "Town Checklist" ✓' },
              { label: 'Add-item button works on tap', failsInitially: false, passDetail: 'Button responds cleanly' }
            ],
            fixes: [
              { label: 'Update the header text to "Town Checklist"', correct: true },
              { label: 'Delete the header completely', correct: false, hint: 'The test wants the header to say "Town Checklist"!' }
            ]
          }
        ]
      });
    }
  };

  /* ========================================================================
     i10 — BOSS LEVEL: First Relay Handover (Earns "Getting Handy" Badge!)
     ======================================================================== */
  var i10 = {
    id: 'i10',
    tier: 'intermediate',
    number: 10,
    isBoss: true,
    badgeId: 'getting-handy',
    icon: '🏁',
    title: 'Boss: First Relay Handover',
    tagline: 'Pass the baton when a builder gets tired & earn Getting Handy!',
    introMood: 'excited',
    introSpeech: 'Intermediate Town Boss Challenge! You are building a Town Event Board when your first cloud builder\'s energy bar drops low! Save to the GitHub Shelf, write a clear handoff note, pass the baton to Home Base to finish & test, and claim your Getting Handy badge!',
    startLabel: 'Start the Relay! →',
    takeaway: 'When a cloud builder\'s energy bar runs low, you do not get stuck or pay extra: save to the GitHub Shelf, write what is done and what is left on the handoff board, and pass the baton to the next fresh builder or Home Base!',
    mount: function (ctx) {
      var bossLabels = ['1. Low Bar', '2. Save Hub', '3. Handoff', '4. Finish', '5. Ship'];
      E().runMission(ctx, {
        steps: [
          {
            type: 'pick',
            bossBar: { labels: bossLabels, active: 0 },
            mood: 'thinking',
            prompt: 'Stage 1: Oh! Your cloud builder (AI Studio) built the event list, and now its energy bar is flashing RED LOW! It waves you over. What is the smart move?',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '🏗️', name: 'AI Studio', pct: 12, active: true, status: 'LOW! Waving!' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', status: 'Ready' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Always Ready' }
                ]
              }
            },
            choices: [
              {
                icon: '🏁',
                label: 'Stop at this clean point and carry the project to the GitHub Shelf for a relay handover!',
                sub: 'Saves work cleanly before running dry',
                correct: true,
                goodMsg: 'Smart captain! Stopping clean BEFORE a bar hits zero keeps your project healthy and ready to hand over.'
              },
              {
                icon: '💸',
                label: 'Turn on paid overages and keep forcing the tired builder to run.',
                sub: 'Breaks our no-extra-spend rule!',
                correct: false,
                hint: 'Never buy extra credits or overages! Carry the project to the GitHub Shelf and relay to a fresh builder.'
              }
            ],
            nextLabel: 'Carry Project to GitHub Shelf →'
          },
          {
            type: 'pick',
            bossBar: { labels: bossLabels, active: 1 },
            mood: 'happy',
            prompt: 'Stage 2: You carry the Town Event Board to the GitHub Shelf in the middle of town. What must you do here so the next builder gets the newest copy?',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '🏗️', name: 'AI Studio', pct: 12, status: 'Resting' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', active: true, status: 'Save Here!' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Always Ready' }
                ]
              },
              handoffBoard: {
                repo: 'town-event-board / main',
                projectState: 'Unsaved local changes!',
                noteHtml: '<em>Waiting for commit & push...</em>'
              }
            },
            choices: [
              {
                icon: '☁️',
                label: 'Commit and push the newest files to the GitHub Shelf!',
                sub: 'Locks in the newest version for the next builder',
                correct: true,
                goodMsg: 'Saved on the shelf! Now the Town Event Board is safe and ready for any builder to pull.'
              },
              {
                icon: '🤞',
                label: 'Close the browser tab without saving and hope for the best.',
                sub: 'Loses your work!',
                correct: false,
                hint: 'If it is not committed and pushed to the GitHub Shelf, the next builder will only see an old copy!'
              }
            ],
            nextLabel: 'Write the Handoff Note →'
          },
          {
            type: 'pick',
            bossBar: { labels: bossLabels, active: 2 },
            mood: 'happy',
            prompt: 'Stage 3: Time to post your note on the Handoff Board! Which note lets the next builder pick up cold without guessing?',
            scene: {
              handoffBoard: {
                repo: 'town-event-board / main',
                projectState: 'Pushed to GitHub ✓',
                noteHtml: '<strong>HANDOFF.md — New Entry:</strong> Pick the clearest baton note below!'
              }
            },
            choices: [
              {
                icon: '📋',
                label: '"Done: Event list & header built. Left: Fix Saturday time badge & run local test. Watch out: Keep offline & no libraries."',
                sub: 'Clearly states what is done, what is left, and watch-outs',
                correct: true,
                goodMsg: 'Textbook baton note! Any builder can read those 3 lines and start immediately without wasting a second.'
              },
              {
                icon: '🤷',
                label: '"Did some stuff. Good luck!"',
                sub: 'Leaves the next builder totally guessing',
                correct: false,
                hint: 'A good handoff note always says plainly: what is DONE, what is LEFT, and any WATCH-OUTS!'
              }
            ],
            nextLabel: 'Hand Baton to Home Base →'
          },
          {
            type: 'localTest',
            bossBar: { labels: bossLabels, active: 3 },
            promptRun: 'Stage 4: Home Base pulls the project and reads your handoff note! Tap Run Local Test to check the Town Event Board.',
            promptFix: 'Caught it! Just like your handoff note said, the Saturday time badge is missing. Patch it right here at Home Base!',
            promptRerun: 'Patched! Re-run the local test to make sure everything passes green.',
            goodMsg: 'Home Base finished and verified the build!',
            passSummary: 'Every check passed at Home Base with zero cloud credits used!',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '🏗️', name: 'AI Studio', pct: 25, status: 'Recharging...' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', status: 'Synced ✓' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', active: true, status: '∞ Always Ready' }
                ]
              }
            },
            checks: [
              { label: 'Event list loads cleanly', failsInitially: false, passDetail: 'All 4 town events visible' },
              { label: 'Saturday 9 AM time badge visible', failsInitially: true, failDetail: 'Time badge missing on Event #1', passDetail: 'Saturday 9 AM badge displays cleanly ✓' },
              { label: 'Works offline on phone & desktop', failsInitially: false, passDetail: 'Zero external assets ✓' }
            ],
            fixes: [
              { label: 'Add the "Saturday • 9 AM" time badge to Event #1', correct: true },
              { label: 'Remove all events from the board', correct: false, hint: 'Just add the missing Saturday 9 AM badge!' }
            ],
            nextLabel: 'Push Back to GitHub & Claim Badge →'
          },
          {
            type: 'pick',
            bossBar: { labels: bossLabels, active: 4 },
            mood: 'celebrate',
            prompt: 'Stage 5: Home Base passed every test! One last step to finish the relay cleanly — where do you save the verified build so it is live and ready for the next turn?',
            scene: {
              energyStrip: {
                stations: [
                  { icon: '🏗️', name: 'AI Studio', pct: 95, status: 'Refilled! ✓' },
                  { icon: '📦', name: 'GitHub Hub', kind: 'hub', active: true, status: 'Final Push!' },
                  { icon: '🏠', name: 'Home Base', kind: 'home', status: '∞ Tests Green' }
                ]
              }
            },
            choices: [
              {
                icon: '🏆',
                label: 'Commit, push to the GitHub Shelf, and post "Verified & Done" on the Handoff Board!',
                sub: 'Completes the relay cleanly so everyone has the finished app',
                correct: true,
                goodMsg: 'YOU DID IT! You just completed your first full relay handover — Intermediate Town is mastered and Advanced Peaks awaits!'
              },
              {
                icon: '🗄️',
                label: 'Leave it only on the local PC and never push it back.',
                sub: 'Traps finished work on one machine',
                correct: false,
                hint: 'Remember the golden hub rule: if it is not pushed back to the GitHub Shelf, it does not exist for the rest of the team!'
              }
            ],
            nextLabel: '🏆 Claim Getting Handy Badge!'
          }
        ],
        summary: '<div class="handoff-board"><div class="hb-header"><span>🏁 First Relay Complete!</span><span class="hb-repo">town-event-board / main</span></div><div class="hb-note"><strong>Baton Trail:</strong> 🏗️ AI Studio (Low Bar) ➔ 📦 GitHub Shelf + Note ➔ 🏠 Home Base (Local Test & Fix) ➔ 📦 GitHub Shelf (Shipped!)</div></div>'
      });
    }
  };

  window.AITeacher.intermediateLevels.push(i1, i2, i3, i4, i5, i6, i7, i8, i9, i10);
})();
