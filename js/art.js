/* ==========================================================================
   js/art.js — Inline SVG illustrations, Guide Bot ("Spark"), Picture Studio,
   and Badges. 100% self-contained, offline, zero external assets.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};

  // Friendly generic robot guide character ("Spark") — no personal names.
  function sparkSvg(mood) {
    var eyes = '<circle cx="42" cy="52" r="5.5" fill="#17263c"/><circle cx="78" cy="52" r="5.5" fill="#17263c"/>' +
               '<circle cx="44" cy="50" r="2" fill="#fff"/><circle cx="80" cy="50" r="2" fill="#fff"/>';
    var mouth = '<path d="M46 67 Q60 77 74 67" stroke="#17263c" stroke-width="4" stroke-linecap="round" fill="none"/>';
    var extra = '';

    if (mood === 'excited' || mood === 'celebrate') {
      eyes = '<path d="M36 52 Q42 44 48 52" stroke="#17263c" stroke-width="4" stroke-linecap="round" fill="none"/>' +
             '<path d="M72 52 Q78 44 84 52" stroke="#17263c" stroke-width="4" stroke-linecap="round" fill="none"/>';
      mouth = '<path d="M44 64 Q60 80 76 64 Z" fill="#17263c"/>';
      extra = '<text x="92" y="28" font-size="18">✨</text><text x="12" y="30" font-size="16">⭐</text>';
    } else if (mood === 'thinking') {
      eyes = '<circle cx="42" cy="50" r="5" fill="#17263c"/><circle cx="78" cy="50" r="5" fill="#17263c"/>';
      mouth = '<path d="M50 69 Q60 66 70 69" stroke="#17263c" stroke-width="4" stroke-linecap="round" fill="none"/>';
      extra = '<circle cx="101" cy="24" r="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>' +
              '<text x="96" y="29" font-size="13" font-weight="900" fill="#b45309">?</text>';
    } else if (mood === 'detective') {
      extra = '<circle cx="96" cy="76" r="11" fill="#dbeafe" stroke="#2563eb" stroke-width="3.5"/>' +
              '<line x1="104" y1="84" x2="113" y2="93" stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round"/>';
    } else if (mood === 'shield') {
      extra = '<path d="M98 62 L112 67 V78 C112 87 105 93 98 96 C91 93 84 87 84 78 V67 Z" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
              '<path d="M93 79 L97 83 L105 74" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>';
    } else if (mood === 'artist') {
      extra = '<circle cx="100" cy="78" r="12" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>' +
              '<circle cx="96" cy="74" r="2.8" fill="#ef4444"/>' +
              '<circle cx="104" cy="75" r="2.8" fill="#3b82f6"/>' +
              '<circle cx="100" cy="83" r="2.8" fill="#22c55e"/>';
    }

    return (
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spark the guide robot">' +
        '<defs>' +
          '<linearGradient id="sparkBody" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#60a5fa"/>' +
            '<stop offset="100%" stop-color="#2563eb"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<!-- Antenna with Gemini-style star -->' +
        '<line x1="60" y1="26" x2="60" y2="13" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M60 4 L63 11 L70 14 L63 17 L60 24 L57 17 L50 14 L57 11 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.2"/>' +
        '<!-- Ears -->' +
        '<rect x="13" y="46" width="10" height="24" rx="5" fill="#1d4ed8"/>' +
        '<rect x="97" y="46" width="10" height="24" rx="5" fill="#1d4ed8"/>' +
        '<!-- Head -->' +
        '<rect x="21" y="26" width="78" height="64" rx="22" fill="url(#sparkBody)" stroke="#1e40af" stroke-width="3"/>' +
        '<!-- Face Screen -->' +
        '<rect x="30" y="36" width="60" height="44" rx="14" fill="#eff6ff"/>' +
        '<!-- Cheeks -->' +
        '<circle cx="38" cy="64" r="4" fill="#f9a8d4" opacity="0.65"/>' +
        '<circle cx="82" cy="64" r="4" fill="#f9a8d4" opacity="0.65"/>' +
        eyes + mouth +
        '<!-- Little Body Base -->' +
        '<rect x="38" y="92" width="44" height="18" rx="9" fill="#3b82f6" stroke="#1e40af" stroke-width="2.5"/>' +
        '<circle cx="60" cy="101" r="4" fill="#fde047"/>' +
        extra +
      '</svg>'
    );
  }

  function geminiSparkleSvg(size) {
    var s = size || 24;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="gemG" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#60a5fa"/><stop offset="50%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#ec4899"/>' +
        '</linearGradient></defs>' +
        '<path d="M16 2 C17.8 10.5 21.5 14.2 30 16 C21.5 17.8 17.8 21.5 16 30 C14.2 21.5 10.5 17.8 2 16 C10.5 14.2 14.2 10.5 16 2 Z" fill="url(#gemG)"/>' +
      '</svg>'
    );
  }

  // Compact shared visual card builder for Intermediate & Advanced intro diagrams
  function flowIntroSvg(opts) {
    var bg = opts.bg || '#eff6ff';
    var accent = opts.accent || '#2563eb';
    var leftBg = opts.leftBg || '#ffffff';
    var rightBg = opts.rightBg || '#dcfce7';
    var rightStroke = opts.rightStroke || '#22c55e';
    return (
      '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (opts.aria || 'Mission illustration') + '">' +
        '<rect x="10" y="10" width="340" height="150" rx="18" fill="' + bg + '"/>' +
        '<rect x="24" y="34" width="124" height="92" rx="16" fill="' + leftBg + '" stroke="' + accent + '" stroke-width="3"/>' +
        '<text x="86" y="74" text-anchor="middle" font-size="30">' + opts.leftIcon + '</text>' +
        '<text x="86" y="99" text-anchor="middle" font-size="12" font-weight="900" fill="#17263c">' + opts.leftTitle + '</text>' +
        '<text x="86" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4b5d75">' + opts.leftSub + '</text>' +
        '<text x="180" y="88" text-anchor="middle" font-size="24" font-weight="900" fill="' + accent + '">' + (opts.midIcon || '➔') + '</text>' +
        '<rect x="212" y="34" width="124" height="92" rx="16" fill="' + rightBg + '" stroke="' + rightStroke + '" stroke-width="3"/>' +
        '<text x="274" y="74" text-anchor="middle" font-size="30">' + opts.rightIcon + '</text>' +
        '<text x="274" y="99" text-anchor="middle" font-size="12" font-weight="900" fill="#17263c">' + opts.rightTitle + '</text>' +
        '<text x="274" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">' + opts.rightSub + '</text>' +
        '<text x="180" y="148" text-anchor="middle" font-size="12" font-weight="900" fill="#1e3a8a">' + opts.footer + '</text>' +
      '</svg>'
    );
  }

  function levelIntroArt(levelId) {
    var extraArt = {
      i1: { bg: '#f5f3ff', accent: '#7c3aed', leftIcon: '📋', leftTitle: 'Saved Rules', leftSub: 'Set Once', midIcon: '💎', rightIcon: '🤖', rightTitle: 'Custom Gem', rightSub: 'Remembers Always', rightBg: '#ede9fe', rightStroke: '#7c3aed', footer: 'Build a Mini-Gemini Helper!', aria: 'Saved rules powering a custom Gem helper' },
      i2: { bg: '#eff6ff', accent: '#2563eb', leftIcon: '❓', leftTitle: 'Big Question', leftSub: 'Worth a Report', midIcon: '📚', rightIcon: '🔎', rightTitle: 'Full Report', rightSub: 'Check the Sources', rightBg: '#dbeafe', rightStroke: '#2563eb', footer: 'Deep Research + Source Check!', aria: 'Deep Research report with citation checks' },
      i3: { bg: '#ecfdf5', accent: '#059669', leftIcon: '📄', leftTitle: 'Your Pages', leftSub: 'Notes & Docs', midIcon: '📓', rightIcon: '🎧', rightTitle: 'Gemini Notebook', rightSub: 'Audio • Quiz • Cards', rightBg: '#dcfce7', rightStroke: '#16a34a', footer: 'Answers From YOUR Own Sources!', aria: 'Personal pages feeding Gemini Notebook' },
      i4: { bg: '#fff7ed', accent: '#ea580c', leftIcon: '📬', leftTitle: 'Daily Jobs', leftSub: 'Mail • Docs • Web', midIcon: '🧭', rightIcon: '🚪', rightTitle: 'Right Door', rightSub: 'Gmail • Docs • Search', rightBg: '#ffedd5', rightStroke: '#f97316', footer: 'Pick the Best Google AI Door!', aria: 'Routing everyday jobs to the right AI tool' },
      i5: { bg: '#f0f9ff', accent: '#0284c7', leftIcon: '💡', leftTitle: 'App Idea', leftSub: 'Plain Words', midIcon: '🏗️', rightIcon: '📱', rightTitle: 'AI Studio App', rightSub: 'Appears & Remixes', rightBg: '#e0f2fe', rightStroke: '#0284c7', footer: 'Describe It — Watch Version 1 Appear!', aria: 'App idea turning into a preview in Google AI Studio' },
      i6: { bg: '#eef2ff', accent: '#4f46e5', leftIcon: '💬🧠', leftTitle: 'ChatGPT & Claude', leftSub: 'Build & Careful Work', midIcon: '🤝', rightIcon: '⚡🔦', rightTitle: 'Grok & DeepSeek', rightSub: 'Quick Fix & Logic', rightBg: '#e0e7ff', rightStroke: '#4f46e5', footer: 'Meet Your Chat & Reasoning Bench!', aria: 'Four chat and reasoning builder stations' },
      i7: { bg: '#fdf4ff', accent: '#a21caf', leftIcon: '🦅⚡', leftTitle: 'Copilot & Bolt', leftSub: 'Finish Lines & Fast Apps', midIcon: '🛠️', rightIcon: '🦊🎨', rightTitle: 'Lovable & v0', rightSub: 'Web Apps & Crisp UI', rightBg: '#fae8ff', rightStroke: '#c026d3', footer: 'Meet Your Rapid App & UI Bench!', aria: 'Four rapid app and interface builder stations' },
      i8: { bg: '#fef2f2', accent: '#dc2626', leftIcon: '🖍️', leftTitle: 'Sketch First', leftSub: 'Pillowfort Idea', midIcon: '🎬', rightIcon: '🎞️', rightTitle: 'Flow Scene', rightSub: 'Order & Fix Shots', rightBg: '#fee2e2', rightStroke: '#ef4444', footer: 'Sketch It, Direct It, Fix Any Off Shot!', aria: 'Sketching an idea and directing shots in Flow' },
      i9: { bg: '#f0fdfa', accent: '#0d9488', leftIcon: '📦', leftTitle: 'GitHub Shelf', leftSub: 'Town Hub', midIcon: '🔄', rightIcon: '🏠', rightTitle: 'Home Base PC', rightSub: '∞ Never Runs Out', rightBg: '#ccfbf1', rightStroke: '#0d9488', footer: 'Shared Shelf + Your Own Local PC!', aria: 'GitHub shelf connecting to Home Base local PC' },
      i10: { bg: '#fef3c7', accent: '#d97706', leftIcon: '🪫', leftTitle: 'Bar Runs Low', leftSub: 'Save + Note', midIcon: '📦', rightIcon: '🏠', rightTitle: 'Next Builder!', rightSub: 'Picks Up Cold', rightBg: '#fde68a', rightStroke: '#d97706', footer: 'Intermediate Boss: First Relay Handover!', aria: 'Relay baton pass through GitHub shelf' },
      a1: { bg: '#eff6ff', accent: '#1d4ed8', leftIcon: '💬', leftTitle: 'Chat Question', leftSub: 'One Reply', midIcon: '➔', rightIcon: '🤖', rightTitle: 'Agent Job', rightSub: 'Multi-Step Plan', rightBg: '#dbeafe', rightStroke: '#2563eb', footer: 'Agents Take a Whole Job & Run Steps!', aria: 'Chat question versus multi-step AI agent job' },
      a2: { bg: '#eef2ff', accent: '#4338ca', leftIcon: '📋', leftTitle: 'Clear Brief', leftSub: 'Goal + Rules', midIcon: '⚡', rightIcon: '🏗️', rightTitle: 'Antigravity', rightSub: 'Plan • Build • Check', rightBg: '#e0e7ff', rightStroke: '#4f46e5', footer: 'Brief the Desktop Agent & Catch Mistakes!', aria: 'Antigravity desktop agent planning and building' },
      a3: { bg: '#fffbeb', accent: '#b45309', leftIcon: '📦⚡', leftTitle: 'Big vs. Small', leftSub: 'Jobs on Desk', midIcon: '🚦', rightIcon: '🛣️', rightTitle: 'Priority Lanes', rightSub: 'Right Lane, Right Size', rightBg: '#fef3c7', rightStroke: '#f59e0b', footer: 'Keep Big Jobs in Strong Lanes!', aria: 'Sorting big and small jobs into priority lanes' },
      a4: { bg: '#f0fdfa', accent: '#0f766e', leftIcon: '📥', leftTitle: 'Pick Up & Test', leftSub: 'Run at Home', midIcon: '🔧', rightIcon: '📤', rightTitle: 'Fix & Hand Back', rightSub: 'Via GitHub Shelf', rightBg: '#ccfbf1', rightStroke: '#0d9488', footer: 'Home Base: Pick Up, Test Local, Hand Back!', aria: 'Home base local pick-up, test, and hand-back loop' },
      a5: { bg: '#faf5ff', accent: '#7c3aed', leftIcon: '🏗️🤖', leftTitle: 'Cloud Bench', leftSub: 'Energy Bars Rotate', midIcon: '📦', rightIcon: '🏠', rightTitle: 'Home Base', rightSub: 'Always-Ready Stop', rightBg: '#ede9fe', rightStroke: '#7c3aed', footer: 'Run the Full Swap Loop Through GitHub!', aria: 'Full rotation swap workflow through GitHub and Home Base' },
      a6: { bg: '#fff7ed', accent: '#c2410c', leftIcon: '📢', leftTitle: 'Agent Says Done', leftSub: 'A Claim Only!', midIcon: '🔎', rightIcon: '✅', rightTitle: 'Inspect Output', rightSub: 'Verify vs. Order', rightBg: '#ffedd5', rightStroke: '#ea580c', footer: 'Check Real Output Before Trusting Done!', aria: 'Inspecting agent output against the original order' },
      a7: { bg: '#fef3c7', accent: '#b45309', leftIcon: '💡🏗️', leftTitle: 'Idea to Build', leftSub: 'Every Tier Skill', midIcon: '🚀', rightIcon: '🌐', rightTitle: 'Ship Something!', rightSub: 'Tested & Live', rightBg: '#fde68a', rightStroke: '#d97706', footer: 'Final Project: Earn Your AI Hand Badge!', aria: 'Final project shipping from idea to live app' }
    };
    if (extraArt[levelId]) {
      return flowIntroSvg(extraArt[levelId]);
    }
    if (levelId === 'b1') {
      return (
        '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Books stacked beside an AI helper predicting words">' +
          '<rect x="10" y="10" width="340" height="150" rx="18" fill="#eff6ff"/>' +
          '<!-- Stack of books -->' +
          '<rect x="36" y="112" width="84" height="22" rx="5" fill="#3b82f6"/><rect x="44" y="90" width="76" height="22" rx="5" fill="#22c55e"/>' +
          '<rect x="38" y="68" width="82" height="22" rx="5" fill="#f59e0b"/><rect x="46" y="46" width="72" height="22" rx="5" fill="#a855f7"/>' +
          '<text x="78" y="149" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">Mountain of Reading</text>' +
          '<!-- Arrow -->' +
          '<path d="M138 92 H188" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M178 82 L192 92 L178 102" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<!-- Prediction bubble -->' +
          '<rect x="206" y="44" width="128" height="86" rx="16" fill="#ffffff" stroke="#3b82f6" stroke-width="3"/>' +
          '<text x="270" y="74" text-anchor="middle" font-size="14" font-weight="800" fill="#17263c">Next word...</text>' +
          '<rect x="224" y="86" width="92" height="28" rx="9" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>' +
          '<text x="270" y="105" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">Fast Guess!</text>' +
          '<text x="270" y="149" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">Fast Helper, Not Human</text>' +
        '</svg>'
      );
    }
    if (levelId === 'b2') {
      return (
        '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Opening the Gemini chat app">' +
          '<rect x="10" y="10" width="340" height="150" rx="18" fill="#eef2ff"/>' +
          '<rect x="65" y="24" width="230" height="122" rx="18" fill="#ffffff" stroke="#6366f1" stroke-width="3"/>' +
          '<rect x="65" y="24" width="230" height="32" rx="15" fill="#4f46e5"/>' +
          '<text x="180" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">✨ Gemini Chat</text>' +
          '<rect x="155" y="68" width="126" height="26" rx="12" fill="#2563eb"/>' +
          '<text x="218" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Dinner ideas?</text>' +
          '<rect x="80" y="104" width="150" height="30" rx="12" fill="#e0e7ff"/>' +
          '<text x="155" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#1e1b4b">Here are 3 quick meals!</text>' +
        '</svg>'
      );
    }
    if (levelId === 'b3') {
      return (
        '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adding detail cards upgrades a weak question">' +
          '<rect x="10" y="10" width="340" height="150" rx="18" fill="#fefce8"/>' +
          '<rect x="26" y="46" width="120" height="80" rx="14" fill="#fee2e2" stroke="#f87171" stroke-width="2.5"/>' +
          '<text x="86" y="76" text-anchor="middle" font-size="24">🌫️</text>' +
          '<text x="86" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">Vague Question</text>' +
          '<text x="86" y="117" text-anchor="middle" font-size="11" fill="#991b1b">= Meh Answer</text>' +
          '<text x="178" y="95" text-anchor="middle" font-size="24" font-weight="900" fill="#f59e0b">➔</text>' +
          '<rect x="208" y="34" width="128" height="104" rx="14" fill="#dcfce7" stroke="#22c55e" stroke-width="3"/>' +
          '<text x="272" y="64" text-anchor="middle" font-size="24">🎯</text>' +
          '<text x="272" y="88" text-anchor="middle" font-size="13" font-weight="900" fill="#14532d">Clear Details</text>' +
          '<text x="272" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">What • Who • Length</text>' +
          '<text x="272" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">= Great Answer!</text>' +
        '</svg>'
      );
    }
    if (levelId === 'b4') {
      return (
        '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Steering an AI chat with follow-ups">' +
          '<rect x="10" y="10" width="340" height="150" rx="18" fill="#f0f9ff"/>' +
          '<circle cx="110" cy="86" r="46" fill="none" stroke="#1e40af" stroke-width="10"/>' +
          '<circle cx="110" cy="86" r="12" fill="#2563eb"/>' +
          '<line x1="110" y1="86" x2="110" y2="128" stroke="#1e40af" stroke-width="8"/>' +
          '<line x1="110" y1="86" x2="72" y2="70" stroke="#1e40af" stroke-width="8"/>' +
          '<line x1="110" y1="86" x2="148" y2="70" stroke="#1e40af" stroke-width="8"/>' +
          '<rect x="184" y="34" width="150" height="30" rx="12" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>' +
          '<text x="259" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">"Make it shorter!"</text>' +
          '<rect x="184" y="74" width="150" height="30" rx="12" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>' +
          '<text x="259" y="94" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">"Give an example!"</text>' +
          '<rect x="184" y="114" width="150" height="30" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="259" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">"Explain for a kid!"</text>' +
        '</svg>'
      );
    }
    if (levelId === 'b5') {
      return (
        '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Words turning into a picture">' +
          '<rect x="10" y="10" width="340" height="150" rx="18" fill="#f5f3ff"/>' +
          '<rect x="28" y="54" width="118" height="62" rx="14" fill="#ffffff" stroke="#8b5cf6" stroke-width="2.5"/>' +
          '<text x="87" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">"Dog at a</text>' +
          '<text x="87" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">sunny beach"</text>' +
          '<text x="176" y="93" text-anchor="middle" font-size="24">🪄</text>' +
          '<rect x="206" y="30" width="126" height="110" rx="14" fill="#bae6fd" stroke="#7c3aed" stroke-width="4"/>' +
          '<circle cx="298" cy="56" r="14" fill="#fde047"/>' +
          '<rect x="206" y="104" width="126" height="36" rx="6" fill="#fde68a"/>' +
          '<text x="268" y="118" text-anchor="middle" font-size="36">🐕</text>' +
        '</svg>'
      );
    }
    if (levelId === 'b6') {
      return (
        '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Magnifying glass checking facts">' +
          '<rect x="10" y="10" width="340" height="150" rx="18" fill="#fff7ed"/>' +
          '<rect x="34" y="34" width="210" height="102" rx="16" fill="#ffffff" stroke="#fb923c" stroke-width="2.5"/>' +
          '<text x="52" y="64" font-size="13" font-weight="800" fill="#16a34a">✓ Fact 1: True!</text>' +
          '<text x="52" y="92" font-size="13" font-weight="800" fill="#dc2626">? Fact 2: Wait a minute...</text>' +
          '<text x="52" y="120" font-size="13" font-weight="800" fill="#16a34a">✓ Fact 3: True!</text>' +
          '<circle cx="286" cy="78" r="32" fill="#dbeafe" stroke="#2563eb" stroke-width="7"/>' +
          '<line x1="309" y1="101" x2="334" y2="128" stroke="#1e40af" stroke-width="10" stroke-linecap="round"/>' +
          '<text x="286" y="86" text-anchor="middle" font-size="24">🔍</text>' +
        '</svg>'
      );
    }
    if (levelId === 'b7') {
      return (
        '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Shield protecting private info">' +
          '<rect x="10" y="10" width="340" height="150" rx="18" fill="#f0fdf4"/>' +
          '<path d="M180 26 L236 46 V86 C236 118 210 138 180 148 C150 138 124 118 124 86 V46 Z" fill="#22c55e" stroke="#15803d" stroke-width="4"/>' +
          '<text x="180" y="98" text-anchor="middle" font-size="38">🛡️</text>' +
          '<text x="68" y="74" text-anchor="middle" font-size="26">🔑</text>' +
          '<text x="68" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Keep Private</text>' +
          '<text x="292" y="74" text-anchor="middle" font-size="26">💳</text>' +
          '<text x="292" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Never Share</text>' +
        '</svg>'
      );
    }
    // Boss b8
    return (
      '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beginner Boss Challenge trophy and badge">' +
        '<rect x="10" y="10" width="340" height="150" rx="18" fill="#fef3c7"/>' +
        '<circle cx="180" cy="84" r="54" fill="#fde68a" stroke="#f59e0b" stroke-width="5"/>' +
        '<text x="180" y="96" text-anchor="middle" font-size="46">🏆</text>' +
        '<text x="72" y="64" text-anchor="middle" font-size="24">🛡️</text>' +
        '<text x="72" y="114" text-anchor="middle" font-size="24">🎯</text>' +
        '<text x="288" y="64" text-anchor="middle" font-size="24">🔍</text>' +
        '<text x="288" y="114" text-anchor="middle" font-size="24">🎨</text>' +
        '<text x="180" y="152" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">Use Every Beginner Skill!</text>' +
      '</svg>'
    );
  }

  // Dynamic Picture Studio Canvas (used in Level 5 & Boss Level 8)
  function studioSceneSvg(opts) {
    var subject = opts.subject || 'dog';      // 'dog' | 'cat' | 'robot' | 'picnic' | 'pasta' | 'letter'
    var setting = opts.setting || 'beach';    // 'beach' | 'park' | 'space' | 'cafe' | 'kitchen' | 'garden'
    var style = opts.style || 'bright';       // 'bright' | 'sunset' | 'starry'
    var glitch = Boolean(opts.glitch);

    var skyTop = '#38bdf8', skyBot = '#bae6fd';
    if (style === 'sunset') { skyTop = '#f97316'; skyBot = '#fde68a'; }
    if (style === 'starry' || setting === 'space') { skyTop = '#1e1b4b'; skyBot = '#312e81'; }

    var ground = '';
    if (setting === 'beach') {
      ground = '<rect x="0" y="140" width="400" height="32" fill="#0284c7"/>' +
               '<path d="M0 165 Q100 152 200 165 T400 165 V240 H0 Z" fill="#fde68a"/>';
    } else if (setting === 'park' || setting === 'garden') {
      ground = '<path d="M0 158 Q120 135 240 158 T400 154 V240 H0 Z" fill="#4ade80"/>' +
               '<circle cx="62" cy="128" r="28" fill="#16a34a"/><rect x="56" y="148" width="12" height="24" fill="#92400e"/>' +
               '<circle cx="342" cy="130" r="24" fill="#15803d"/><rect x="337" y="148" width="10" height="22" fill="#92400e"/>';
    } else if (setting === 'space') {
      ground = '<ellipse cx="200" cy="232" rx="220" ry="62" fill="#94a3b8"/>' +
               '<circle cx="90" cy="205" r="14" fill="#64748b"/><circle cx="308" cy="212" r="18" fill="#64748b"/>' +
               '<circle cx="70" cy="48" r="20" fill="#f97316" opacity="0.85"/>';
    } else if (setting === 'kitchen' || setting === 'cafe') {
      ground = '<rect x="0" y="152" width="400" height="88" fill="#fef3c7"/>' +
               '<rect x="0" y="146" width="400" height="14" fill="#b45309"/>' +
               '<rect x="30" y="34" width="84" height="72" rx="8" fill="#bae6fd" stroke="#ffffff" stroke-width="5"/>';
    }

    var skyDecor = '';
    if (style === 'starry' || setting === 'space') {
      skyDecor = '<circle cx="48" cy="36" r="3" fill="#fef08a"/><circle cx="132" cy="28" r="2.5" fill="#fff"/>' +
                 '<circle cx="255" cy="42" r="3" fill="#fef08a"/><circle cx="340" cy="30" r="3.5" fill="#fff"/>' +
                 '<circle cx="315" cy="58" r="20" fill="#fef08a"/>';
    } else {
      skyDecor = '<circle cx="332" cy="48" r="24" fill="#fde047"/>' +
                 '<ellipse cx="95" cy="48" rx="34" ry="15" fill="#ffffff" opacity="0.9"/>' +
                 '<ellipse cx="118" cy="52" rx="24" ry="12" fill="#ffffff" opacity="0.9"/>';
    }

    var subjectArt = '';
    if (subject === 'dog') {
      subjectArt =
        '<g transform="translate(200,158)">' +
          '<ellipse cx="0" cy="22" rx="36" ry="24" fill="#f59e0b"/>' +
          '<circle cx="0" cy="-14" r="28" fill="#fbbf24"/>' +
          '<ellipse cx="-26" cy="-10" rx="10" ry="20" fill="#b45309"/>' +
          '<ellipse cx="26" cy="-10" rx="10" ry="20" fill="#b45309"/>' +
          '<circle cx="-10" cy="-18" r="4" fill="#17263c"/><circle cx="10" cy="-18" r="4" fill="#17263c"/>' +
          '<ellipse cx="0" cy="-7" rx="7" ry="5" fill="#17263c"/>' +
          '<path d="M-9 2 Q0 10 9 2" stroke="#17263c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '</g>';
    } else if (subject === 'cat') {
      subjectArt =
        '<g transform="translate(200,158)">' +
          '<ellipse cx="0" cy="22" rx="32" ry="24" fill="#fb923c"/>' +
          '<polygon points="-24,-24 -16,-48 -4,-28" fill="#ea580c"/>' +
          '<polygon points="24,-24 16,-48 4,-28" fill="#ea580c"/>' +
          '<circle cx="0" cy="-14" r="26" fill="#fdba74"/>' +
          '<circle cx="-9" cy="-17" r="4" fill="#17263c"/><circle cx="9" cy="-17" r="4" fill="#17263c"/>' +
          '<polygon points="-4,-9 4,-9 0,-4" fill="#ec4899"/>' +
          '<path d="M-8 1 Q0 7 8 1" stroke="#17263c" stroke-width="2.5" fill="none"/>' +
        '</g>';
    } else if (subject === 'robot') {
      subjectArt =
        '<g transform="translate(200,156)">' +
          '<rect x="-28" y="-34" width="56" height="44" rx="14" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>' +
          '<rect x="-20" y="-25" width="40" height="26" rx="8" fill="#eff6ff"/>' +
          '<circle cx="-9" cy="-13" r="4" fill="#17263c"/><circle cx="9" cy="-13" r="4" fill="#17263c"/>' +
          '<path d="M-8 -4 Q0 2 8 -4" stroke="#17263c" stroke-width="3" fill="none"/>' +
          '<rect x="-22" y="14" width="44" height="32" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>' +
          '<circle cx="0" cy="30" r="6" fill="#fde047"/>' +
        '</g>';
    } else if (subject === 'picnic') {
      subjectArt = '<text x="200" y="176" text-anchor="middle" font-size="64">🧺</text>';
    } else if (subject === 'pasta') {
      subjectArt = '<text x="200" y="176" text-anchor="middle" font-size="64">🍝</text>';
    } else {
      subjectArt = '<text x="200" y="176" text-anchor="middle" font-size="64">✉️</text>';
    }

    // Intentional silly AI glitch for Level 5 Part 2!
    var glitchArt = '';
    if (glitch) {
      glitchArt =
        '<g aria-label="Funny AI glitch: giant floating purple rubber duck in the sky">' +
          '<ellipse cx="195" cy="54" rx="44" ry="26" fill="#a855f7" stroke="#581c87" stroke-width="3"/>' +
          '<circle cx="232" cy="40" r="18" fill="#a855f7" stroke="#581c87" stroke-width="3"/>' +
          '<polygon points="248,38 266,44 248,50" fill="#f97316"/>' +
          '<circle cx="236" cy="36" r="3.5" fill="#fff"/>' +
          '<rect x="130" y="84" width="142" height="22" rx="9" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>' +
          '<text x="201" y="99" text-anchor="middle" font-size="11" font-weight="900" fill="#854d0e">Wait — a giant purple duck?!</text>' +
        '</g>';
    }

    var caption = opts.caption
      ? '<rect x="14" y="206" width="372" height="26" rx="10" fill="rgba(23,38,60,0.78)"/>' +
        '<text x="200" y="223" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">' + opts.caption + '</text>'
      : '';

    return (
      '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Generated AI picture preview">' +
        '<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="' + skyTop + '"/><stop offset="100%" stop-color="' + skyBot + '"/>' +
        '</linearGradient></defs>' +
        '<rect x="0" y="0" width="400" height="240" fill="url(#skyG)"/>' +
        skyDecor + ground + subjectArt + glitchArt + caption +
      '</svg>'
    );
  }

  function badgeSvg(badgeId, earned) {
    var fill = earned ? '#fbbf24' : '#cbd5e1';
    var stroke = earned ? '#b45309' : '#94a3b8';
    var icon = badgeId === 'first-steps' ? '🌱' : (badgeId === 'getting-handy' ? '🛠️' : '🚀');
    return (
      '<svg width="56" height="56" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="28" fill="' + fill + '" stroke="' + stroke + '" stroke-width="4"/>' +
        '<circle cx="32" cy="32" r="21" fill="rgba(255,255,255,0.45)"/>' +
        '<text x="32" y="40" text-anchor="middle" font-size="24">' + (earned ? icon : '🔒') + '</text>' +
      '</svg>'
    );
  }

  window.AITeacher.art = {
    sparkSvg: sparkSvg,
    geminiSparkleSvg: geminiSparkleSvg,
    levelIntroArt: levelIntroArt,
    studioSceneSvg: studioSceneSvg,
    badgeSvg: badgeSvg
  };
})();
