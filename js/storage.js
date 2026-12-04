/* ==========================================================================
   js/storage.js — Local device progress persistence (localStorage)
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};

  var STORAGE_KEY = 'ai_teacher_game_save_v1';

  function defaultState() {
    return {
      hasStarted: false,
      completed: {},   // { 'b1': { stars: 3, points: 100 } }
      badges: [],      // ['first-steps']
      soundOn: false,  // Off by default per brief
      lastLevelId: null
    };
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var base = defaultState();
      return {
        hasStarted: Boolean(parsed.hasStarted),
        completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
        badges: Array.isArray(parsed.badges) ? parsed.badges : [],
        soundOn: Boolean(parsed.soundOn),
        lastLevelId: parsed.lastLevelId || null
      };
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota / private-mode errors gracefully
    }
  }

  function resetState() {
    var fresh = defaultState();
    saveState(fresh);
    return fresh;
  }

  function getTotals(state) {
    var stars = 0;
    var points = 0;
    var completedCount = 0;
    var keys = Object.keys(state.completed || {});
    for (var i = 0; i < keys.length; i++) {
      var rec = state.completed[keys[i]];
      if (rec && rec.stars) {
        stars += rec.stars;
        points += rec.points || 0;
        completedCount += 1;
      }
    }
    return {
      stars: stars,
      points: points,
      completedCount: completedCount,
      badgesCount: (state.badges || []).length
    };
  }

  function recordLevelResult(state, levelId, stars, points, badgeId) {
    var prev = state.completed[levelId];
    var bestStars = prev ? Math.max(prev.stars, stars) : stars;
    var bestPoints = prev ? Math.max(prev.points || 0, points) : points;
    state.completed[levelId] = {
      stars: bestStars,
      points: bestPoints
    };
    state.hasStarted = true;
    state.lastLevelId = levelId;

    var newlyEarnedBadge = false;
    if (badgeId && state.badges.indexOf(badgeId) === -1) {
      state.badges.push(badgeId);
      newlyEarnedBadge = true;
    }
    saveState(state);
    return newlyEarnedBadge;
  }

  window.AITeacher.storage = {
    loadState: loadState,
    saveState: saveState,
    resetState: resetState,
    getTotals: getTotals,
    recordLevelResult: recordLevelResult
  };
})();
