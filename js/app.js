/* ==========================================================================
   js/app.js — Core game shell, 3-land trail map, level runner & celebrations
   Supports Beginner Meadows, Intermediate Town, and Advanced Peaks seamlessly.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};

  var BADGES_META = [
    {
      id: 'first-steps',
      name: 'First Steps',
      land: 'Beginner Meadows',
      desc: 'Completed all 8 Beginner levels and finished your First Real Task!'
    },
    {
      id: 'getting-handy',
      name: 'Getting Handy',
      land: 'Intermediate Town',
      desc: 'Mastered Gems, Deep Research, Notebook, AI Studio, the Builder Bench, Flow, Home Base & your First Relay!'
    },
    {
      id: 'ai-hand',
      name: 'AI Hand',
      land: 'Advanced Peaks',
      desc: 'Mastered AI Agents, Priority Lanes, Full Rotation, Home Base Testing & Shipped a Real Project!'
    }
  ];

  var ADVANCED_PREVIEW = [
    { icon: '🤖', title: 'Agents, Not Just Chat', sub: 'Hand a full job to an agent (Gemini Tasks)' },
    { icon: '⚡', title: 'Building with an Agent', sub: 'Plan, build, and check with Antigravity' },
    { icon: '🚦', title: 'Priority Lanes', sub: 'Match big and small jobs to the right lane' },
    { icon: '🏠', title: 'Home Base: Pick-Up, Test & Hand-Back', sub: 'Run local tests & return through GitHub' },
    { icon: '🔄', title: 'The Full Rotation (Swap Loop)', sub: 'Cloud bench → GitHub shelf → Home Base' },
    { icon: '🔎', title: 'Check Before You Trust It', sub: 'Verify finished agent work against the order' },
    { icon: '🚀', title: 'Final Project — Ship Something', sub: 'Idea → Build → Relay → Check → Share' }
  ];

  var state = null;
  var currentView = 'title'; // 'title' | 'map' | 'level'
  var currentLevelId = null;

  var topBarEl, stageEl, modalOverlayEl, modalCardEl, confettiLayerEl;

  function getBeginnerLevels() {
    return window.AITeacher.levels || [];
  }

  function getIntermediateLevels() {
    return window.AITeacher.intermediateLevels || [];
  }

  function getAdvancedLevels() {
    return window.AITeacher.advancedLevels || [];
  }

  function getAllPlayableLevels() {
    return getBeginnerLevels().concat(getIntermediateLevels(), getAdvancedLevels());
  }

  function getLevelById(id) {
    var list = getAllPlayableLevels();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function getTierLabel(level) {
    if (level.tier === 'intermediate') return 'Intermediate Town';
    if (level.tier === 'advanced') return 'Advanced Peaks';
    return 'Beginner Meadows';
  }

  function isBeginnerComplete() {
    var b = getBeginnerLevels();
    return b.length > 0 && Boolean(state.completed[b[b.length - 1].id]);
  }

  function isIntermediateComplete() {
    var inter = getIntermediateLevels();
    return inter.length > 0 && Boolean(state.completed[inter[inter.length - 1].id]);
  }

  function isAdvancedComplete() {
    var adv = getAdvancedLevels();
    return adv.length > 0 && Boolean(state.completed[adv[adv.length - 1].id]);
  }

  function isLevelUnlockedGlobal(index) {
    if (index === 0) return true;
    var list = getAllPlayableLevels();
    var prev = list[index - 1];
    return Boolean(prev && state.completed[prev.id]);
  }

  function getNextUnlockedGlobalIndex() {
    var list = getAllPlayableLevels();
    for (var i = 0; i < list.length; i++) {
      if (!state.completed[list[i].id]) {
        return i;
      }
    }
    return list.length - 1;
  }

  function getBadgeMeta(badgeId) {
    for (var i = 0; i < BADGES_META.length; i++) {
      if (BADGES_META[i].id === badgeId) return BADGES_META[i];
    }
    return null;
  }

  function updateTopBar() {
    var totals = window.AITeacher.storage.getTotals(state);
    var maxStars = getAllPlayableLevels().length * 3;
    document.getElementById('stat-stars-val').textContent = totals.stars + ' / ' + maxStars;
    document.getElementById('stat-points-val').textContent = String(totals.points);
    document.getElementById('stat-badges-val').textContent = String(totals.badgesCount);

    var soundBtn = document.getElementById('btn-sound');
    var soundIcon = document.getElementById('sound-icon');
    var on = Boolean(state.soundOn);
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', on ? 'Turn sound effects off' : 'Turn sound effects on');
    soundBtn.setAttribute('title', on ? 'Sound effects: On' : 'Sound effects: Off');
    soundIcon.textContent = on ? '🔊' : '🔇';

    if (currentView === 'title') {
      topBarEl.classList.add('hidden');
    } else {
      topBarEl.classList.remove('hidden');
    }
  }

  function attachReadAloud(container, text) {
    if (!window.AITeacher.audio.canSpeak()) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-read-aloud';
    btn.innerHTML = '<span aria-hidden="true">🗣️</span> <span>Read Aloud</span>';
    btn.addEventListener('click', function () {
      window.AITeacher.audio.speakText(text, btn);
    });
    container.appendChild(btn);
  }

  function createGuideRow(mood, speechText) {
    var row = document.createElement('div');
    row.className = 'guide-row';
    row.innerHTML =
      '<div class="guide-avatar">' + window.AITeacher.art.sparkSvg(mood || 'happy') + '</div>' +
      '<div class="guide-bubble">' +
        '<div class="guide-name">Spark • Your AI Guide</div>' +
        '<p class="guide-text"></p>' +
      '</div>';
    row.querySelector('.guide-text').textContent = speechText;
    attachReadAloud(row.querySelector('.guide-bubble'), speechText);
    return row;
  }

  function launchConfetti() {
    confettiLayerEl.innerHTML = '';
    var colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
    for (var i = 0; i < 36; i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.round(Math.random() * 98) + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.6).toFixed(2) + 's';
      piece.style.animationDuration = (1.6 + Math.random() * 1.1).toFixed(2) + 's';
      confettiLayerEl.appendChild(piece);
    }
    setTimeout(function () {
      confettiLayerEl.innerHTML = '';
    }, 3000);
  }

  /* ---------------- Title Screen ---------------- */

  function renderTitleScreen() {
    window.AITeacher.audio.stopSpeaking();
    currentView = 'title';
    currentLevelId = null;
    updateTopBar();

    var totals = window.AITeacher.storage.getTotals(state);
    var ctaLabel = totals.completedCount > 0 ? 'Continue Adventure →' : 'Start Playing →';
    var hasInter = getIntermediateLevels().length > 0;
    var hasAdv = getAdvancedLevels().length > 0;

    stageEl.innerHTML =
      '<section class="title-screen" aria-label="Welcome to AI Quest">' +
        '<div class="title-hero-card">' +
          '<div class="title-spark-wrap">' + window.AITeacher.art.sparkSvg('excited') + '</div>' +
          '<div class="title-badge-pill">Learn AI by Doing</div>' +
          '<h1 class="title-heading">AI Quest</h1>' +
          '<p class="title-sub">Start from scratch and level up across three lands! Master Google Gemini, your full builder bench, Home Base, and shipping real projects — one fun mission at a time.</p>' +
          '<button id="btn-start-game" class="btn btn-accent" type="button">' + ctaLabel + '</button>' +
        '</div>' +
        '<div class="title-lands-preview" aria-label="Three lands to explore">' +
          '<div class="land-preview-chip active-land">' +
            '<span class="lp-icon">🌱</span>' +
            '<span class="lp-name">Beginner Meadows</span>' +
            '<span class="lp-tag">' + getBeginnerLevels().length + ' Levels • Open Now!</span>' +
          '</div>' +
          '<div class="land-preview-chip ' + (hasInter ? 'active-land' : '') + '">' +
            '<span class="lp-icon">🏘️</span>' +
            '<span class="lp-name">Intermediate Town</span>' +
            '<span class="lp-tag">' + (hasInter ? getIntermediateLevels().length + ' Levels • Ready!' : 'Coming Soon') + '</span>' +
          '</div>' +
          '<div class="land-preview-chip ' + (hasAdv ? 'active-land' : '') + '">' +
            '<span class="lp-icon">🏔️</span>' +
            '<span class="lp-name">Advanced Peaks</span>' +
            '<span class="lp-tag">' + (hasAdv ? getAdvancedLevels().length + ' Levels • Ready!' : 'Coming Soon') + '</span>' +
          '</div>' +
        '</div>' +
      '</section>';

    document.getElementById('btn-start-game').addEventListener('click', function () {
      window.AITeacher.audio.play('good');
      state.hasStarted = true;
      window.AITeacher.storage.saveState(state);
      renderMap();
    });
  }

  /* ---------------- Three-Land Level Map ---------------- */

  function renderTrailNodes(levelsSlice, globalOffset, nextGlobalIdx) {
    var positions = ['pos-left', 'pos-mid', 'pos-right', 'pos-mid'];
    return levelsSlice.map(function (lvl, localIdx) {
      var gIdx = globalOffset + localIdx;
      var rec = state.completed[lvl.id];
      var unlocked = isLevelUnlockedGlobal(gIdx);
      var isCurrent = !rec && unlocked && gIdx === nextGlobalIdx;
      var cls = rec ? 'state-done' : (isCurrent ? 'state-current' : (unlocked ? 'state-open' : 'state-locked'));
      var bossCls = lvl.isBoss ? ' is-boss' : '';

      var starsHtml = '';
      if (rec) {
        for (var s = 1; s <= 3; s++) {
          starsHtml += s <= rec.stars ? '⭐' : '☆';
        }
      }

      var rightHtml = '';
      if (rec) {
        rightHtml = '<div class="node-stars" aria-label="' + rec.stars + ' of 3 stars">' + starsHtml + '</div>' +
                    '<span style="font-size:0.78rem;font-weight:800;color:#15803d;">Replay</span>';
      } else if (isCurrent) {
        rightHtml = '<span class="node-play-tag">Play ▶</span>';
      } else if (!unlocked) {
        rightHtml = '<span style="font-size:1.3rem;" aria-label="Locked">🔒</span>';
      }

      return (
        '<div class="trail-node-row ' + positions[localIdx % positions.length] + '">' +
          '<button class="trail-node-btn ' + cls + bossCls + '" type="button" data-level-id="' + lvl.id + '" ' + (unlocked ? '' : 'disabled') + '>' +
            '<div class="node-circle">' +
              '<span class="node-num">' + lvl.number + '</span>' +
              '<span aria-hidden="true">' + (unlocked ? lvl.icon : '🔒') + '</span>' +
            '</div>' +
            '<div class="node-body">' +
              '<span class="node-title">' + lvl.title + '</span>' +
              '<span class="node-tagline">' + lvl.tagline + '</span>' +
            '</div>' +
            '<div class="node-right">' + rightHtml + '</div>' +
          '</button>' +
        '</div>'
      );
    }).join('');
  }

  function renderMap() {
    window.AITeacher.audio.stopSpeaking();
    currentView = 'map';
    currentLevelId = null;
    updateTopBar();

    var begLevels = getBeginnerLevels();
    var interLevels = getIntermediateLevels();
    var advLevels = getAdvancedLevels();
    var allLevels = getAllPlayableLevels();

    var totals = window.AITeacher.storage.getTotals(state);
    var maxStars = allLevels.length * 3;
    var pct = allLevels.length ? Math.round((totals.completedCount / allLevels.length) * 100) : 0;
    var nextGlobalIdx = getNextUnlockedGlobalIndex();
    var nextLevelObj = allLevels[nextGlobalIdx];

    var allDone = totals.completedCount >= allLevels.length && allLevels.length > 0;
    var allPerfect = allDone && totals.stars >= maxStars;

    var welcomeMsg = '';
    if (allPerfect && advLevels.length > 0) {
      welcomeMsg = 'Legend! You completed ALL three lands with a perfect 3-star score on every single mission! 🏆';
    } else if (allPerfect) {
      welcomeMsg = 'Perfect 3-star run on every open mission! 🎉 Advanced Peaks is up next!';
    } else if (allDone && advLevels.length > 0) {
      welcomeMsg = 'You conquered all three lands of AI Quest! Replay any mission below if you want to chase 3 stars on every level.';
    } else if (allDone) {
      welcomeMsg = 'You finished Beginner Meadows and Intermediate Town! Replay any mission for more stars while Advanced Peaks opens next.';
    } else if (totals.completedCount === 0) {
      welcomeMsg = 'Tap Level 1 below to begin your trail through Beginner Meadows!';
    } else {
      welcomeMsg = 'Welcome back! Your stars and badges are saved. Up next: ' + getTierLabel(nextLevelObj) + ' — ' + nextLevelObj.title + '!';
    }

    var shelfHtml = BADGES_META.map(function (b) {
      var earned = state.badges.indexOf(b.id) !== -1;
      return '<span class="shelf-badge ' + (earned ? 'earned' : '') + '">' +
        '<span>' + (earned ? '🏅' : '🔒') + '</span> ' + b.name +
      '</span>';
    }).join('');

    var begDone = isBeginnerComplete();
    var interDone = isIntermediateComplete();
    var advDone = isAdvancedComplete();

    var begTrailHtml = renderTrailNodes(begLevels, 0, nextGlobalIdx);

    // Intermediate Town section
    var interStatusPill = interLevels.length === 0
      ? '<span class="land-status-pill pill-locked">🔒 Coming Soon</span>'
      : (interDone
          ? '<span class="land-status-pill pill-open">✓ Completed!</span>'
          : (begDone
              ? '<span class="land-status-pill pill-open">Open Now</span>'
              : '<span class="land-status-pill pill-locked">🔒 Finish Beginner Boss</span>'));

    var interBodyHtml = renderTrailNodes(interLevels, begLevels.length, nextGlobalIdx);

    // Advanced Peaks section
    var advStatusPill = advLevels.length === 0
      ? '<span class="land-status-pill pill-locked">🔒 Coming Soon</span>'
      : (advDone
          ? '<span class="land-status-pill pill-open">✓ Completed!</span>'
          : (interDone
              ? '<span class="land-status-pill pill-open">Open Now</span>'
              : '<span class="land-status-pill pill-locked">🔒 Finish Intermediate Boss</span>'));

    var advBodyHtml = advLevels.length > 0
      ? '<div class="trail-grid">' + renderTrailNodes(advLevels, begLevels.length + interLevels.length, nextGlobalIdx) + '</div>'
      : '<div class="coming-soon-grid">' + ADVANCED_PREVIEW.map(function (item, i) {
          return '<div class="locked-preview-card">' +
            '<span class="lpc-icon" aria-hidden="true">🔒</span>' +
            '<div><div class="lpc-title">' + (i + 1) + '. ' + item.title + '</div><div class="lpc-sub">' + item.sub + '</div></div>' +
          '</div>';
        }).join('') + '</div>';

    stageEl.innerHTML =
      '<section aria-label="Level Map">' +
        '<div class="map-header-card">' +
          '<div class="map-welcome-row">' +
            '<div class="map-spark-mini">' + window.AITeacher.art.sparkSvg(allDone ? 'celebrate' : 'happy') + '</div>' +
            '<div class="map-welcome-text">' +
              '<h1>Your AI Quest Map</h1>' +
              '<p>' + welcomeMsg + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="progress-strip">' +
            '<div class="progress-labels">' +
              '<span>Overall Quest Progress</span>' +
              '<span>' + totals.completedCount + ' / ' + allLevels.length + ' Levels (' + pct + '%)</span>' +
            '</div>' +
            '<div class="progress-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100">' +
              '<div class="progress-fill" style="width:' + pct + '%;"></div>' +
            '</div>' +
          '</div>' +
          '<div class="badges-shelf" aria-label="Badges shelf">' + shelfHtml + '</div>' +
        '</div>' +

        '<!-- LAND 1: BEGINNER MEADOWS -->' +
        '<div class="land-section land-beginner">' +
          '<div class="land-banner">' +
            '<div class="land-title-group">' +
              '<div class="land-emblem" aria-hidden="true">🌱</div>' +
              '<div><h2>1. Beginner Meadows</h2><p>Start from scratch with Google Gemini • Badge: First Steps</p></div>' +
            '</div>' +
            '<span class="land-status-pill pill-open">' + (begDone ? '✓ Completed!' : 'Open Now') + '</span>' +
          '</div>' +
          '<div class="trail-grid">' + begTrailHtml + '</div>' +
        '</div>' +

        '<!-- LAND 2: INTERMEDIATE TOWN -->' +
        '<div class="land-section land-intermediate" style="opacity:' + (begDone ? '1' : '0.92') + ';">' +
          '<div class="land-banner">' +
            '<div class="land-title-group">' +
              '<div class="land-emblem" aria-hidden="true">🏘️</div>' +
              '<div><h2>2. Intermediate Town</h2><p>Gems, Research, Notebook, AI Studio, Builder Bench, Flow &amp; First Relay • Badge: Getting Handy</p></div>' +
            '</div>' +
            interStatusPill +
          '</div>' +
          '<div class="trail-grid">' + interBodyHtml + '</div>' +
        '</div>' +

        '<!-- LAND 3: ADVANCED PEAKS -->' +
        '<div class="land-section land-advanced" style="opacity:' + (advLevels.length > 0 && interDone ? '1' : '0.9') + ';">' +
          '<div class="land-banner">' +
            '<div class="land-title-group">' +
              '<div class="land-emblem" aria-hidden="true">🏔️</div>' +
              '<div><h2>3. Advanced Peaks</h2><p>Agents, Antigravity, Priority Lanes, Full Rotation &amp; Home Base • Badge: AI Hand</p></div>' +
            '</div>' +
            advStatusPill +
          '</div>' +
          advBodyHtml +
        '</div>' +

        '<div class="map-footer-actions">' +
          '<button id="btn-view-title" class="btn btn-soft btn-sm" type="button">🏠 Title Screen</button>' +
          '<button id="btn-reset-save" class="btn btn-soft btn-sm" type="button">↺ Reset Progress</button>' +
        '</div>' +
      '</section>';

    var nodeButtons = stageEl.querySelectorAll('.trail-node-btn[data-level-id]');
    for (var i = 0; i < nodeButtons.length; i++) {
      nodeButtons[i].addEventListener('click', function () {
        var id = this.getAttribute('data-level-id');
        window.AITeacher.audio.play('tap');
        startLevel(id);
      });
    }

    document.getElementById('btn-view-title').addEventListener('click', function () {
      renderTitleScreen();
    });

    document.getElementById('btn-reset-save').addEventListener('click', function () {
      openConfirmResetModal();
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- Level Runner (Intro -> Mission -> Complete) ---------------- */

  function startLevel(levelId) {
    var level = getLevelById(levelId);
    if (!level) return;
    window.AITeacher.audio.stopSpeaking();
    currentView = 'level';
    currentLevelId = levelId;
    updateTopBar();

    renderLevelIntro(level);
  }

  function renderLevelIntro(level) {
    stageEl.innerHTML = '';
    var card = document.createElement('section');
    card.className = 'level-card';

    var header = document.createElement('div');
    header.className = 'level-header';
    header.innerHTML =
      '<div>' +
        '<div class="level-eyebrow">' + getTierLabel(level) + ' • Level ' + level.number + (level.isBoss ? ' (Boss)' : '') + '</div>' +
        '<h1 class="level-title">' + level.icon + ' ' + level.title + '</h1>' +
      '</div>';
    card.appendChild(header);

    var artFrame = document.createElement('div');
    artFrame.className = 'intro-art-frame';
    artFrame.innerHTML = window.AITeacher.art.levelIntroArt(level.id);
    card.appendChild(artFrame);

    card.appendChild(createGuideRow(level.introMood || 'happy', level.introSpeech));

    var startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.id = 'btn-begin-mission';
    startBtn.className = 'btn btn-primary btn-block';
    startBtn.textContent = level.startLabel || "Let's Try It! →";
    startBtn.addEventListener('click', function () {
      window.AITeacher.audio.play('tap');
      window.AITeacher.audio.stopSpeaking();
      runLevelMission(level);
    });
    card.appendChild(startBtn);

    stageEl.appendChild(card);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function runLevelMission(level) {
    stageEl.innerHTML = '';
    var card = document.createElement('section');
    card.className = 'level-card';

    var header = document.createElement('div');
    header.className = 'level-header';
    header.innerHTML =
      '<div>' +
        '<div class="level-eyebrow">' + getTierLabel(level) + ' • Level ' + level.number + '</div>' +
        '<h1 class="level-title">' + level.icon + ' ' + level.title + '</h1>' +
      '</div>' +
      '<div id="level-step-dots" class="step-dots" aria-label="Mission progress"></div>';
    card.appendChild(header);

    var body = document.createElement('div');
    body.id = 'mission-body';
    card.appendChild(body);

    stageEl.appendChild(card);

    var ctx = {
      container: body,
      setSteps: function (current, total) {
        var dotsEl = document.getElementById('level-step-dots');
        if (!dotsEl) return;
        var html = '';
        for (var i = 0; i < total; i++) {
          var cls = i < current ? 'done' : (i === current ? 'active' : '');
          html += '<span class="step-dot ' + cls + '"></span>';
        }
        dotsEl.innerHTML = html;
      },
      createGuideRow: createGuideRow,
      playSound: window.AITeacher.audio.play,
      finish: function (mistakes, customSummary) {
        var stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
        var points = level.isBoss ? (stars * 100) : (stars * 50);
        var badgeId = level.badgeId || null;
        var newlyEarned = window.AITeacher.storage.recordLevelResult(state, level.id, stars, points, badgeId);
        updateTopBar();
        renderLevelComplete(level, stars, points, newlyEarned, customSummary);
      }
    };

    level.mount(ctx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLevelComplete(level, stars, points, newlyEarnedBadge, customSummary) {
    window.AITeacher.audio.stopSpeaking();
    window.AITeacher.audio.play('fanfare');
    launchConfetti();

    var levels = getAllPlayableLevels();
    var idx = -1;
    for (var i = 0; i < levels.length; i++) {
      if (levels[i].id === level.id) { idx = i; break; }
    }
    var nextLevel = (idx >= 0 && idx + 1 < levels.length) ? levels[idx + 1] : null;

    var starsVisual = '';
    for (var s = 1; s <= 3; s++) {
      starsVisual += s <= stars ? '⭐' : '☆';
    }

    var headline = stars === 3
      ? 'Awesome Job!'
      : (stars === 2 ? 'Great Work!' : 'Mission Complete!');

    var badgeBannerHtml = '';
    if (level.badgeId) {
      var bm = getBadgeMeta(level.badgeId);
      var bName = bm ? bm.name : level.badgeId;
      var unlockText = level.badgeId === 'first-steps'
        ? 'You finished all of Beginner Meadows! Intermediate Town is now open!'
        : (level.badgeId === 'getting-handy'
            ? (getAdvancedLevels().length > 0
                ? 'You mastered Intermediate Town! Advanced Peaks is now open!'
                : 'You mastered Intermediate Town and the Builder Bench! Advanced Peaks is up next!')
            : 'You conquered ALL THREE LANDS of AI Quest and shipped a real project! 🏆');

      badgeBannerHtml =
        '<div class="badge-unlock-banner">' +
          '<div>' + window.AITeacher.art.badgeSvg(level.badgeId, true) + '</div>' +
          '<h2 style="margin:6px 0 4px;font-size:1.35rem;">' + (newlyEarnedBadge ? '🎉 Badge Unlocked: ' + bName + '!' : '🏅 Badge Earned: ' + bName + '!') + '</h2>' +
          '<p style="margin:0;color:#78350f;font-weight:700;">' + unlockText + '</p>' +
        '</div>';
    }

    stageEl.innerHTML =
      '<section class="level-card complete-card" aria-label="Level Complete">' +
        '<div style="width:104px;height:104px;margin:0 auto 4px;">' + window.AITeacher.art.sparkSvg('celebrate') + '</div>' +
        '<h1 style="margin:0;font-size:1.8rem;font-weight:900;">' + headline + '</h1>' +
        '<div class="complete-stars-row" aria-label="' + stars + ' out of 3 stars">' + starsVisual + '</div>' +
        '<div class="complete-points-pill">+' + points + ' Points ⚡</div>' +
        badgeBannerHtml +
        (customSummary ? '<div style="margin:12px auto;max-width:520px;">' + customSummary + '</div>' : '') +
        '<div class="takeaway-box">' +
          '<strong>What you just learned</strong>' +
          '<div>' + level.takeaway + '</div>' +
        '</div>' +
        '<div class="complete-actions">' +
          (nextLevel ? '<button id="btn-next-level" class="btn btn-primary" type="button">Next: ' + nextLevel.title + ' →</button>' : '') +
          '<button id="btn-back-map" class="btn ' + (nextLevel ? 'btn-soft' : 'btn-primary') + '" type="button">🗺️ Back to Map</button>' +
          '<button id="btn-replay-level" class="btn btn-soft" type="button">↺ Play Again</button>' +
        '</div>' +
      '</section>';

    if (nextLevel) {
      document.getElementById('btn-next-level').addEventListener('click', function () {
        window.AITeacher.audio.play('tap');
        startLevel(nextLevel.id);
      });
    }
    document.getElementById('btn-back-map').addEventListener('click', function () {
      window.AITeacher.audio.play('tap');
      renderMap();
    });
    document.getElementById('btn-replay-level').addEventListener('click', function () {
      window.AITeacher.audio.play('tap');
      startLevel(level.id);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- Modals ---------------- */

  function closeModal() {
    modalOverlayEl.classList.add('hidden');
    modalCardEl.innerHTML = '';
  }

  function openBadgesModal() {
    var listHtml = BADGES_META.map(function (b) {
      var earned = state.badges.indexOf(b.id) !== -1;
      var landText = b.land;
      if (b.id === 'ai-hand' && getAdvancedLevels().length === 0) {
        landText = 'Advanced Peaks (Coming Soon)';
      }
      return (
        '<div class="badge-modal-item ' + (earned ? 'earned' : '') + '">' +
          '<div>' + window.AITeacher.art.badgeSvg(b.id, earned) + '</div>' +
          '<div>' +
            '<div style="font-weight:900;font-size:1.05rem;">' + b.name + (earned ? ' ✓' : '') + '</div>' +
            '<div style="font-size:0.82rem;font-weight:800;color:#64748b;">' + landText + '</div>' +
            '<div style="font-size:0.88rem;margin-top:3px;">' + b.desc + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    modalCardEl.innerHTML =
      '<h2 id="modal-title" style="margin:0 0 12px;font-size:1.4rem;">🏅 Your Badges Shelf</h2>' +
      listHtml +
      '<button id="btn-close-modal" class="btn btn-primary btn-block" type="button" style="margin-top:10px;">Close</button>';

    modalOverlayEl.classList.remove('hidden');
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
  }

  function openConfirmResetModal() {
    modalCardEl.innerHTML =
      '<h2 id="modal-title" style="margin:0 0 10px;font-size:1.35rem;">Start Fresh?</h2>' +
      '<p style="margin:0 0 18px;color:#475569;">This clears your saved stars, points, and badges on this device so you can play again from Level 1.</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
        '<button id="btn-cancel-reset" class="btn btn-soft" type="button">Cancel</button>' +
        '<button id="btn-confirm-reset" class="btn btn-bad" type="button">Reset</button>' +
      '</div>';

    modalOverlayEl.classList.remove('hidden');
    document.getElementById('btn-cancel-reset').addEventListener('click', closeModal);
    document.getElementById('btn-confirm-reset').addEventListener('click', function () {
      state = window.AITeacher.storage.resetState();
      window.AITeacher.audio.setEnabled(false);
      closeModal();
      renderTitleScreen();
    });
  }

  /* ---------------- Boot ---------------- */

  function init() {
    topBarEl = document.getElementById('top-bar');
    stageEl = document.getElementById('stage');
    modalOverlayEl = document.getElementById('modal-overlay');
    modalCardEl = document.getElementById('modal-card');
    confettiLayerEl = document.getElementById('confetti-layer');

    state = window.AITeacher.storage.loadState();
    window.AITeacher.audio.setEnabled(state.soundOn);

    document.getElementById('btn-map').addEventListener('click', function () {
      window.AITeacher.audio.play('tap');
      renderMap();
    });

    document.getElementById('btn-badges').addEventListener('click', function () {
      window.AITeacher.audio.play('tap');
      openBadgesModal();
    });

    document.getElementById('btn-sound').addEventListener('click', function () {
      state.soundOn = !state.soundOn;
      window.AITeacher.audio.setEnabled(state.soundOn);
      window.AITeacher.storage.saveState(state);
      updateTopBar();
    });

    modalOverlayEl.addEventListener('click', function (e) {
      if (e.target === modalOverlayEl) closeModal();
    });

    // Returning players land straight on the map with stars & badges intact (per brief §8)
    if (state.hasStarted || Object.keys(state.completed).length > 0) {
      renderMap();
    } else {
      renderTitleScreen();
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  window.AITeacher.app = {
    renderMap: renderMap,
    startLevel: startLevel
  };
})();
