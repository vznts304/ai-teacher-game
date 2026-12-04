/* ==========================================================================
   js/levels-1-4.js — Beginner Meadows Levels 1 to 4
   1. What AI even is (Card Sorter)
   2. Your first conversation (Practice Gemini App)
   3. Asking good questions (Prompt Workshop)
   4. Talking back (3-Step Follow-up Steering)
   Zero personal names anywhere.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};
  window.AITeacher.levels = window.AITeacher.levels || [];

  /* ========================================================================
     LEVEL 1 — What AI Even Is
     ======================================================================== */
  var level1 = {
    id: 'b1',
    number: 1,
    icon: '🤖',
    title: 'What AI Even Is',
    tagline: 'Sort what is true about AI and what is not',
    introMood: 'happy',
    introSpeech: 'AI is a super-fast helper that has read a mountain of writing and guesses what words fit next. It is NOT a person, and it can be wrong! Let us sort 6 picture cards together.',
    startLabel: 'Start Card Sort →',
    takeaway: 'AI is a fast pattern-guessing tool, not a human. It helps you write and learn, has no feelings, and can still make mistakes.',
    mount: function (ctx) {
      var cards = [
        {
          icon: '📚⚡',
          statement: 'AI has read billions of pages and predicts which words fit next.',
          isTrue: true,
          rightMsg: 'Spot on! That is how tools like Google Gemini write answers so fast.',
          hint: 'Think about the mountain of books! AI spots patterns from huge amounts of writing.'
        },
        {
          icon: '😢📱',
          statement: 'AI has real feelings and gets sad when you close the app.',
          isTrue: false,
          rightMsg: 'Right! AI is software, not a person. Closing the app never hurts its feelings.',
          hint: 'AI sounds friendly, like a polite helper, but it is still just a computer program.'
        },
        {
          icon: '🎭❌',
          statement: 'AI can get a fact wrong and still sound totally sure of itself.',
          isTrue: true,
          rightMsg: 'Exactly! Because it guesses what sounds right, it can sometimes be confidently wrong.',
          hint: 'Remember: AI predicts words that fit well, even if a fact is off!'
        },
        {
          icon: '🕵️⌨️',
          statement: 'There is a real person typing super fast inside a hidden room.',
          isTrue: false,
          rightMsg: 'Haha, nope! No secret typist — it is all math running on fast computers.',
          hint: 'No human could answer millions of people in two seconds at once!'
        },
        {
          icon: '✍️💡',
          statement: 'AI can help you brainstorm ideas, explain tricky topics, and draft notes.',
          isTrue: true,
          rightMsg: 'Yes! Everyday writing, learning, and brainstorming are where AI shines.',
          hint: 'Think about everyday tasks like drafting a quick note or asking for recipe ideas.'
        },
        {
          icon: '💯✅',
          statement: 'Every single answer AI gives you is guaranteed 100% correct.',
          isTrue: false,
          rightMsg: 'Good catch! AI is a helpful starting point, never a 100% guarantee.',
          hint: 'Even the best AI makes mistakes sometimes — important facts always get a quick check.'
        }
      ];

      var idx = 0;
      var mistakes = 0;
      var cardDone = false;

      function render() {
        ctx.setSteps(idx, cards.length);
        var card = cards[idx];
        cardDone = false;

        ctx.container.innerHTML = '';
        ctx.container.appendChild(ctx.createGuideRow('thinking', 'Card ' + (idx + 1) + ' of ' + cards.length + ': Is this true about AI, or not true?'));

        var cardEl = document.createElement('div');
        cardEl.className = 'sort-card';
        cardEl.id = 'l1-card';
        cardEl.innerHTML =
          '<span class="sort-card-icon" aria-hidden="true">' + card.icon + '</span>' +
          '<p class="sort-card-text">' + card.statement + '</p>';
        ctx.container.appendChild(cardEl);

        var actions = document.createElement('div');
        actions.className = 'sort-actions';
        actions.innerHTML =
          '<button id="btn-l1-true" class="btn btn-good" type="button">✓ True about AI</button>' +
          '<button id="btn-l1-false" class="btn btn-bad" type="button">✗ Not True</button>';
        ctx.container.appendChild(actions);

        var fbSlot = document.createElement('div');
        fbSlot.id = 'l1-feedback';
        ctx.container.appendChild(fbSlot);

        function handlePick(pickedTrue) {
          if (cardDone) return;
          if (pickedTrue === card.isTrue) {
            cardDone = true;
            ctx.playSound('good');
            cardEl.classList.remove('wiggle');
            cardEl.classList.add('pop-good');
            document.getElementById('btn-l1-true').disabled = true;
            document.getElementById('btn-l1-false').disabled = true;

            fbSlot.innerHTML =
              '<div class="feedback-box good">' +
                '<span class="feedback-icon">🎉</span>' +
                '<div>' + card.rightMsg + '</div>' +
              '</div>' +
              '<button id="btn-l1-next" class="btn btn-primary btn-block" type="button" style="margin-top:14px;">' +
                (idx + 1 < cards.length ? 'Next Card →' : 'Finish Level →') +
              '</button>';

            document.getElementById('btn-l1-next').addEventListener('click', function () {
              ctx.playSound('tap');
              idx += 1;
              if (idx < cards.length) {
                render();
              } else {
                ctx.finish(mistakes);
              }
            });
          } else {
            mistakes += 1;
            ctx.playSound('bad');
            cardEl.classList.remove('wiggle');
            void cardEl.offsetWidth; // trigger reflow for animation replay
            cardEl.classList.add('wiggle');
            fbSlot.innerHTML =
              '<div class="feedback-box info">' +
                '<span class="feedback-icon">💡</span>' +
                '<div>Not quite — try the other button! ' + card.hint + '</div>' +
              '</div>';
          }
        }

        document.getElementById('btn-l1-true').addEventListener('click', function () { handlePick(true); });
        document.getElementById('btn-l1-false').addEventListener('click', function () { handlePick(false); });
      }

      render();
    }
  };

  /* ========================================================================
     LEVEL 2 — Your First Conversation
     ======================================================================== */
  var level2 = {
    id: 'b2',
    number: 2,
    icon: '💬',
    title: 'Your First Conversation',
    tagline: 'Open the Gemini app and ask your first question',
    introMood: 'excited',
    introSpeech: 'Google Gemini is your main AI chat app — and on Google AI Pro you have generous room to chat! First, tap the glowing Gemini app icon, then ask a real question.',
    startLabel: 'Open Practice Phone →',
    takeaway: 'Using Gemini is as easy as texting a helpful friend: open the app, type a plain question, and tap Send.',
    mount: function (ctx) {
      var step = 0; // 0 = tap phone icon, 1 = pick & send Q1, 2 = pick & send Q2
      var mistakes = 0;
      var messages = [];
      var selectedPrompt = null;

      var starterQuestions = [
        {
          id: 'q1',
          icon: '🍗',
          text: 'Give me 3 quick dinner ideas with chicken and rice.',
          reply: 'Here are 3 fast chicken-and-rice dinners:<br>1. <strong>Lemon Garlic Skillet:</strong> Cook diced chicken with garlic, butter, and rice in one pan.<br>2. <strong>Quick Fried Rice:</strong> Toss cooked rice, chicken, frozen peas, and a splash of soy sauce.<br>3. <strong>Taco Bowls:</strong> Top warm rice with spiced chicken, salsa, and shredded cheese.'
        },
        {
          id: 'q2',
          icon: '🚪',
          text: 'How do I fix a squeaky door hinge at home?',
          reply: 'Easy 2-minute fix:<br>1. Wipe dust off the hinge with a dry cloth.<br>2. Add 2 drops of household oil or silicone spray to the hinge pin.<br>3. Swing the door open and shut a few times so the oil works in!'
        },
        {
          id: 'q3',
          icon: '🌤️',
          text: 'Explain why the sky looks blue in 2 short sentences.',
          reply: 'Sunlight looks white, but it actually holds every color of the rainbow. When sunlight hits Earth\'s air, blue light scatters in all directions much more than other colors — so the sky looks blue!'
        }
      ];

      var secondQuestions = [
        {
          id: 'f1',
          icon: '⏱️',
          text: 'Nice! Which of those takes the least time to do?',
          reply: 'Great follow-up! The quickest option takes under 10 minutes from start to finish — and you only need everyday items already at home.'
        },
        {
          id: 'f2',
          icon: '😄',
          text: 'Tell me a clean, corny one-line joke to end on a smile.',
          reply: 'Why did the scarecrow win an award? Because he was outstanding in his field! 🌾'
        }
      ];

      function renderPhoneStep() {
        ctx.setSteps(0, 3);
        ctx.container.innerHTML = '';
        ctx.container.appendChild(ctx.createGuideRow('happy', 'Step 1: Look at the practice phone screen below and tap the glowing Gemini app icon to open it.'));

        var phone = document.createElement('div');
        phone.className = 'phone-home-sim';
        phone.innerHTML =
          '<div class="phone-notch"></div>' +
          '<div class="phone-app-grid">' +
            '<button type="button" class="phone-app-tile" data-app="clock"><div class="phone-app-icon">⏰</div><span>Clock</span></button>' +
            '<button type="button" class="phone-app-tile" data-app="weather"><div class="phone-app-icon">☀️</div><span>Weather</span></button>' +
            '<button type="button" class="phone-app-tile" data-app="camera"><div class="phone-app-icon">📷</div><span>Camera</span></button>' +
            '<button type="button" class="phone-app-tile gemini-app-tile" id="btn-open-gemini" data-app="gemini"><div class="phone-app-icon">' + window.AITeacher.art.geminiSparkleSvg(34) + '</div><span>Gemini</span></button>' +
            '<button type="button" class="phone-app-tile" data-app="notes"><div class="phone-app-icon">📝</div><span>Notes</span></button>' +
            '<button type="button" class="phone-app-tile" data-app="maps"><div class="phone-app-icon">🧭</div><span>Maps</span></button>' +
          '</div>';
        ctx.container.appendChild(phone);

        var fb = document.createElement('div');
        fb.id = 'l2-phone-fb';
        ctx.container.appendChild(fb);

        var tiles = phone.querySelectorAll('.phone-app-tile');
        for (var i = 0; i < tiles.length; i++) {
          tiles[i].addEventListener('click', function () {
            var appName = this.getAttribute('data-app');
            if (appName === 'gemini') {
              ctx.playSound('good');
              step = 1;
              messages = [{
                who: 'ai',
                html: 'Hello! I am Gemini, your practice AI chat. Pick a question below and tap <strong>Send</strong> to start!'
              }];
              renderChatStep();
            } else {
              mistakes += 1;
              ctx.playSound('bad');
              fb.innerHTML = '<div class="feedback-box info"><span class="feedback-icon">👉</span><div>That is the ' + appName + ' app! Look for the glowing purple-blue sparkle icon labeled <strong>Gemini</strong>.</div></div>';
            }
          });
        }
      }

      function renderChatStep() {
        ctx.setSteps(step, 3);
        ctx.container.innerHTML = '';

        var guideMsg = step === 1
          ? 'Step 2: Pick any starter question below, then tap the blue Send button!'
          : 'Awesome! You got your first real answer! Try sending one more message to see how natural chatting feels.';
        ctx.container.appendChild(ctx.createGuideRow('excited', guideMsg));

        var win = document.createElement('div');
        win.className = 'gemini-window';

        var chatLogHtml = messages.map(function (m) {
          if (m.who === 'user') {
            return '<div class="chat-msg user">' + m.html + '</div>';
          }
          return '<div class="chat-msg ai"><div class="ai-badge">' + window.AITeacher.art.geminiSparkleSvg(16) + ' Gemini</div><div>' + m.html + '</div></div>';
        }).join('');

        win.innerHTML =
          '<div class="gemini-topbar">' + window.AITeacher.art.geminiSparkleSvg(22) + ' <span>Gemini (Practice Chat)</span></div>' +
          '<div id="l2-chat-log" class="gemini-chat-log">' + chatLogHtml + '</div>' +
          '<div class="chat-input-bar">' +
            '<div id="l2-input-preview" class="chat-preview-input ' + (selectedPrompt ? '' : 'placeholder') + '">' +
              (selectedPrompt ? selectedPrompt.text : 'Tap a question below to put it here...') +
            '</div>' +
            '<button id="btn-l2-send" class="btn btn-primary btn-sm" type="button" ' + (selectedPrompt ? '' : 'disabled') + '>Send ➤</button>' +
          '</div>';
        ctx.container.appendChild(win);

        var logEl = document.getElementById('l2-chat-log');
        logEl.scrollTop = logEl.scrollHeight;

        var list = step === 1 ? starterQuestions : secondQuestions;
        var chipsWrap = document.createElement('div');
        chipsWrap.className = 'choice-chips';
        list.forEach(function (q) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-chip-btn' + (selectedPrompt && selectedPrompt.id === q.id ? ' selected' : '');
          btn.innerHTML = '<span style="font-size:1.4rem;">' + q.icon + '</span><span>' + q.text + '</span>';
          btn.addEventListener('click', function () {
            ctx.playSound('tap');
            selectedPrompt = q;
            renderChatStep();
          });
          chipsWrap.appendChild(btn);
        });
        ctx.container.appendChild(chipsWrap);

        document.getElementById('btn-l2-send').addEventListener('click', function () {
          if (!selectedPrompt) return;
          var chosen = selectedPrompt;
          selectedPrompt = null;
          ctx.playSound('good');
          messages.push({ who: 'user', html: chosen.text });
          messages.push({ who: 'ai', html: chosen.reply });

          if (step === 1) {
            step = 2;
            renderChatStep();
          } else {
            // Show final chat briefly with Finish button
            ctx.setSteps(3, 3);
            ctx.container.innerHTML = '';
            ctx.container.appendChild(ctx.createGuideRow('celebrate', 'You just had your very first AI conversation! Look how fast and easy that was.'));
            var finalWin = document.createElement('div');
            finalWin.className = 'gemini-window';
            finalWin.innerHTML =
              '<div class="gemini-topbar">' + window.AITeacher.art.geminiSparkleSvg(22) + ' <span>Gemini (Practice Chat)</span></div>' +
              '<div class="gemini-chat-log">' +
                messages.map(function (m) {
                  return m.who === 'user'
                    ? '<div class="chat-msg user">' + m.html + '</div>'
                    : '<div class="chat-msg ai"><div class="ai-badge">' + window.AITeacher.art.geminiSparkleSvg(16) + ' Gemini</div><div>' + m.html + '</div></div>';
                }).join('') +
              '</div>';
            ctx.container.appendChild(finalWin);

            var doneBtn = document.createElement('button');
            doneBtn.type = 'button';
            doneBtn.id = 'btn-l2-finish';
            doneBtn.className = 'btn btn-good btn-block';
            doneBtn.style.marginTop = '16px';
            doneBtn.textContent = 'Collect My Stars! ⭐';
            doneBtn.addEventListener('click', function () {
              ctx.finish(mistakes);
            });
            ctx.container.appendChild(doneBtn);
          }
        });
      }

      renderPhoneStep();
    }
  };

  /* ========================================================================
     LEVEL 3 — Asking Good Questions (Prompt Workshop)
     ======================================================================== */
  var level3 = {
    id: 'b3',
    number: 3,
    icon: '🔧',
    title: 'Asking Good Questions',
    tagline: 'Rebuild a weak question with detail cards',
    introMood: 'happy',
    introSpeech: 'A vague question gets a vague answer. Add clear details — What, Who for, How long, and What style — and watch Gemini\'s answer level up right in front of you!',
    startLabel: 'Open Prompt Workshop →',
    takeaway: 'Good questions include clear details: what you want, who it is for, how long it should be, and what style you like.',
    mount: function (ctx) {
      var rounds = [
        {
          title: 'Round 1: Backyard Gardening',
          basePrompt: 'Tell me about gardening.',
          cards: [
            { id: 'what', tag: 'What', text: 'growing cherry tomatoes in pots', helpful: true },
            { id: 'who', tag: 'Who for', text: 'for a total beginner', helpful: true },
            { id: 'len', tag: 'How long', text: 'in 4 short bullet points', helpful: true },
            { id: 'style', tag: 'What style', text: 'friendly and easy to follow', helpful: true },
            { id: 'trap', tag: 'Watch out!', text: 'use dense college botany jargon', helpful: false, trapMsg: 'Whoa! Confusing textbook jargon makes the answer way harder to use. Try the helpful detail cards instead!' }
          ],
          previews: [
            'Gardening is the practice of growing plants. There are many plants in the world. Some need sun and water. Soil comes in different types.',
            'Growing cherry tomatoes in pots is fun! Pick a sunny spot and water them regularly. Many varieties exist depending on your climate.',
            'Great beginner tip: Grab a large pot with drainage holes, fill it with potting mix, place it in full sun, and water when the top inch feels dry.',
            '<strong>Beginner Cherry Tomatoes in Pots:</strong><br>• Pick a 12-inch pot with drain holes.<br>• Use fresh potting mix (not heavy yard dirt).<br>• Put it where it gets 6+ hours of sun.<br>• Water when the top inch of soil feels dry.',
            '<strong>🍅 Friendly Beginner Guide to Potted Cherry Tomatoes:</strong><br>• <strong>Pot:</strong> Use a big 12-inch pot with drain holes.<br>• <strong>Soil:</strong> Fill with light potting mix.<br>• <strong>Sun:</strong> Give it 6+ hours of sunshine a day.<br>• <strong>Water:</strong> Soak the soil whenever the top inch feels dry. You\'ve got this!'
          ]
        },
        {
          title: 'Round 2: Weekend Cookout Invite',
          basePrompt: 'Write a note about a cookout.',
          cards: [
            { id: 'what', tag: 'What', text: 'a Saturday 4 PM backyard burger cookout', helpful: true },
            { id: 'who', tag: 'Who for', text: 'for close friends and neighbors', helpful: true },
            { id: 'len', tag: 'How long', text: 'short enough for one text message', helpful: true },
            { id: 'style', tag: 'What style', text: 'warm and casual', helpful: true },
            { id: 'trap', tag: 'Watch out!', text: 'make it 3 full pages long', helpful: false, trapMsg: 'A 3-page letter for a backyard cookout is way too long! Nobody wants to read a novel for burgers.' }
          ],
          previews: [
            'Dear Guest, There will be a cookout event. Food will be served. Please attend at your convenience. Regards.',
            'Hey! We are having a Saturday 4 PM backyard burger cookout. Come by if you can!',
            'Hey neighbors and friends! We are firing up the grill for a Saturday 4 PM backyard burger cookout and would love to see you there.',
            'Hey friends & neighbors! Firing up the grill this Saturday at 4 PM for backyard burgers. Come hungry — text back if you can make it!',
            '🍔 <strong>Saturday Cookout!</strong> Hey friends & neighbors — we\'re firing up the grill this Saturday at 4 PM for backyard burgers! Just bring yourself and an appetite. Text back if you can swing by!'
          ]
        }
      ];

      var rIdx = 0;
      var addedIds = [];
      var mistakes = 0;
      var trapAlert = '';

      function render() {
        var r = rounds[rIdx];
        ctx.setSteps(rIdx, rounds.length);
        ctx.container.innerHTML = '';

        var count = addedIds.length;
        var pct = Math.round((count / 4) * 100);
        var meterColor = count === 0 ? '#ef4444' : (count < 3 ? '#f59e0b' : '#22c55e');
        var meterLabel = count === 0 ? 'Vague 🌫️' : (count < 4 ? 'Getting Better... (' + count + '/4 details)' : 'Sharp & Clear! 🎯');

        ctx.container.appendChild(ctx.createGuideRow(count === 4 ? 'excited' : 'happy', r.title + ': Tap the 4 helpful detail cards below to upgrade this weak question!'));

        var tokensHtml = addedIds.map(function (id) {
          var found = r.cards.filter(function (c) { return c.id === id; })[0];
          return '<span class="prompt-token">+ ' + found.text + '</span>';
        }).join(' ');

        var layout = document.createElement('div');
        layout.className = 'workshop-layout';
        layout.innerHTML =
          '<div class="workshop-box">' +
            '<h3>Your Question</h3>' +
            '<div class="prompt-builder-text">' +
              '<span>' + r.basePrompt + '</span> ' + tokensHtml +
            '</div>' +
            '<div class="quality-meter">' +
              '<div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;">' +
                '<span>Answer Quality</span><span>' + meterLabel + '</span>' +
              '</div>' +
              '<div class="quality-bar-track"><div class="quality-bar-fill" style="width:' + Math.max(12, pct) + '%;background:' + meterColor + ';"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="workshop-box">' +
            '<h3>Live Gemini Answer Preview</h3>' +
            '<div class="chat-msg ai" style="max-width:100%;margin:0;">' +
              '<div class="ai-badge">' + window.AITeacher.art.geminiSparkleSvg(16) + ' Gemini</div>' +
              '<div>' + r.previews[count] + '</div>' +
            '</div>' +
          '</div>';
        ctx.container.appendChild(layout);

        if (trapAlert) {
          var alertDiv = document.createElement('div');
          alertDiv.className = 'feedback-box bad';
          alertDiv.innerHTML = '<span class="feedback-icon">😅</span><div>' + trapAlert + '</div>';
          ctx.container.appendChild(alertDiv);
        }

        var cardsGrid = document.createElement('div');
        cardsGrid.className = 'detail-cards-grid';

        r.cards.forEach(function (c) {
          var isAdded = addedIds.indexOf(c.id) !== -1;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'detail-card-btn' + (isAdded ? ' added' : '');
          btn.innerHTML =
            '<span class="dc-tag">' + (isAdded ? '✓ ' : '+ ') + c.tag + '</span>' +
            '<span class="dc-val">' + c.text + '</span>';
          btn.disabled = isAdded || count === 4;
          btn.addEventListener('click', function () {
            if (!c.helpful) {
              mistakes += 1;
              ctx.playSound('bad');
              trapAlert = c.trapMsg;
              render();
              return;
            }
            trapAlert = '';
            ctx.playSound('good');
            addedIds.push(c.id);
            render();
          });
          cardsGrid.appendChild(btn);
        });
        ctx.container.appendChild(cardsGrid);

        if (count === 4) {
          var doneBox = document.createElement('div');
          doneBox.innerHTML =
            '<div class="feedback-box good"><span class="feedback-icon">🎯</span><div>Look at that difference! Adding What, Who for, How long, and What style turned a boring answer into a great one.</div></div>' +
            '<button id="btn-l3-next" class="btn btn-primary btn-block" type="button" style="margin-top:14px;">' +
              (rIdx + 1 < rounds.length ? 'Next Workshop Round →' : 'Finish Prompt Workshop →') +
            '</button>';
          ctx.container.appendChild(doneBox);

          document.getElementById('btn-l3-next').addEventListener('click', function () {
            ctx.playSound('tap');
            if (rIdx + 1 < rounds.length) {
              rIdx += 1;
              addedIds = [];
              trapAlert = '';
              render();
            } else {
              ctx.finish(mistakes);
            }
          });
        }
      }

      render();
    }
  };

  /* ========================================================================
     LEVEL 4 — Talking Back (Steering with Follow-Ups)
     ======================================================================== */
  var level4 = {
    id: 'b4',
    number: 4,
    icon: '🧭',
    title: 'Talking Back',
    tagline: 'Steer one Gemini chat with 3 follow-ups',
    introMood: 'happy',
    introSpeech: 'You never have to start over if Gemini\'s first answer is not quite right! Just talk back to steer it — like "make it shorter" or "explain it for a kid." Steer this chat through 3 goals!',
    startLabel: 'Take the Wheel →',
    takeaway: 'A chat is a back-and-forth! You can always steer Gemini\'s answer with quick follow-ups like "shorter," "give an example," or "explain for a kid."',
    mount: function (ctx) {
      var stages = [
        {
          goal: 'Goal 1 of 3: Way too long! Steer Gemini to make it short enough to read in 10 seconds.',
          options: [
            {
              text: 'Make that 3 short sentences instead.',
              correct: true,
              aiReply: 'Solar panels catch sunlight using thin blue glass squares called cells. Those cells turn sunlight straight into electricity. Wires then carry that power to run lights and appliances inside a home.'
            },
            {
              text: 'Tell me the full 100-year history of solar inventions.',
              correct: false,
              hint: 'That would make the answer even longer! Look for the follow-up that asks Gemini to trim it down.'
            },
            {
              text: 'Close the app and throw the phone away.',
              correct: false,
              hint: 'Haha, no need to start over! Just ask Gemini right in the same chat to make it shorter.'
            }
          ]
        },
        {
          goal: 'Goal 2 of 3: Good length, but still a bit dry. Ask Gemini to explain it with an everyday example!',
          options: [
            {
              text: 'Repeat the exact same words louder.',
              correct: false,
              hint: 'Repeating the same words will not make it clearer. Ask for an everyday comparison or example!'
            },
            {
              text: 'Explain that using a simple everyday example.',
              correct: true,
              aiReply: 'Think of a solar panel like a rainwater bucket on a roof — except instead of catching rain, it catches sunlight! Every drop of sunshine fills up electrical power that flows down pipes (wires) to run your TV and fridge.'
            },
            {
              text: 'Add complicated physics equations.',
              correct: false,
              hint: 'Equations would make it harder to picture! Pick the chip that asks for an everyday example.'
            }
          ]
        },
        {
          goal: 'Goal 3 of 3: Now you want to share it with a curious 9-year-old. Steer the tone for a kid!',
          options: [
            {
              text: 'Write it like a legal contract.',
              correct: false,
              hint: 'A legal contract would put a 9-year-old right to sleep! Look for the kid-friendly follow-up.'
            },
            {
              text: 'Delete everything and talk about dinosaurs instead.',
              correct: false,
              hint: 'We still want to explain solar panels — just in a fun way a kid will love!'
            },
            {
              text: 'Now rewrite it so a 9-year-old would have fun reading it.',
              correct: true,
              aiReply: '☀️ Imagine your roof has giant superhero solar shields! All day long, they soak up sunshine beams like snacks and turn them into zap-power that runs your video games, lights, and ice-cream freezer!'
            }
          ]
        }
      ];

      var sIdx = 0;
      var mistakes = 0;
      var hintMsg = '';
      var chatHistory = [
        { who: 'user', html: 'How do solar panels work?' },
        { who: 'ai', html: 'Photovoltaic arrays leverage semiconductor junctions composed primarily of doped crystalline silicon substrates. Incident photons exceeding the band-gap energy threshold liberate charge carriers across the p-n depletion zone, generating direct current subsequently inverted into alternating current for residential distribution panels.' }
      ];

      function render() {
        ctx.setSteps(sIdx, stages.length);
        ctx.container.innerHTML = '';

        var stageObj = stages[sIdx];
        var goalEl = document.createElement('div');
        goalEl.className = 'goal-banner';
        goalEl.innerHTML = '<span style="font-size:1.4rem;">🎯</span><span>' + stageObj.goal + '</span>';
        ctx.container.appendChild(goalEl);

        var win = document.createElement('div');
        win.className = 'gemini-window';
        win.innerHTML =
          '<div class="gemini-topbar">' + window.AITeacher.art.geminiSparkleSvg(22) + ' <span>Gemini Chat</span></div>' +
          '<div id="l4-log" class="gemini-chat-log">' +
            chatHistory.map(function (m) {
              return m.who === 'user'
                ? '<div class="chat-msg user">' + m.html + '</div>'
                : '<div class="chat-msg ai"><div class="ai-badge">' + window.AITeacher.art.geminiSparkleSvg(16) + ' Gemini</div><div>' + m.html + '</div></div>';
            }).join('') +
          '</div>';
        ctx.container.appendChild(win);

        var logEl = document.getElementById('l4-log');
        logEl.scrollTop = logEl.scrollHeight;

        if (hintMsg) {
          var hintEl = document.createElement('div');
          hintEl.className = 'feedback-box info';
          hintEl.innerHTML = '<span class="feedback-icon">💡</span><div>' + hintMsg + '</div>';
          ctx.container.appendChild(hintEl);
        }

        var label = document.createElement('p');
        label.style.fontWeight = '800';
        label.style.margin = '14px 0 8px';
        label.textContent = 'Pick your follow-up message:';
        ctx.container.appendChild(label);

        var chips = document.createElement('div');
        chips.className = 'choice-chips';
        stageObj.options.forEach(function (opt) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-chip-btn';
          btn.innerHTML = '<span>💬</span><span>"' + opt.text + '"</span>';
          btn.addEventListener('click', function () {
            if (opt.correct) {
              ctx.playSound('good');
              hintMsg = '';
              chatHistory.push({ who: 'user', html: opt.text });
              chatHistory.push({ who: 'ai', html: opt.aiReply });
              sIdx += 1;
              if (sIdx < stages.length) {
                render();
              } else {
                renderDone();
              }
            } else {
              mistakes += 1;
              ctx.playSound('bad');
              hintMsg = opt.hint;
              render();
            }
          });
          chips.appendChild(btn);
        });
        ctx.container.appendChild(chips);
      }

      function renderDone() {
        ctx.setSteps(stages.length, stages.length);
        ctx.container.innerHTML = '';
        ctx.container.appendChild(ctx.createGuideRow('celebrate', 'Nice steering! You took one confusing answer and guided it step by step until it was fun and crystal clear.'));

        var win = document.createElement('div');
        win.className = 'gemini-window';
        win.innerHTML =
          '<div class="gemini-topbar">' + window.AITeacher.art.geminiSparkleSvg(22) + ' <span>Final Steered Answer</span></div>' +
          '<div class="gemini-chat-log">' +
            '<div class="chat-msg ai"><div class="ai-badge">' + window.AITeacher.art.geminiSparkleSvg(16) + ' Gemini</div><div>' + chatHistory[chatHistory.length - 1].html + '</div></div>' +
          '</div>';
        ctx.container.appendChild(win);

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'btn-l4-finish';
        btn.className = 'btn btn-good btn-block';
        btn.style.marginTop = '16px';
        btn.textContent = 'Collect My Stars! ⭐';
        btn.addEventListener('click', function () {
          ctx.finish(mistakes);
        });
        ctx.container.appendChild(btn);
      }

      render();
    }
  };

  window.AITeacher.levels.push(level1, level2, level3, level4);
})();
