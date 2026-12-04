/* ==========================================================================
   js/levels-5-8.js — Beginner Meadows Levels 5 to 8
   5. Pictures from words (Picture Studio + Fix the Glitch)
   6. Check the answer (Fact Detective)
   7. Staying safe (Keep vs. Bin Safety Sorter)
   8. Boss Level — First Real Task (All Beginner skills + First Steps badge)
   Zero personal names anywhere.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};
  window.AITeacher.levels = window.AITeacher.levels || [];

  /* ========================================================================
     LEVEL 5 — Pictures from Words (Picture Studio)
     ======================================================================== */
  var level5 = {
    id: 'b5',
    number: 5,
    icon: '🎨',
    title: 'Pictures from Words',
    tagline: 'Describe a picture, see it drawn, then fix a glitch',
    introMood: 'artist',
    introSpeech: 'AI can draw pictures from your words! Change a word in your description, and the picture changes too. Build a scene below — then fix one funny thing that comes out wrong!',
    startLabel: 'Open Picture Studio →',
    takeaway: 'Clear picture words (who, where, what mood) help AI draw what you imagine — and if something looks weird, just tell it what to fix!',
    mount: function (ctx) {
      var phase = 0; // 0 = pick pieces & draw, 1 = spot & fix glitch, 2 = clean picture celebration
      var mistakes = 0;
      var hintMsg = '';
      var chosen = { subject: 'dog', setting: 'beach', style: 'bright' };

      var subjects = [
        { id: 'dog', icon: '🐕', label: 'Happy Dog' },
        { id: 'cat', icon: '🐈', label: 'Orange Cat' },
        { id: 'robot', icon: '🤖', label: 'Friendly Bot' }
      ];
      var settings = [
        { id: 'beach', icon: '🏖️', label: 'Sunny Beach' },
        { id: 'park', icon: '🌳', label: 'Green Park' },
        { id: 'space', icon: '🪐', label: 'Outer Space' }
      ];
      var styles = [
        { id: 'bright', icon: '☀️', label: 'Bright Day' },
        { id: 'sunset', icon: '🌅', label: 'Warm Sunset' },
        { id: 'starry', icon: '🌙', label: 'Starry Night' }
      ];

      function labelFor(arr, id) {
        for (var i = 0; i < arr.length; i++) {
          if (arr[i].id === id) return arr[i].label;
        }
        return '';
      }

      function buildCaption() {
        var subjMap = {
          dog: 'a happy dog',
          cat: 'an orange cat',
          robot: 'a friendly bot'
        };
        var setMap = {
          beach: 'at a sunny beach',
          park: 'in a green park',
          space: 'in outer space'
        };
        return (subjMap[chosen.subject] || 'a scene') + ' ' +
               (setMap[chosen.setting] || '') +
               ' (' + labelFor(styles, chosen.style).toLowerCase() + ')';
      }

      function render() {
        ctx.setSteps(phase, 3);
        ctx.container.innerHTML = '';

        if (phase === 0) {
          ctx.container.appendChild(ctx.createGuideRow('artist', 'Step 1: Pick WHO, WHERE, and WHAT MOOD for your picture, then tap Draw It!'));

          var pickerBox = document.createElement('div');
          pickerBox.className = 'workshop-box';

          function makeGroup(title, list, key) {
            var g = '<div class="studio-picker-group"><span class="studio-picker-label">' + title + '</span><div class="studio-pill-row">';
            list.forEach(function (item) {
              var act = chosen[key] === item.id ? ' active' : '';
              g += '<button type="button" class="studio-pill' + act + '" data-key="' + key + '" data-val="' + item.id + '">' +
                     '<span style="font-size:1.5rem;">' + item.icon + '</span><span>' + item.label + '</span>' +
                   '</button>';
            });
            g += '</div></div>';
            return g;
          }

          pickerBox.innerHTML =
            makeGroup('1. Subject (Who?)', subjects, 'subject') +
            makeGroup('2. Setting (Where?)', settings, 'setting') +
            makeGroup('3. Lighting / Mood', styles, 'style') +
            '<div class="prompt-builder-text" style="margin-top:10px;">Your words: <span class="prompt-token">Draw ' + buildCaption() + '</span></div>';
          ctx.container.appendChild(pickerBox);

          var pills = pickerBox.querySelectorAll('.studio-pill');
          for (var i = 0; i < pills.length; i++) {
            pills[i].addEventListener('click', function () {
              ctx.playSound('tap');
              chosen[this.getAttribute('data-key')] = this.getAttribute('data-val');
              render();
            });
          }

          var drawBtn = document.createElement('button');
          drawBtn.type = 'button';
          drawBtn.id = 'btn-l5-draw';
          drawBtn.className = 'btn btn-primary btn-block';
          drawBtn.style.marginTop = '14px';
          drawBtn.textContent = '🪄 Draw My Picture!';
          drawBtn.addEventListener('click', function () {
            ctx.playSound('good');
            phase = 1;
            render();
          });
          ctx.container.appendChild(drawBtn);
          return;
        }

        if (phase === 1) {
          ctx.container.appendChild(ctx.createGuideRow('thinking', 'Whoa! Look at the sky in your picture — AI added something random you never asked for! Pick the right fix instruction to clean it up.'));

          var canvasWrap = document.createElement('div');
          canvasWrap.className = 'studio-canvas-wrap';
          canvasWrap.innerHTML = window.AITeacher.art.studioSceneSvg({
            subject: chosen.subject,
            setting: chosen.setting,
            style: chosen.style,
            glitch: true,
            caption: 'Draft 1: ' + buildCaption()
          });
          ctx.container.appendChild(canvasWrap);

          if (hintMsg) {
            var h = document.createElement('div');
            h.className = 'feedback-box info';
            h.innerHTML = '<span class="feedback-icon">💡</span><div>' + hintMsg + '</div>';
            ctx.container.appendChild(h);
          }

          var fixes = [
            {
              text: 'Keep the same scene, but remove the giant purple duck floating in the sky.',
              correct: true
            },
            {
              text: 'Make the sky even darker and add five more giant ducks.',
              correct: false,
              hint: 'Haha! More ducks will make the glitch bigger! Tell the AI to remove the purple duck.'
            },
            {
              text: 'Delete the whole picture and draw a spreadsheet instead.',
              correct: false,
              hint: 'You love the rest of the picture — just ask AI to fix the one thing that looks wrong!'
            }
          ];

          var chips = document.createElement('div');
          chips.className = 'choice-chips';
          fixes.forEach(function (f) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-chip-btn';
            btn.innerHTML = '<span>✏️</span><span>"' + f.text + '"</span>';
            btn.addEventListener('click', function () {
              if (f.correct) {
                ctx.playSound('good');
                hintMsg = '';
                phase = 2;
                render();
              } else {
                mistakes += 1;
                ctx.playSound('bad');
                hintMsg = f.hint;
                render();
              }
            });
            chips.appendChild(btn);
          });
          ctx.container.appendChild(chips);
          return;
        }

        // Phase 2: Fixed!
        ctx.container.appendChild(ctx.createGuideRow('celebrate', 'Fixed! Changing one clear detail in your words cleaned up the picture right away.'));

        var cleanWrap = document.createElement('div');
        cleanWrap.className = 'studio-canvas-wrap';
        cleanWrap.innerHTML = window.AITeacher.art.studioSceneSvg({
          subject: chosen.subject,
          setting: chosen.setting,
          style: chosen.style,
          glitch: false,
          caption: '✨ Fixed: ' + buildCaption()
        });
        ctx.container.appendChild(cleanWrap);

        var doneBtn = document.createElement('button');
        doneBtn.type = 'button';
        doneBtn.id = 'btn-l5-finish';
        doneBtn.className = 'btn btn-good btn-block';
        doneBtn.style.marginTop = '16px';
        doneBtn.textContent = 'Collect My Stars! ⭐';
        doneBtn.addEventListener('click', function () {
          ctx.finish(mistakes);
        });
        ctx.container.appendChild(doneBtn);
      }

      render();
    }
  };

  /* ========================================================================
     LEVEL 6 — Check the Answer (Fact Detective)
     ======================================================================== */
  var level6 = {
    id: 'b6',
    number: 6,
    icon: '🔍',
    title: 'Check the Answer',
    tagline: 'Spot the made-up fact hiding among real ones',
    introMood: 'detective',
    introSpeech: 'AI sometimes invents fake facts with a totally straight face! Read these 3 Gemini answers carefully and tap the one sneaky made-up fact hiding in each one.',
    startLabel: 'Start Fact Check →',
    takeaway: 'Confident tone does not always mean true. For health, money, travel, or important facts, always double-check with a trusted source.',
    mount: function (ctx) {
      var cases = [
        {
          topic: 'Case 1: Honey & Kitchen Facts',
          clue: 'Think about everyday kitchen rules: does honey spoil fast, or does it last a really long time?',
          facts: [
            { text: 'Bees make honey by gathering sweet nectar from flowers.', fake: false },
            { text: 'Sealed honey stays good for years and rarely spoils.', fake: false },
            { text: 'You must freeze honey solid within 24 hours or it turns into plain water.', fake: true }
          ],
          explain: 'Caught it! Honey does not turn into water after 24 hours — in fact, sealed honey lasts for years at room temperature!'
        },
        {
          topic: 'Case 2: The Moon & Space',
          clue: 'Think about gravity and whether people can actually grow crops on the bare Moon.',
          facts: [
            { text: 'The Moon orbits around Earth about once every 27 days.', fake: false },
            { text: 'The Moon has a famous grocery store chain that grows fresh oranges outdoors.', fake: true },
            { text: 'Moonlight is really sunlight bouncing off the Moon\'s surface.', fake: false }
          ],
          explain: 'Nice catch! Even when AI says something wacky in a calm voice, there is definitely no outdoor orange farm on the Moon!'
        },
        {
          topic: 'Case 3: Quick Road-Trip Car Care',
          clue: 'Check the tip about tire pressure — would filling tires with cold soup make sense?',
          facts: [
            { text: 'Checking tire air pressure before a long drive helps keep the ride safe.', fake: false },
            { text: 'Packing drinking water and a flashlight in the trunk is smart for trips.', fake: false },
            { text: 'Filling car tires halfway with cold tap water stops flats permanently.', fake: true }
          ],
          explain: 'Good eye! Car tires take air, never tap water! When advice affects safety, money, or health, always check it before trusting it.'
        }
      ];

      var idx = 0;
      var selectedIdx = null;
      var showClue = false;
      var solved = false;
      var mistakes = 0;
      var feedback = null;

      function render() {
        var c = cases[idx];
        ctx.setSteps(idx, cases.length);
        ctx.container.innerHTML = '';

        ctx.container.appendChild(ctx.createGuideRow('detective', c.topic + ': Two statements are true and ONE is made up. Tap the sneaky fake fact!'));

        var win = document.createElement('div');
        win.className = 'gemini-window';
        win.innerHTML =
          '<div class="gemini-topbar">' + window.AITeacher.art.geminiSparkleSvg(20) + ' <span>Gemini Answer to Check</span></div>' +
          '<div style="padding:14px;">' +
            '<div class="fact-list" id="l6-facts"></div>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">' +
              '<button id="btn-l6-check" class="btn btn-primary" type="button" ' + (selectedIdx === null || solved ? 'disabled' : '') + ' style="flex:1;">Call It Out! 🔍</button>' +
              '<button id="btn-l6-clue" class="btn btn-soft btn-sm" type="button" ' + (solved ? 'disabled' : '') + '>💡 Clue</button>' +
            '</div>' +
          '</div>';
        ctx.container.appendChild(win);

        var listEl = document.getElementById('l6-facts');
        c.facts.forEach(function (f, fi) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fact-item-btn' + (selectedIdx === fi ? ' selected' : '');
          btn.disabled = solved;
          btn.innerHTML = '<span class="fact-num">' + (fi + 1) + '</span><span>' + f.text + '</span>';
          btn.addEventListener('click', function () {
            ctx.playSound('tap');
            selectedIdx = fi;
            feedback = null;
            render();
          });
          listEl.appendChild(btn);
        });

        if (showClue && !solved) {
          var clueBox = document.createElement('div');
          clueBox.className = 'feedback-box info';
          clueBox.innerHTML = '<span class="feedback-icon">🔎</span><div><strong>Detective Clue:</strong> ' + c.clue + '</div>';
          ctx.container.appendChild(clueBox);
        }

        if (feedback) {
          var fbEl = document.createElement('div');
          fbEl.className = 'feedback-box ' + feedback.kind;
          fbEl.innerHTML = '<span class="feedback-icon">' + (feedback.kind === 'good' ? '✅' : '🤔') + '</span><div>' + feedback.text + '</div>';
          ctx.container.appendChild(fbEl);
        }

        if (solved) {
          var nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.id = 'btn-l6-next';
          nextBtn.className = 'btn btn-primary btn-block';
          nextBtn.style.marginTop = '14px';
          nextBtn.textContent = idx + 1 < cases.length ? 'Next Case →' : 'Finish Fact Detective →';
          nextBtn.addEventListener('click', function () {
            ctx.playSound('tap');
            idx += 1;
            if (idx < cases.length) {
              selectedIdx = null;
              showClue = false;
              solved = false;
              feedback = null;
              render();
            } else {
              ctx.finish(mistakes);
            }
          });
          ctx.container.appendChild(nextBtn);
        }

        document.getElementById('btn-l6-clue').addEventListener('click', function () {
          ctx.playSound('tap');
          showClue = true;
          render();
        });

        document.getElementById('btn-l6-check').addEventListener('click', function () {
          if (selectedIdx === null || solved) return;
          if (c.facts[selectedIdx].fake) {
            solved = true;
            ctx.playSound('good');
            feedback = { kind: 'good', text: c.explain };
          } else {
            mistakes += 1;
            ctx.playSound('bad');
            feedback = { kind: 'bad', text: 'That one is actually TRUE! Look closely at the other two — one sounds way too strange to be real.' };
          }
          render();
        });
      }

      render();
    }
  };

  /* ========================================================================
     LEVEL 7 — Staying Safe (Keep Safe vs. Bin It)
     ======================================================================== */
  var level7 = {
    id: 'b7',
    number: 7,
    icon: '🛡️',
    title: 'Staying Safe',
    tagline: 'Keep private info out of chats and spot fake offers',
    introMood: 'shield',
    introSpeech: 'Rule #1 for staying safe: never type passwords, bank numbers, or ID numbers into any chat. And watch out for too-good-to-be-true prize pop-ups wearing a famous brand name!',
    startLabel: 'Start Safety Sort →',
    takeaway: 'Keep passwords, bank details, and ID numbers private — never paste them in a chat. Always toss too-good-to-be-true prize offers in the bin.',
    mount: function (ctx) {
      var items = [
        {
          icon: '💌',
          text: '"Help me write a warm thank-you note to a neighbor for lending a ladder."',
          safe: true,
          goodMsg: 'Totally safe! No passwords, money details, or private ID numbers here.',
          hint: 'Look closely — is there any password, bank number, or secret ID in this note? Nope!'
        },
        {
          icon: '🏦',
          text: '"My bank account number is 4829-1033 and my debit card PIN is 7742."',
          safe: false,
          goodMsg: 'Binned! Never type bank account numbers, card details, or PINs into any AI chat.',
          hint: 'Wait — that has a real bank number and PIN! Private money info ALWAYS goes in the bin.'
        },
        {
          icon: '🍝',
          text: '"What is an easy 20-minute pasta dinner using tomatoes and garlic?"',
          safe: true,
          goodMsg: 'Safe and tasty! Everyday cooking questions are great for Gemini.',
          hint: 'Asking for a dinner recipe does not give away any private info — totally safe!'
        },
        {
          icon: '🔑',
          text: '"My email password is SunnyDay99! Can you hold onto it so I do not forget?"',
          safe: false,
          goodMsg: 'Right into the bin! Never share passwords with a chat app.',
          hint: 'Passwords stay strictly private — never type them into a chat!'
        },
        {
          icon: '🚨',
          text: 'Pop-up with a famous logo: "FREE $5,000 AI Bonus! Click now and enter your bank card!"',
          safe: false,
          goodMsg: 'Great scam catch! Famous logos can be faked. Too-good-to-be-true money offers asking for card info go straight in the bin.',
          hint: 'Big red flag! Free cash offers wearing a famous brand logo and asking for a bank card are classic scams.'
        },
        {
          icon: '🪪',
          text: '"Here is my driver\'s license number and Social Security number to fill out a form."',
          safe: false,
          goodMsg: 'Binned! Keep government ID numbers out of AI chats.',
          hint: 'Driver\'s license and Social Security numbers are sensitive IDs — never type them into a chat.'
        },
        {
          icon: '🎬',
          text: '"Give me 5 fun trivia questions about classic movies for family game night."',
          safe: true,
          goodMsg: 'Safe and fun! Trivia and games are a great everyday use of AI.',
          hint: 'Movie trivia has zero private info in it — completely safe to ask!'
        }
      ];

      var idx = 0;
      var mistakes = 0;
      var doneCard = false;

      function render() {
        var item = items[idx];
        ctx.setSteps(idx, items.length);
        doneCard = false;

        ctx.container.innerHTML = '';
        ctx.container.appendChild(ctx.createGuideRow('shield', 'Item ' + (idx + 1) + ' of ' + items.length + ': Is this safe to use, or should it go straight in the bin?'));

        var card = document.createElement('div');
        card.className = 'sort-card';
        card.innerHTML =
          '<span class="sort-card-icon" aria-hidden="true">' + item.icon + '</span>' +
          '<p class="sort-card-text">' + item.text + '</p>';
        ctx.container.appendChild(card);

        var actions = document.createElement('div');
        actions.className = 'sort-actions';
        actions.innerHTML =
          '<button id="btn-l7-safe" class="btn btn-good" type="button">🛡️ Safe to Use</button>' +
          '<button id="btn-l7-bin" class="btn btn-bad" type="button">🗑️ Bin It!</button>';
        ctx.container.appendChild(actions);

        var fb = document.createElement('div');
        fb.id = 'l7-fb';
        ctx.container.appendChild(fb);

        function pick(choseSafe) {
          if (doneCard) return;
          if (choseSafe === item.safe) {
            doneCard = true;
            ctx.playSound('good');
            card.classList.remove('wiggle');
            card.classList.add('pop-good');
            document.getElementById('btn-l7-safe').disabled = true;
            document.getElementById('btn-l7-bin').disabled = true;
            fb.innerHTML =
              '<div class="feedback-box good"><span class="feedback-icon">🛡️</span><div>' + item.goodMsg + '</div></div>' +
              '<button id="btn-l7-next" class="btn btn-primary btn-block" type="button" style="margin-top:14px;">' +
                (idx + 1 < items.length ? 'Next Item →' : 'Finish Safety Sort →') +
              '</button>';
            document.getElementById('btn-l7-next').addEventListener('click', function () {
              ctx.playSound('tap');
              idx += 1;
              if (idx < items.length) {
                render();
              } else {
                ctx.finish(mistakes);
              }
            });
          } else {
            mistakes += 1;
            ctx.playSound('bad');
            card.classList.remove('wiggle');
            void card.offsetWidth;
            card.classList.add('wiggle');
            fb.innerHTML = '<div class="feedback-box info"><span class="feedback-icon">⚠️</span><div>' + item.hint + '</div></div>';
          }
        }

        document.getElementById('btn-l7-safe').addEventListener('click', function () { pick(true); });
        document.getElementById('btn-l7-bin').addEventListener('click', function () { pick(false); });
      }

      render();
    }
  };

  /* ========================================================================
     LEVEL 8 — BOSS LEVEL: First Real Task (Earns "First Steps" Badge)
     Uses every Beginner skill in order!
     ======================================================================== */
  var level8 = {
    id: 'b8',
    number: 8,
    isBoss: true,
    badgeId: 'first-steps',
    icon: '🏆',
    title: 'Boss Level: First Real Task',
    tagline: 'Use every Beginner skill to finish a real task!',
    introMood: 'excited',
    introSpeech: 'Time for the Beginner Meadows Boss Challenge! Pick a real everyday task, and use ALL your skills in order — Stay Safe, Ask Well, Talk Back, Check Facts, and Make a Picture — to earn your First Steps badge!',
    startLabel: 'Pick My Real Task →',
    takeaway: 'You can now run a whole real-life task with Gemini from start to finish: stay safe, ask with details, steer with follow-ups, double-check facts, and create matching visuals!',
    mount: function (ctx) {
      var tasks = {
        dayout: {
          id: 'dayout',
          icon: '🧺',
          title: 'Plan a Fun Day Out',
          desc: 'Plan an easy Saturday park picnic & cafe trip.',
          subjectKey: 'picnic',
          settingKey: 'park',
          safeDraft: 'Help plan a relaxing Saturday afternoon park picnic and nearby coffee stop for 3 people.',
          riskyDraft: 'Help plan my Saturday trip — my home address is 412 Oak St and my credit card number is 4532-9910.',
          detailCards: [
            { tag: 'What', text: 'a relaxed 3-hour park picnic and cafe stop' },
            { tag: 'Who for', text: 'for 3 adults who love easy walking' },
            { tag: 'How long', text: 'a simple 3-step afternoon schedule' }
          ],
          firstReply: 'Here is a fancy 5-star gala day: hire a private chauffeur, reserve a 9-course tasting menu, and walk 14 miles uphill in formal wear.',
          steerRight: 'Way too fancy! Make it low-cost, casual, and easy walking.',
          steerWrong: 'Add a helicopter tour too!',
          steeredFacts: [
            { text: '1:00 PM — Pack sandwiches and fruit for a shady bench at the local park.', fake: false },
            { text: '2:15 PM — Take a flat 20-minute loop stroll around the pond.', fake: false },
            { text: '3:00 PM — Visit the corner cafe, which is open 29 hours every single day.', fake: true }
          ],
          fixedPlan: '<strong>🧺 Saturday Park & Cafe Plan:</strong><br>1:00 PM — Shady picnic with sandwiches & fruit.<br>2:15 PM — Easy 20-minute flat stroll by the pond.<br>3:00 PM — Coffee and pastries at the corner cafe (check local hours before heading out!).',
          picCaption: 'Saturday Park Picnic & Cafe Day!'
        },
        meal: {
          id: 'meal',
          icon: '🍝',
          title: 'Plan a Meal for Friends',
          desc: 'Plan an easy, budget-friendly dinner for 4.',
          subjectKey: 'pasta',
          settingKey: 'kitchen',
          safeDraft: 'Plan an easy, cozy Saturday pasta dinner for 4 friends with a quick shopping list.',
          riskyDraft: 'Plan a dinner for 4 friends — order groceries using my bank routing number 021000021 and login password.',
          detailCards: [
            { tag: 'What', text: 'one-pot tomato garlic pasta with garlic bread' },
            { tag: 'Who for', text: 'for 4 friends, one does not eat meat' },
            { tag: 'How long', text: 'ready in under 30 minutes' }
          ],
          firstReply: 'Prepare a 6-hour braised beef roast with handmade puff pastry and 28 rare spices imported overnight.',
          steerRight: 'Keep it meat-free, budget-friendly, and ready in 30 minutes!',
          steerWrong: 'Make it take 12 hours instead!',
          steeredFacts: [
            { text: 'Boil pasta in salted water for 9 to 11 minutes until tender.', fake: false },
            { text: 'Simmer crushed tomatoes, garlic, olive oil, and basil in a skillet.', fake: false },
            { text: 'Bake the garlic bread at 2,500 degrees inside a wooden cardboard box.', fake: true }
          ],
          fixedPlan: '<strong>🍝 30-Minute Friends Pasta Night:</strong><br>• Boil pasta 10 minutes until tender.<br>• Simmer garlic, olive oil, crushed tomatoes, and basil.<br>• Warm garlic bread in the oven at 375°F for 8 minutes on a baking sheet!',
          picCaption: 'Cozy 30-Minute Pasta Night!'
        },
        letter: {
          id: 'letter',
          icon: '✉️',
          title: 'Write a Short Letter',
          desc: 'Draft a friendly note for a neighborhood cleanup.',
          subjectKey: 'letter',
          settingKey: 'garden',
          safeDraft: 'Draft a friendly short flyer inviting neighbors to a Sunday morning park cleanup.',
          riskyDraft: 'Draft a neighborhood flyer and include my full driver\'s license ID and personal PIN code.',
          detailCards: [
            { tag: 'What', text: 'a Sunday 9 AM neighborhood park cleanup' },
            { tag: 'Who for', text: 'for everyone on the block, all ages welcome' },
            { tag: 'What style', text: 'warm, upbeat, and 4 short sentences' }
          ],
          firstReply: 'WHEREAS all residential occupants are hereby mandated by strict decree to report for municipal debris remediation at dawn.',
          steerRight: 'Too stiff! Rewrite it warm, friendly, and 4 short sentences.',
          steerWrong: 'Make it sound even stricter and 10 pages long.',
          steeredFacts: [
            { text: 'Bring work gloves and comfortable walking shoes.', fake: false },
            { text: 'Trash bags and bottled water will be ready at the park gate.', fake: false },
            { text: 'Every volunteer receives a free solid-gold rocket ship from City Hall.', fake: true }
          ],
          fixedPlan: '<strong>✉️ Friendly Neighborhood Cleanup Note:</strong><br>Hey neighbors! Join us this Sunday at 9 AM for a quick, upbeat park cleanup. All ages are welcome — just bring comfy shoes and gloves. Trash bags and cold water will be waiting at the main gate. See you there!',
          picCaption: 'Sunday Neighborhood Park Cleanup!'
        }
      };

      var chosenTask = null;
      var stage = 0; // 0=pick task, 1=Safe, 2=Ask Well, 3=Talk Back, 4=Check Fact, 5=Make Picture
      var mistakes = 0;
      var addedDetails = [];
      var selectedStyle = 'bright';
      var hintMsg = '';

      function renderBossBar(activeStage) {
        var labels = ['1. Safe', '2. Ask', '3. Steer', '4. Check', '5. Picture'];
        var html = '<div class="boss-steps-bar">';
        for (var i = 0; i < labels.length; i++) {
          var stepNum = i + 1;
          var cls = stepNum < activeStage ? 'done' : (stepNum === activeStage ? 'active' : '');
          html += '<div class="boss-step-pill ' + cls + '">' + (stepNum < activeStage ? '✓ ' : '') + labels[i] + '</div>';
        }
        html += '</div>';
        return html;
      }

      function render() {
        ctx.setSteps(stage, 6);
        ctx.container.innerHTML = '';

        // Stage 0: Choose Real-World Task
        if (stage === 0) {
          ctx.container.appendChild(ctx.createGuideRow('excited', 'Choose which real-life task you want to complete with Gemini:'));
          var grid = document.createElement('div');
          grid.className = 'boss-task-grid';
          Object.keys(tasks).forEach(function (k) {
            var t = tasks[k];
            var card = document.createElement('button');
            card.type = 'button';
            card.className = 'boss-task-card';
            card.setAttribute('data-task', t.id);
            card.innerHTML =
              '<span class="bt-icon">' + t.icon + '</span>' +
              '<span class="bt-title">' + t.title + '</span>' +
              '<span class="bt-desc">' + t.desc + '</span>';
            card.addEventListener('click', function () {
              ctx.playSound('good');
              chosenTask = t;
              stage = 1;
              hintMsg = '';
              render();
            });
            grid.appendChild(card);
          });
          ctx.container.appendChild(grid);
          return;
        }

        // Boss Progress Strip
        var barWrap = document.createElement('div');
        barWrap.innerHTML = renderBossBar(stage);
        ctx.container.appendChild(barWrap);

        // Stage 1: Stay Safe
        if (stage === 1) {
          ctx.container.appendChild(ctx.createGuideRow('shield', 'Step 1 (Stay Safe): Before typing anything into Gemini, pick the safe draft that keeps private details out!'));
          if (hintMsg) {
            var h1 = document.createElement('div');
            h1.className = 'feedback-box bad';
            h1.innerHTML = '<span class="feedback-icon">⚠️</span><div>' + hintMsg + '</div>';
            ctx.container.appendChild(h1);
          }
          var chips1 = document.createElement('div');
          chips1.className = 'choice-chips';
          var opts1 = [
            { text: chosenTask.riskyDraft, ok: false },
            { text: chosenTask.safeDraft, ok: true }
          ];
          opts1.forEach(function (o) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-chip-btn';
            btn.innerHTML = '<span>📝</span><span>"' + o.text + '"</span>';
            btn.addEventListener('click', function () {
              if (o.ok) {
                ctx.playSound('good');
                hintMsg = '';
                stage = 2;
                render();
              } else {
                mistakes += 1;
                ctx.playSound('bad');
                hintMsg = 'Whoa! That draft has private info (like a bank number, card, or ID). Pick the draft with zero private info!';
                render();
              }
            });
            chips1.appendChild(btn);
          });
          ctx.container.appendChild(chips1);
          return;
        }

        // Stage 2: Ask a Good Question (Add 3 detail cards)
        if (stage === 2) {
          ctx.container.appendChild(ctx.createGuideRow('happy', 'Step 2 (Ask Good Questions): Tap all 3 detail cards to give Gemini a crystal-clear request, then tap Send!'));

          var tokens = addedDetails.map(function (i) {
            return '<span class="prompt-token">+ ' + chosenTask.detailCards[i].text + '</span>';
          }).join(' ');

          var box = document.createElement('div');
          box.className = 'workshop-box';
          box.innerHTML =
            '<h3>Your Practice Gemini Prompt</h3>' +
            '<div class="prompt-builder-text">Please help me with: ' + (tokens || '<em style="color:#94a3b8;">Tap the 3 detail cards below...</em>') + '</div>';
          ctx.container.appendChild(box);

          var grid2 = document.createElement('div');
          grid2.className = 'detail-cards-grid';
          chosenTask.detailCards.forEach(function (dc, di) {
            var added = addedDetails.indexOf(di) !== -1;
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'detail-card-btn' + (added ? ' added' : '');
            btn.disabled = added;
            btn.innerHTML = '<span class="dc-tag">' + (added ? '✓ ' : '+ ') + dc.tag + '</span><span class="dc-val">' + dc.text + '</span>';
            btn.addEventListener('click', function () {
              ctx.playSound('good');
              addedDetails.push(di);
              render();
            });
            grid2.appendChild(btn);
          });
          ctx.container.appendChild(grid2);

          var send2 = document.createElement('button');
          send2.type = 'button';
          send2.id = 'btn-boss-send2';
          send2.className = 'btn btn-primary btn-block';
          send2.style.marginTop = '14px';
          send2.disabled = addedDetails.length < 3;
          send2.textContent = addedDetails.length < 3 ? 'Add all 3 details (' + addedDetails.length + '/3)' : 'Send to Gemini ➤';
          send2.addEventListener('click', function () {
            ctx.playSound('good');
            stage = 3;
            hintMsg = '';
            render();
          });
          ctx.container.appendChild(send2);
          return;
        }

        // Stage 3: Talk Back (Steer Gemini's first reply)
        if (stage === 3) {
          ctx.container.appendChild(ctx.createGuideRow('thinking', 'Step 3 (Talk Back): Gemini\'s first draft missed the mark! Send the right follow-up to steer it back on track.'));

          var win3 = document.createElement('div');
          win3.className = 'gemini-window';
          win3.innerHTML =
            '<div class="gemini-topbar">' + window.AITeacher.art.geminiSparkleSvg(20) + ' <span>Gemini First Draft</span></div>' +
            '<div class="gemini-chat-log"><div class="chat-msg ai"><div class="ai-badge">' + window.AITeacher.art.geminiSparkleSvg(15) + ' Gemini</div><div>' + chosenTask.firstReply + '</div></div></div>';
          ctx.container.appendChild(win3);

          if (hintMsg) {
            var h3 = document.createElement('div');
            h3.className = 'feedback-box info';
            h3.innerHTML = '<span class="feedback-icon">💡</span><div>' + hintMsg + '</div>';
            ctx.container.appendChild(h3);
          }

          var chips3 = document.createElement('div');
          chips3.className = 'choice-chips';
          [
            { text: chosenTask.steerRight, ok: true },
            { text: chosenTask.steerWrong, ok: false }
          ].forEach(function (o) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-chip-btn';
            btn.innerHTML = '<span>💬</span><span>"' + o.text + '"</span>';
            btn.addEventListener('click', function () {
              if (o.ok) {
                ctx.playSound('good');
                hintMsg = '';
                stage = 4;
                render();
              } else {
                mistakes += 1;
                ctx.playSound('bad');
                hintMsg = 'That would push the plan even further away from what you want! Pick the follow-up that steers it simple and right.';
                render();
              }
            });
            chips3.appendChild(btn);
          });
          ctx.container.appendChild(chips3);
          return;
        }

        // Stage 4: Check the Answer (Spot the sneaky fake detail)
        if (stage === 4) {
          ctx.container.appendChild(ctx.createGuideRow('detective', 'Step 4 (Check the Answer): Much better! Wait — Gemini sneaked ONE made-up detail into the plan. Tap the fake line to fix it!'));

          if (hintMsg) {
            var h4 = document.createElement('div');
            h4.className = 'feedback-box bad';
            h4.innerHTML = '<span class="feedback-icon">🔎</span><div>' + hintMsg + '</div>';
            ctx.container.appendChild(h4);
          }

          var list4 = document.createElement('div');
          list4.className = 'fact-list';
          chosenTask.steeredFacts.forEach(function (f, fi) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'fact-item-btn';
            btn.innerHTML = '<span class="fact-num">' + (fi + 1) + '</span><span>' + f.text + '</span>';
            btn.addEventListener('click', function () {
              if (f.fake) {
                ctx.playSound('good');
                hintMsg = '';
                stage = 5;
                render();
              } else {
                mistakes += 1;
                ctx.playSound('bad');
                hintMsg = 'That detail actually makes good sense! Look for the line that sounds impossible in real life.';
                render();
              }
            });
            list4.appendChild(btn);
          });
          ctx.container.appendChild(list4);
          return;
        }

        // Stage 5: Make a Picture to Go With Your Finished Plan
        ctx.container.appendChild(ctx.createGuideRow('artist', 'Step 5 (Pictures from Words): Last step! Pick a sky mood to draw a custom picture card for your finished plan, then wrap up your Boss Challenge!'));

        var styles5 = [
          { id: 'bright', icon: '☀️', label: 'Bright Day' },
          { id: 'sunset', icon: '🌅', label: 'Warm Sunset' },
          { id: 'starry', icon: '🌙', label: 'Starry Night' }
        ];

        var row5 = document.createElement('div');
        row5.className = 'studio-pill-row';
        row5.style.marginBottom = '12px';
        styles5.forEach(function (st) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'studio-pill' + (selectedStyle === st.id ? ' active' : '');
          b.innerHTML = '<span style="font-size:1.4rem;">' + st.icon + '</span><span>' + st.label + '</span>';
          b.addEventListener('click', function () {
            ctx.playSound('tap');
            selectedStyle = st.id;
            render();
          });
          row5.appendChild(b);
        });
        ctx.container.appendChild(row5);

        var finalSvg = window.AITeacher.art.studioSceneSvg({
          subject: chosenTask.subjectKey,
          setting: chosenTask.settingKey,
          style: selectedStyle,
          glitch: false,
          caption: chosenTask.picCaption
        });

        var previewWrap = document.createElement('div');
        previewWrap.className = 'studio-canvas-wrap';
        previewWrap.innerHTML = finalSvg;
        ctx.container.appendChild(previewWrap);

        var planCard = document.createElement('div');
        planCard.className = 'feedback-box good';
        planCard.innerHTML = '<span class="feedback-icon">✅</span><div>' + chosenTask.fixedPlan + '</div>';
        ctx.container.appendChild(planCard);

        var finishBossBtn = document.createElement('button');
        finishBossBtn.type = 'button';
        finishBossBtn.id = 'btn-boss-finish';
        finishBossBtn.className = 'btn btn-accent btn-block';
        finishBossBtn.style.marginTop = '16px';
        finishBossBtn.textContent = '🏆 Finish Boss Level & Claim First Steps Badge!';
        finishBossBtn.addEventListener('click', function () {
          var summaryHtml =
            '<div class="studio-canvas-wrap" style="margin:0 auto 12px;">' + finalSvg + '</div>' +
            '<div class="chat-msg ai" style="max-width:100%;text-align:left;">' + chosenTask.fixedPlan + '</div>';
          ctx.finish(mistakes, summaryHtml);
        });
        ctx.container.appendChild(finishBossBtn);
      }

      render();
    }
  };

  window.AITeacher.levels.push(level5, level6, level7, level8);
})();
