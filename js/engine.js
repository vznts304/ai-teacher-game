/* ==========================================================================
   js/engine.js — Shared Lightweight Mission Engine (CSS/SVG/Emoji only)
   Powers Intermediate Town & Advanced Peaks from compact data configs.
   Zero external libraries, zero personal names.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------------- Shared Visual Scene Widgets ---------------- */

  function renderKeeperBanner(keeper) {
    if (!keeper) return '';
    return (
      '<div class="keeper-banner" style="--keeper-accent:' + (keeper.color || '#2563eb') + ';">' +
        '<div class="keeper-emblem" aria-hidden="true">' + keeper.icon + '</div>' +
        '<div class="keeper-info">' +
          '<div class="keeper-station">' + escHtml(keeper.station) + '</div>' +
          '<div class="keeper-role">' + escHtml(keeper.name) + ' • ' + escHtml(keeper.role) + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderEnergyStrip(strip) {
    if (!strip || !strip.stations) return '';
    var html = '<div class="energy-strip" aria-label="Builder bench energy bars">';
    strip.stations.forEach(function (st) {
      var activeCls = st.active ? ' is-active' : '';
      var pct = typeof st.pct === 'number' ? st.pct : 100;
      var barCls = st.kind === 'home' ? 'bar-home' :
                   (st.kind === 'hub' ? 'bar-hub' :
                   (pct <= 15 ? 'bar-empty' : (pct <= 35 ? 'bar-low' : (pct <= 65 ? 'bar-mid' : 'bar-full'))));
      var statusLabel = st.status || (st.kind === 'home' ? '∞ Always Ready' : (st.kind === 'hub' ? 'Hub Shelf' : pct + '%'));
      html +=
        '<div class="energy-node' + activeCls + ' kind-' + (st.kind || 'cloud') + '">' +
          '<div class="en-top">' +
            '<span class="en-icon" aria-hidden="true">' + st.icon + '</span>' +
            '<span class="en-name">' + escHtml(st.name) + '</span>' +
          '</div>' +
          (st.kind === 'hub'
            ? '<div class="en-hub-tag">' + escHtml(statusLabel) + '</div>'
            : '<div class="en-bar-track"><div class="en-bar-fill ' + barCls + '" style="width:' + (st.kind === 'home' ? 100 : Math.max(6, pct)) + '%;"></div></div>' +
              '<div class="en-status ' + barCls + '">' + escHtml(statusLabel) + '</div>') +
          (st.active ? '<div class="en-baton">📦 Baton Here</div>' : '') +
        '</div>';
    });
    html += '</div>';
    return html;
  }

  function renderToolWindow(win) {
    if (!win) return '';
    var bg = win.headerBg || 'linear-gradient(90deg, #1d4ed8 0%, #4f46e5 100%)';
    return (
      '<div class="tool-window">' +
        '<div class="tool-win-bar" style="background:' + bg + ';">' +
          '<span class="tool-win-icon" aria-hidden="true">' + (win.icon || '✨') + '</span>' +
          '<span class="tool-win-title">' + escHtml(win.title || 'Practice Window') + '</span>' +
          (win.badge ? '<span class="tool-win-badge">' + escHtml(win.badge) + '</span>' : '') +
        '</div>' +
        '<div class="tool-win-body">' + (win.bodyHtml || '') + '</div>' +
      '</div>'
    );
  }

  function renderHandoffBoard(board) {
    if (!board) return '';
    return (
      '<div class="handoff-board">' +
        '<div class="hb-header">' +
          '<span>📦 GitHub Hub Shelf</span>' +
          '<span class="hb-repo">' + escHtml(board.repo || 'project-hub / main') + '</span>' +
        '</div>' +
        '<div class="hb-files">' +
          '<span class="hb-file-chip">📄 PROJECT.md: ' + escHtml(board.projectState || 'In progress') + '</span>' +
          '<span class="hb-file-chip">📋 HANDOFF.md</span>' +
        '</div>' +
        '<div class="hb-note">' + (board.noteHtml || '<em>Waiting for handoff note...</em>') + '</div>' +
      '</div>'
    );
  }

  function renderStoryboard(sb) {
    if (!sb || !sb.shots) return '';
    var html = '<div class="storyboard-strip">';
    sb.shots.forEach(function (shot, i) {
      var cls = shot.glitch ? ' shot-glitch' : (shot.fixed ? ' shot-fixed' : '');
      html +=
        '<div class="storyboard-frame' + cls + '">' +
          '<div class="sf-num">Shot ' + (i + 1) + '</div>' +
          '<div class="sf-art" aria-hidden="true">' + shot.art + '</div>' +
          '<div class="sf-cap">' + escHtml(shot.caption) + '</div>' +
          (shot.tag ? '<div class="sf-tag">' + escHtml(shot.tag) + '</div>' : '') +
        '</div>';
    });
    html += '</div>';
    return html;
  }

  function renderAppMockup(mock) {
    if (!mock) return '';
    var pills = (mock.features || []).map(function (f) {
      return '<div class="app-mock-item">' + f + '</div>';
    }).join('');
    return (
      '<div class="app-mockup">' +
        '<div class="app-mock-bar">' +
          '<span class="am-dot d1"></span><span class="am-dot d2"></span><span class="am-dot d3"></span>' +
          '<span class="am-title">' + escHtml(mock.title || 'Live App Preview') + '</span>' +
        '</div>' +
        '<div class="app-mock-screen" style="' + (mock.screenStyle || '') + '">' +
          '<div class="am-hero">' + (mock.heroHtml || '') + '</div>' +
          (pills ? '<div class="app-mock-list">' + pills + '</div>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function renderSceneBlock(scene) {
    if (!scene) return '';
    var html = '';
    if (scene.keeper) html += renderKeeperBanner(scene.keeper);
    if (scene.energyStrip) html += renderEnergyStrip(scene.energyStrip);
    if (scene.handoffBoard) html += renderHandoffBoard(scene.handoffBoard);
    if (scene.storyboard) html += renderStoryboard(scene.storyboard);
    if (scene.appMockup) html += renderAppMockup(scene.appMockup);
    if (scene.toolWindow) html += renderToolWindow(scene.toolWindow);
    if (scene.html) html += scene.html;
    return html;
  }

  /* ---------------- Shared Sequence Runner ---------------- */

  function resolveStep(rawStep, mState) {
    if (typeof rawStep === 'function') {
      return rawStep(mState);
    }
    if (rawStep && rawStep.byTrack && mState.track && rawStep.byTrack[mState.track]) {
      var base = {};
      Object.keys(rawStep).forEach(function (k) {
        if (k !== 'byTrack') base[k] = rawStep[k];
      });
      var over = rawStep.byTrack[mState.track];
      Object.keys(over).forEach(function (k) {
        base[k] = over[k];
      });
      return base;
    }
    return rawStep;
  }

  function runMission(ctx, config) {
    var stepIdx = 0;
    var mistakes = 0;
    var mState = { track: null, picks: {}, notes: [] };

    function advance() {
      stepIdx += 1;
      if (stepIdx < config.steps.length) {
        renderCurrentStep();
      } else {
        var summaryHtml = typeof config.summary === 'function' ? config.summary(mState) : (config.summary || '');
        ctx.finish(mistakes, summaryHtml);
      }
    }

    function renderCurrentStep() {
      var step = resolveStep(config.steps[stepIdx], mState);
      ctx.setSteps(stepIdx, config.steps.length);
      ctx.container.innerHTML = '';

      if (step.type === 'chooseTrack') {
        renderChooseTrack(step);
      } else if (step.type === 'assemble') {
        renderAssemble(step);
      } else if (step.type === 'route') {
        renderRoute(step);
      } else if (step.type === 'order') {
        renderOrder(step);
      } else if (step.type === 'inspect') {
        renderInspect(step);
      } else if (step.type === 'localTest') {
        renderLocalTest(step);
      } else {
        renderPick(step);
      }
    }

    /* ---- 1. Choose Track (Boss / Final Project selector) ---- */
    function renderChooseTrack(step) {
      if (step.goal) {
        var g = document.createElement('div');
        g.className = 'goal-banner';
        g.innerHTML = '<span style="font-size:1.35rem;">🎯</span><span>' + step.goal + '</span>';
        ctx.container.appendChild(g);
      }
      ctx.container.appendChild(ctx.createGuideRow(step.mood || 'excited', step.prompt));
      if (step.scene) {
        var sc = document.createElement('div');
        sc.innerHTML = renderSceneBlock(step.scene);
        ctx.container.appendChild(sc);
      }
      var grid = document.createElement('div');
      grid.className = 'boss-task-grid';
      step.tracks.forEach(function (tr) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'boss-task-card';
        btn.setAttribute('data-track', tr.id);
        btn.innerHTML =
          '<span class="bt-icon">' + tr.icon + '</span>' +
          '<span class="bt-title">' + escHtml(tr.title) + '</span>' +
          '<span class="bt-desc">' + escHtml(tr.desc) + '</span>';
        btn.addEventListener('click', function () {
          ctx.playSound('good');
          mState.track = tr.id;
          mState.trackMeta = tr;
          advance();
        });
        grid.appendChild(btn);
      });
      ctx.container.appendChild(grid);
    }

    /* ---- 2. Pick (Choice chips / action cards / detective pick) ---- */
    function renderPick(step) {
      var solved = false;
      var hintText = '';
      var goodText = '';
      var chosenCorrectIdx = -1;

      function draw() {
        ctx.container.innerHTML = '';
        if (step.bossBar) {
          var bb = document.createElement('div');
          bb.className = 'boss-steps-bar';
          bb.style.gridTemplateColumns = 'repeat(' + step.bossBar.labels.length + ', 1fr)';
          step.bossBar.labels.forEach(function (lbl, i) {
            var cls = i < step.bossBar.active ? 'done' : (i === step.bossBar.active ? 'active' : '');
            bb.innerHTML += '<div class="boss-step-pill ' + cls + '">' + (i < step.bossBar.active ? '✓ ' : '') + escHtml(lbl) + '</div>';
          });
          ctx.container.appendChild(bb);
        }
        if (step.goal) {
          var g = document.createElement('div');
          g.className = 'goal-banner';
          g.innerHTML = '<span style="font-size:1.35rem;">🎯</span><span>' + step.goal + '</span>';
          ctx.container.appendChild(g);
        }
        ctx.container.appendChild(ctx.createGuideRow(solved ? 'celebrate' : (step.mood || 'happy'), step.prompt));

        var sceneToShow = (solved && step.solvedScene) ? step.solvedScene : step.scene;
        if (sceneToShow) {
          var sc = document.createElement('div');
          sc.innerHTML = renderSceneBlock(sceneToShow);
          ctx.container.appendChild(sc);
        }

        if (hintText && !solved) {
          var h = document.createElement('div');
          h.className = 'feedback-box info';
          h.innerHTML = '<span class="feedback-icon">💡</span><div>' + hintText + '</div>';
          ctx.container.appendChild(h);
        }

        var chips = document.createElement('div');
        chips.className = 'choice-chips';
        step.choices.forEach(function (ch, idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          var cls = 'choice-chip-btn';
          if (solved && idx === chosenCorrectIdx) cls += ' correct';
          btn.className = cls;
          btn.disabled = solved;
          btn.setAttribute('data-choice-idx', String(idx));
          if (ch.correct) btn.setAttribute('data-correct', '1');
          btn.innerHTML =
            '<span style="font-size:1.35rem;flex-shrink:0;">' + (ch.icon || '👉') + '</span>' +
            '<span><strong>' + escHtml(ch.label) + '</strong>' +
              (ch.sub ? '<br><span style="font-weight:600;font-size:0.88rem;color:#4b5d75;">' + escHtml(ch.sub) + '</span>' : '') +
            '</span>';
          btn.addEventListener('click', function () {
            if (solved) return;
            if (ch.correct) {
              ctx.playSound('good');
              solved = true;
              chosenCorrectIdx = idx;
              hintText = '';
              goodText = ch.goodMsg || step.goodMsg || 'Nice pick! That works great.';
              if (step.saveKey) mState.picks[step.saveKey] = ch.value || ch.label;
              draw();
            } else {
              mistakes += 1;
              ctx.playSound('bad');
              hintText = ch.hint || 'Not quite — think about what this tool does best and try another option!';
              draw();
            }
          });
          chips.appendChild(btn);
        });
        ctx.container.appendChild(chips);

        if (solved) {
          var fb = document.createElement('div');
          fb.className = 'feedback-box good';
          fb.innerHTML = '<span class="feedback-icon">✅</span><div>' + goodText + '</div>';
          ctx.container.appendChild(fb);

          var nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'btn btn-primary btn-block btn-step-next';
          nextBtn.style.marginTop = '14px';
          nextBtn.textContent = step.nextLabel || (stepIdx + 1 < config.steps.length ? 'Continue →' : 'Collect My Stars! ⭐');
          nextBtn.addEventListener('click', function () {
            ctx.playSound('tap');
            advance();
          });
          ctx.container.appendChild(nextBtn);
        }
      }

      draw();
    }

    /* ---- 3. Assemble (Build a Gem / Notebook / App Spec / Agent Brief) ---- */
    function renderAssemble(step) {
      var added = [];
      var trapMsg = '';
      var needed = step.needed || step.cards.filter(function (c) { return c.helpful; }).length;

      function draw() {
        ctx.container.innerHTML = '';
        if (step.bossBar) {
          var bb = document.createElement('div');
          bb.className = 'boss-steps-bar';
          bb.style.gridTemplateColumns = 'repeat(' + step.bossBar.labels.length + ', 1fr)';
          step.bossBar.labels.forEach(function (lbl, i) {
            var cls = i < step.bossBar.active ? 'done' : (i === step.bossBar.active ? 'active' : '');
            bb.innerHTML += '<div class="boss-step-pill ' + cls + '">' + (i < step.bossBar.active ? '✓ ' : '') + escHtml(lbl) + '</div>';
          });
          ctx.container.appendChild(bb);
        }
        ctx.container.appendChild(ctx.createGuideRow(added.length >= needed ? 'excited' : (step.mood || 'happy'), step.prompt));

        if (step.keeper) {
          var kp = document.createElement('div');
          kp.innerHTML = renderKeeperBanner(step.keeper);
          ctx.container.appendChild(kp);
        }

        var pct = Math.round((added.length / needed) * 100);
        var meterColor = added.length === 0 ? '#94a3b8' : (added.length < needed ? '#f59e0b' : '#22c55e');

        var tokensHtml = added.map(function (id) {
          var c = step.cards.filter(function (x) { return x.id === id; })[0];
          return '<span class="prompt-token">+ ' + escHtml(c.short || c.text) + '</span>';
        }).join(' ');

        var previewContent = '';
        if (typeof step.renderPreview === 'function') {
          previewContent = step.renderPreview(added, step.cards);
        } else if (step.previews) {
          previewContent = step.previews[Math.min(added.length, step.previews.length - 1)];
        } else if (step.appMockTitle) {
          var featList = added.map(function (id) {
            var c = step.cards.filter(function (x) { return x.id === id; })[0];
            return (c.icon || '✓') + ' ' + escHtml(c.previewLabel || c.text);
          });
          previewContent = renderAppMockup({
            title: step.appMockTitle,
            heroHtml: step.appMockHero || '<strong>Your App Preview</strong>',
            features: featList.length ? featList : ['<em style="color:#64748b;">Tap cards below to watch features appear...</em>']
          });
        }

        var layout = document.createElement('div');
        layout.className = 'workshop-layout';
        layout.innerHTML =
          '<div class="workshop-box">' +
            '<h3>' + escHtml(step.leftTitle || 'Your Build') + '</h3>' +
            '<div class="prompt-builder-text">' +
              '<span>' + escHtml(step.baseText || '') + '</span> ' +
              (tokensHtml || '<em style="color:#94a3b8;">Tap the helpful cards below...</em>') +
            '</div>' +
            '<div class="quality-meter">' +
              '<div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;">' +
                '<span>' + escHtml(step.meterName || 'Readiness') + '</span>' +
                '<span>' + added.length + ' / ' + needed + (added.length >= needed ? ' Ready! 🎯' : '') + '</span>' +
              '</div>' +
              '<div class="quality-bar-track"><div class="quality-bar-fill" style="width:' + Math.max(10, pct) + '%;background:' + meterColor + ';"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="workshop-box">' +
            '<h3>' + escHtml(step.rightTitle || 'Live Preview') + '</h3>' +
            '<div>' + previewContent + '</div>' +
          '</div>';
        ctx.container.appendChild(layout);

        if (trapMsg) {
          var td = document.createElement('div');
          td.className = 'feedback-box bad';
          td.innerHTML = '<span class="feedback-icon">😅</span><div>' + trapMsg + '</div>';
          ctx.container.appendChild(td);
        }

        var grid = document.createElement('div');
        grid.className = 'detail-cards-grid';
        step.cards.forEach(function (c) {
          var isAdded = added.indexOf(c.id) !== -1;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'detail-card-btn' + (isAdded ? ' added' : '');
          btn.disabled = isAdded || added.length >= needed;
          if (c.helpful) btn.setAttribute('data-helpful', '1');
          btn.innerHTML =
            '<span class="dc-tag">' + (isAdded ? '✓ ' : '+ ') + escHtml(c.tag) + '</span>' +
            '<span class="dc-val">' + escHtml(c.text) + '</span>';
          btn.addEventListener('click', function () {
            if (!c.helpful) {
              mistakes += 1;
              ctx.playSound('bad');
              trapMsg = c.trapMsg || 'That card would hurt your setup — try a clearer, helpful card instead!';
              draw();
              return;
            }
            trapMsg = '';
            ctx.playSound('good');
            added.push(c.id);
            draw();
          });
          grid.appendChild(btn);
        });
        ctx.container.appendChild(grid);

        if (added.length >= needed) {
          var doneWrap = document.createElement('div');
          doneWrap.innerHTML =
            '<div class="feedback-box good"><span class="feedback-icon">🎯</span><div>' + (step.goodMsg || 'Awesome build! Everything is lined up cleanly.') + '</div></div>' +
            '<button type="button" class="btn btn-primary btn-block btn-step-next" style="margin-top:14px;">' +
              escHtml(step.nextLabel || (stepIdx + 1 < config.steps.length ? 'Continue →' : 'Collect My Stars! ⭐')) +
            '</button>';
          ctx.container.appendChild(doneWrap);
          doneWrap.querySelector('.btn-step-next').addEventListener('click', function () {
            ctx.playSound('tap');
            advance();
          });
        }
      }

      draw();
    }

    /* ---- 4. Route (Sort jobs to tools, bench stations, or Priority Lanes) ---- */
    function renderRoute(step) {
      var itemIdx = 0;
      var cardDone = false;
      var feedback = null;

      function draw() {
        var item = step.items[itemIdx];
        ctx.container.innerHTML = '';

        ctx.container.appendChild(ctx.createGuideRow(cardDone ? 'excited' : (step.mood || 'thinking'),
          (step.promptPrefix || 'Job ') + (itemIdx + 1) + ' of ' + step.items.length + ': ' + (step.prompt || 'Tap the best match below!')));

        if (step.keeper) {
          var kp = document.createElement('div');
          kp.innerHTML = renderKeeperBanner(step.keeper);
          ctx.container.appendChild(kp);
        }

        if (step.energyStrip) {
          var es = document.createElement('div');
          es.innerHTML = renderEnergyStrip(step.energyStrip);
          ctx.container.appendChild(es);
        }

        var card = document.createElement('div');
        card.className = 'sort-card' + (cardDone ? ' pop-good' : '');
        card.innerHTML =
          (item.sizeTag ? '<div class="job-size-pill size-' + (item.sizeKind || 'mid') + '">' + escHtml(item.sizeTag) + '</div>' : '') +
          '<span class="sort-card-icon" aria-hidden="true">' + item.icon + '</span>' +
          '<p class="sort-card-text">' + escHtml(item.text) + '</p>' +
          (item.sub ? '<p style="margin:6px 0 0;color:#4b5d75;font-weight:700;font-size:0.92rem;">' + escHtml(item.sub) + '</p>' : '');
        ctx.container.appendChild(card);

        var grid = document.createElement('div');
        grid.className = 'route-grid cols-' + (step.destinations.length <= 3 ? step.destinations.length : 2);
        step.destinations.forEach(function (dest) {
          var btn = document.createElement('button');
          btn.type = 'button';
          var isMatch = dest.id === item.target;
          btn.className = 'route-dest-btn' + (cardDone && isMatch ? ' correct' : '');
          btn.disabled = cardDone;
          btn.setAttribute('data-dest', dest.id);
          if (isMatch) btn.setAttribute('data-correct', '1');
          btn.innerHTML =
            '<span class="rd-icon" aria-hidden="true">' + dest.icon + '</span>' +
            '<span class="rd-name">' + escHtml(dest.label) + '</span>' +
            (dest.sub ? '<span class="rd-sub">' + escHtml(dest.sub) + '</span>' : '');
          btn.addEventListener('click', function () {
            if (cardDone) return;
            if (dest.id === item.target) {
              cardDone = true;
              ctx.playSound('good');
              feedback = { kind: 'good', text: item.goodMsg };
              draw();
            } else {
              mistakes += 1;
              ctx.playSound('bad');
              var wrongMsg = (item.wrongHints && item.wrongHints[dest.id]) || item.hint || 'Try another door — think about what fits this job best!';
              feedback = { kind: 'info', text: wrongMsg };
              draw();
            }
          });
          grid.appendChild(btn);
        });
        ctx.container.appendChild(grid);

        if (feedback) {
          var fbEl = document.createElement('div');
          fbEl.className = 'feedback-box ' + feedback.kind;
          fbEl.innerHTML = '<span class="feedback-icon">' + (feedback.kind === 'good' ? '✅' : '💡') + '</span><div>' + feedback.text + '</div>';
          ctx.container.appendChild(fbEl);
        }

        if (cardDone) {
          var nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'btn btn-primary btn-block btn-step-next';
          nextBtn.style.marginTop = '14px';
          nextBtn.textContent = itemIdx + 1 < step.items.length
            ? 'Next Job →'
            : (step.nextLabel || (stepIdx + 1 < config.steps.length ? 'Continue →' : 'Collect My Stars! ⭐'));
          nextBtn.addEventListener('click', function () {
            ctx.playSound('tap');
            if (itemIdx + 1 < step.items.length) {
              itemIdx += 1;
              cardDone = false;
              feedback = null;
              draw();
            } else {
              advance();
            }
          });
          ctx.container.appendChild(nextBtn);
        }
      }

      draw();
    }

    /* ---- 5. Order (Tap sequence in order: Storyboard shots / Workflow loop) ---- */
    function renderOrder(step) {
      var picked = [];
      var hintText = '';

      function draw() {
        var complete = picked.length === step.sequence.length;
        ctx.container.innerHTML = '';
        ctx.container.appendChild(ctx.createGuideRow(complete ? 'celebrate' : (step.mood || 'happy'), step.prompt));

        if (step.scene) {
          var sc = document.createElement('div');
          sc.innerHTML = renderSceneBlock(step.scene);
          ctx.container.appendChild(sc);
        }

        // Visual sequence slots
        var slots = document.createElement('div');
        slots.className = 'order-slots-row';
        for (var i = 0; i < step.sequence.length; i++) {
          var item = picked[i];
          slots.innerHTML +=
            '<div class="order-slot ' + (item ? 'filled' : '') + '">' +
              '<div class="os-num">' + (i + 1) + '</div>' +
              (item
                ? '<div class="os-art">' + item.icon + '</div><div class="os-label">' + escHtml(item.label) + '</div>'
                : '<div class="os-empty">Tap #' + (i + 1) + '</div>') +
            '</div>';
        }
        ctx.container.appendChild(slots);

        if (hintText) {
          var h = document.createElement('div');
          h.className = 'feedback-box info';
          h.innerHTML = '<span class="feedback-icon">💡</span><div>' + hintText + '</div>';
          ctx.container.appendChild(h);
        }

        var pool = document.createElement('div');
        pool.className = 'choice-chips';
        var displayItems = step.displayOrder
          ? step.displayOrder.map(function (idx) { return step.sequence[idx]; })
          : step.sequence;

        displayItems.forEach(function (it) {
          var already = picked.indexOf(it) !== -1;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-chip-btn' + (already ? ' correct' : '');
          btn.disabled = already || complete;
          if (!already && step.sequence[picked.length] === it) {
            btn.setAttribute('data-next-order', '1');
          }
          btn.innerHTML = '<span style="font-size:1.5rem;">' + it.icon + '</span><span><strong>' + escHtml(it.label) + '</strong>' + (it.sub ? ' — ' + escHtml(it.sub) : '') + '</span>';
          btn.addEventListener('click', function () {
            if (already || complete) return;
            var expected = step.sequence[picked.length];
            if (it === expected) {
              ctx.playSound('good');
              hintText = '';
              picked.push(it);
              draw();
            } else {
              mistakes += 1;
              ctx.playSound('bad');
              hintText = expected.hint || 'Close! Think about what needs to happen in step ' + (picked.length + 1) + ' first.';
              draw();
            }
          });
          pool.appendChild(btn);
        });
        ctx.container.appendChild(pool);

        if (complete) {
          var fb = document.createElement('div');
          fb.className = 'feedback-box good';
          fb.innerHTML = '<span class="feedback-icon">🎬</span><div>' + (step.goodMsg || 'Perfect order from start to finish!') + '</div>';
          ctx.container.appendChild(fb);

          var nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'btn btn-primary btn-block btn-step-next';
          nextBtn.style.marginTop = '14px';
          nextBtn.textContent = step.nextLabel || (stepIdx + 1 < config.steps.length ? 'Continue →' : 'Collect My Stars! ⭐');
          nextBtn.addEventListener('click', function () {
            ctx.playSound('tap');
            advance();
          });
          ctx.container.appendChild(nextBtn);
        }
      }

      draw();
    }

    /* ---- 6. Inspect (Spot the mismatch / bad source / wrong agent step) ---- */
    function renderInspect(step) {
      var selectedIdx = null;
      var solved = false;
      var feedback = null;

      function draw() {
        ctx.container.innerHTML = '';
        if (step.bossBar) {
          var bb = document.createElement('div');
          bb.className = 'boss-steps-bar';
          bb.style.gridTemplateColumns = 'repeat(' + step.bossBar.labels.length + ', 1fr)';
          step.bossBar.labels.forEach(function (lbl, i) {
            var cls = i < step.bossBar.active ? 'done' : (i === step.bossBar.active ? 'active' : '');
            bb.innerHTML += '<div class="boss-step-pill ' + cls + '">' + (i < step.bossBar.active ? '✓ ' : '') + escHtml(lbl) + '</div>';
          });
          ctx.container.appendChild(bb);
        }
        ctx.container.appendChild(ctx.createGuideRow(solved ? 'celebrate' : 'detective', step.prompt));

        if (step.scene) {
          var sc = document.createElement('div');
          sc.innerHTML = renderSceneBlock(step.scene);
          ctx.container.appendChild(sc);
        }

        if (step.orderBox) {
          var ob = document.createElement('div');
          ob.className = 'order-spec-box';
          ob.innerHTML = '<div class="osb-label">📋 Original Order</div><div>' + step.orderBox + '</div>';
          ctx.container.appendChild(ob);
        }

        var win = document.createElement('div');
        win.className = 'tool-window';
        win.innerHTML =
          '<div class="tool-win-bar" style="background:' + (step.winBg || 'linear-gradient(90deg, #0f172a 0%, #334155 100%)') + ';">' +
            '<span>' + (step.winIcon || '🔎') + '</span>' +
            '<span class="tool-win-title">' + escHtml(step.winTitle || 'Inspect This Output') + '</span>' +
          '</div>' +
          '<div style="padding:14px;">' +
            '<div class="fact-list" id="eng-inspect-list"></div>' +
            '<button id="btn-eng-inspect" class="btn btn-primary btn-block" type="button" ' + (selectedIdx === null || solved ? 'disabled' : '') + '>' + escHtml(step.checkLabel || 'Flag This Issue! 🔍') + '</button>' +
          '</div>';
        ctx.container.appendChild(win);

        var listEl = document.getElementById('eng-inspect-list');
        step.items.forEach(function (it, i) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fact-item-btn' + (selectedIdx === i ? ' selected' : '') + (solved && it.isBug ? ' bug-caught' : '');
          btn.disabled = solved;
          if (it.isBug) btn.setAttribute('data-bug', '1');
          btn.innerHTML =
            '<span class="fact-num">' + (i + 1) + '</span>' +
            '<span>' + it.html + '</span>';
          btn.addEventListener('click', function () {
            ctx.playSound('tap');
            selectedIdx = i;
            feedback = null;
            draw();
          });
          listEl.appendChild(btn);
        });

        document.getElementById('btn-eng-inspect').addEventListener('click', function () {
          if (selectedIdx === null || solved) return;
          var chosen = step.items[selectedIdx];
          if (chosen.isBug) {
            solved = true;
            ctx.playSound('good');
            feedback = { kind: 'good', text: chosen.goodMsg || step.goodMsg || 'Great catch!' };
          } else {
            mistakes += 1;
            ctx.playSound('bad');
            feedback = { kind: 'info', text: chosen.hint || 'That part actually matches the order! Check the other lines closely.' };
          }
          draw();
        });

        if (feedback) {
          var fb = document.createElement('div');
          fb.className = 'feedback-box ' + feedback.kind;
          fb.innerHTML = '<span class="feedback-icon">' + (feedback.kind === 'good' ? '✅' : '🔎') + '</span><div>' + feedback.text + '</div>';
          ctx.container.appendChild(fb);
        }

        if (solved) {
          var nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'btn btn-primary btn-block btn-step-next';
          nextBtn.style.marginTop = '14px';
          nextBtn.textContent = step.nextLabel || (stepIdx + 1 < config.steps.length ? 'Continue →' : 'Collect My Stars! ⭐');
          nextBtn.addEventListener('click', function () {
            ctx.playSound('tap');
            advance();
          });
          ctx.container.appendChild(nextBtn);
        }
      }

      draw();
    }

    /* ---- 7. Local Test Console (Home Base: Press Run -> Spot Bug -> Fix -> Re-Run Green!) ---- */
    function renderLocalTest(step) {
      var phase = 0; // 0 = ready to run, 1 = test ran & bug spotted -> pick fix, 2 = fixed -> ready to re-run, 3 = all green!
      var hintText = '';

      function draw() {
        ctx.container.innerHTML = '';
        if (step.bossBar) {
          var bb = document.createElement('div');
          bb.className = 'boss-steps-bar';
          bb.style.gridTemplateColumns = 'repeat(' + step.bossBar.labels.length + ', 1fr)';
          step.bossBar.labels.forEach(function (lbl, i) {
            var cls = i < step.bossBar.active ? 'done' : (i === step.bossBar.active ? 'active' : '');
            bb.innerHTML += '<div class="boss-step-pill ' + cls + '">' + (i < step.bossBar.active ? '✓ ' : '') + escHtml(lbl) + '</div>';
          });
          ctx.container.appendChild(bb);
        }

        var guideMsg = phase === 0 ? step.promptRun
          : (phase === 1 ? step.promptFix
          : (phase === 2 ? (step.promptRerun || 'Nice fix! Tap Re-Run Local Test to verify everything passes green!')
          : (step.goodMsg || 'All checks passed at Home Base!')));
        ctx.container.appendChild(ctx.createGuideRow(phase === 3 ? 'celebrate' : (phase === 1 ? 'detective' : 'happy'), guideMsg));

        if (step.scene) {
          var sc = document.createElement('div');
          sc.innerHTML = renderSceneBlock(step.scene);
          ctx.container.appendChild(sc);
        }

        var checksHtml = step.checks.map(function (chk) {
          var status = 'pending';
          var icon = '⚪';
          if (phase === 1) {
            status = chk.failsInitially ? 'fail' : 'pass';
            icon = chk.failsInitially ? '❌' : '✅';
          } else if (phase === 2) {
            status = chk.failsInitially ? 'patched' : 'pass';
            icon = chk.failsInitially ? '🔧' : '✅';
          } else if (phase === 3) {
            status = 'pass';
            icon = '✅';
          }
          var detail = (phase === 1 && chk.failsInitially && chk.failDetail)
            ? '<div class="tc-detail">' + escHtml(chk.failDetail) + '</div>'
            : ((phase === 3 && chk.passDetail) ? '<div class="tc-detail ok">' + escHtml(chk.passDetail) + '</div>' : '');
          return '<div class="test-check-row status-' + status + '"><span>' + icon + '</span><div><strong>' + escHtml(chk.label) + '</strong>' + detail + '</div></div>';
        }).join('');

        var consoleBox = document.createElement('div');
        consoleBox.className = 'test-console';
        consoleBox.innerHTML =
          '<div class="tc-bar"><span>🏠 Home Base • Local Test Runner</span><span class="tc-badge">' + (phase === 3 ? 'ALL PASS' : (phase === 1 ? '1 ISSUE FOUND' : 'OFFLINE • FREE')) + '</span></div>' +
          '<div class="tc-body">' + checksHtml + '</div>';
        ctx.container.appendChild(consoleBox);

        if (phase === 0) {
          var runBtn = document.createElement('button');
          runBtn.type = 'button';
          runBtn.className = 'btn btn-good btn-block btn-local-run';
          runBtn.style.marginTop = '14px';
          runBtn.textContent = '▶ Run Local Test on Home PC';
          runBtn.addEventListener('click', function () {
            ctx.playSound('tap');
            phase = 1;
            draw();
          });
          ctx.container.appendChild(runBtn);
          return;
        }

        if (phase === 1) {
          if (hintText) {
            var h = document.createElement('div');
            h.className = 'feedback-box info';
            h.innerHTML = '<span class="feedback-icon">💡</span><div>' + hintText + '</div>';
            ctx.container.appendChild(h);
          }
          var chips = document.createElement('div');
          chips.className = 'choice-chips';
          step.fixes.forEach(function (fx) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-chip-btn';
            if (fx.correct) btn.setAttribute('data-correct', '1');
            btn.innerHTML = '<span>🔧</span><span>' + escHtml(fx.label) + '</span>';
            btn.addEventListener('click', function () {
              if (fx.correct) {
                ctx.playSound('good');
                hintText = '';
                phase = 2;
                draw();
              } else {
                mistakes += 1;
                ctx.playSound('bad');
                hintText = fx.hint || 'Look at the red ❌ test line above and pick the fix that solves it!';
                draw();
              }
            });
            chips.appendChild(btn);
          });
          ctx.container.appendChild(chips);
          return;
        }

        if (phase === 2) {
          var rerunBtn = document.createElement('button');
          rerunBtn.type = 'button';
          rerunBtn.className = 'btn btn-good btn-block btn-local-rerun';
          rerunBtn.style.marginTop = '14px';
          rerunBtn.textContent = '▶ Re-Run Local Test to Verify';
          rerunBtn.addEventListener('click', function () {
            ctx.playSound('good');
            phase = 3;
            draw();
          });
          ctx.container.appendChild(rerunBtn);
          return;
        }

        // Phase 3: all green!
        var fb = document.createElement('div');
        fb.className = 'feedback-box good';
        fb.innerHTML = '<span class="feedback-icon">🏠</span><div>' + (step.passSummary || 'Verified on your own machine — zero cloud credits spent!') + '</div>';
        ctx.container.appendChild(fb);

        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn btn-primary btn-block btn-step-next';
        nextBtn.style.marginTop = '14px';
        nextBtn.textContent = step.nextLabel || (stepIdx + 1 < config.steps.length ? 'Continue →' : 'Collect My Stars! ⭐');
        nextBtn.addEventListener('click', function () {
          ctx.playSound('tap');
          advance();
        });
        ctx.container.appendChild(nextBtn);
      }

      draw();
    }

    renderCurrentStep();
  }

  window.AITeacher.engine = {
    runMission: runMission,
    renderKeeperBanner: renderKeeperBanner,
    renderEnergyStrip: renderEnergyStrip,
    renderToolWindow: renderToolWindow,
    renderHandoffBoard: renderHandoffBoard,
    renderStoryboard: renderStoryboard,
    renderAppMockup: renderAppMockup
  };
})();
