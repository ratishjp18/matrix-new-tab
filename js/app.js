/* ============================================================
   Matrix New Tab — app.js
   Multi-page layout: 2 rows × 6 cols per page.
   Wheel / keyboard / dot navigation between pages.
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_VERSION = 9;   // bumped — local speedtest icon
  const COLS            = 6;
  const ROWS            = 2;
  const PAGE_SIZE       = COLS * ROWS;
  const P1_COUNT        = 12;

  /* ----------------------------------------------------------
     Page 1 apps
  ---------------------------------------------------------- */
  const PAGE1_APPS = [
    { id: 'google',     name: 'Google',      url: 'https://www.google.com',                     icon: 'https://logo.clearbit.com/google.com',                                                                                            glowColor: 'rgba(66,133,244,0.55)' },
    { id: 'outlook',    name: 'Outlook',     url: 'https://outlook.cloud.microsoft/mail/?bO=1', icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://outlook.live.com&size=256',  glowColor: 'rgba(0,120,212,0.55)'  },
    { id: 'gitlab',     name: 'GitLab',      url: 'https://git.sunwaretechnologies.com/',        icon: 'app-icons/images.jpeg', glowColor: 'rgba(252,109,38,0.55)' },
    { id: 'chatgpt',    name: 'ChatGPT',     url: 'https://chat.openai.com',                    icon: 'https://logo.clearbit.com/openai.com',                                                                                            glowColor: 'rgba(16,163,127,0.55)' },
    { id: 'claude',     name: 'Claude',      url: 'https://claude.ai',                          icon: 'app-icons/claude.jpg',                                                                                                           glowColor: 'rgba(212,107,64,0.55)' },
    { id: 'chatgpt-temp', name: 'ChatGPT Temp', url: 'https://chatgpt.com/?temporary-chat=true',  icon: 'app-icons/chatgpt-logo-chat-gpt-icon-on-black-background-free-vector.jpg',                                                       glowColor: 'rgba(16,163,127,0.55)' },
    { id: 'greythr',    name: 'GreytHR',     url: 'https://sunwaretech.greythr.com/v3/portal/ess/home', icon: 'app-icons/unnamed.png',                                                                                                      glowColor: 'rgba(0,185,150,0.55)'  },
    { id: 'speedtest',  name: 'Speedtest',   url: 'https://www.speedtest.net/',      icon: 'app-icons/speedtest.png',                                                                                                             glowColor: 'rgba(0,185,150,0.55)'  },
    { id: 'diffchecker', name: 'Diff Checker', url: 'https://www.diffchecker.com/',   icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.diffchecker.com&size=256',   glowColor: 'rgba(0,255,65,0.55)'   },
    { id: 'w3schools',  name: 'W3 School',   url: 'https://www.w3schools.com/go/index.php', icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.w3schools.com&size=256', glowColor: 'rgba(4,170,109,0.55)'  },
    { id: 'applemusic', name: 'Apple Music', url: 'https://music.apple.com',         icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://music.apple.com&size=256',   glowColor: 'rgba(252,60,68,0.55)'  },
    { id: 'incognito',  name: 'Incognito',   url: '', type: 'incognito',              icon: 'app-icons/incognito.jpg',                                                                                                          glowColor: 'rgba(0,255,65,0.55)'   },
  ];

  /* ----------------------------------------------------------
     Overflow apps
  ---------------------------------------------------------- */
  const OVERFLOW_APPS = [
    { id: 'relim-qa',   name: 'Relim QA',         url: 'https://ed-qa.sunwaretechnologies.com', icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://ed-qa.sunwaretechnologies.com&size=256', glowColor: 'rgba(0,255,65,0.60)'  },
    { id: 'protocol-sim', name: 'Protocol Simulator', url: 'https://simulator-dev.sunwaretechnologies.com/', icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://simulator-dev.sunwaretechnologies.com&size=256', glowColor: 'rgba(0,255,65,0.60)' },
    { id: 'bug-tracker', name: 'Bug Tracker',      url: 'https://project.sunwaretechnologies.com/projects/edgedata360/work_packages?query_id=117', icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://project.sunwaretechnologies.com&size=256', glowColor: 'rgba(0,255,65,0.60)' },
    { id: 'appletv',    name: 'Apple TV+',        url: 'https://tv.apple.com',          icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://tv.apple.com&size=256',         glowColor: 'rgba(255,255,255,0.35)' },
    { id: 'sonyliv',    name: 'SonyLIV',          url: 'https://www.sonyliv.com',       icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.sonyliv.com&size=256',      glowColor: 'rgba(0,112,206,0.55)'   },
    { id: 'zee5',       name: 'ZEE5',             url: 'https://www.zee5.com',          icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.zee5.com&size=256',         glowColor: 'rgba(100,28,161,0.55)'  },
    { id: 'relim-local', name: 'Relim Local',     url: 'http://localhost:5173/home',    icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://ed-qa.sunwaretechnologies.com&size=256', glowColor: 'rgba(0,255,65,0.60)'  },
    { id: 'protocol-sim-local', name: 'Protocol Simulator Local', url: 'http://localhost:4800/', icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://simulator-dev.sunwaretechnologies.com&size=256', glowColor: 'rgba(0,255,65,0.60)' },
    { id: 'amazon',     name: 'Amazon',           url: 'https://www.amazon.in',         icon: 'https://logo.clearbit.com/amazon.in',                                                                                               glowColor: 'rgba(255,153,0,0.55)'   },
    { id: 'ajio',       name: 'AJIO',             url: 'https://www.ajio.com',          icon: 'https://logo.clearbit.com/ajio.com',                                                                                                glowColor: 'rgba(220,38,38,0.55)'   },
    { id: 'decathlon',  name: 'Decathlon',        url: 'https://www.decathlon.in',      icon: 'https://logo.clearbit.com/decathlon.in',                                                                                            glowColor: 'rgba(0,130,200,0.55)'   },
    { id: 'souled',     name: 'The Souled Store', url: 'https://www.thesouledstore.com',icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.thesouledstore.com&size=256',glowColor: 'rgba(239,68,68,0.55)'   },
    { id: 'pvr',        name: 'PVR Cinemas',      url: 'https://www.pvrcinemas.com',    icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.pvrcinemas.com&size=256',    glowColor: 'rgba(220,38,38,0.55)'   },
    { id: 'district',   name: 'District',         url: 'https://www.district.in/',      icon: 'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.district.in&size=256',      glowColor: 'rgba(0,255,65,0.60)'    },
    { id: 'proxy',      name: 'Proxy',            url: 'https://www.proxysite.com',     icon: 'https://logo.clearbit.com/proxysite.com',                                                                                           glowColor: 'rgba(0,255,65,0.60)'    },
    { id: 'linkedin',   name: 'LinkedIn',         url: 'https://www.linkedin.com/',     icon: 'https://logo.clearbit.com/linkedin.com',                                                                                            glowColor: 'rgba(10,102,194,0.55)'  },
  ];

  /* ----------------------------------------------------------
     State
  ---------------------------------------------------------- */
  let tileSize        = 'large';
  let bgSpeed         = '80';
  let glowEnabled     = 'off';
  let charSetKey      = 'classic';
  let density         = '90';
  let streamGap       = '50';
  let tileLabels      = 'hover';
  let showClock       = true;
  let idleFloat       = true;
  let idleGlowOn      = false;
  let clockFormat     = '24h';
  let currentPage     = 0;
  let totalPages      = 0;
  let isTransitioning = false;
  let navCooldown     = false;

  /* ----------------------------------------------------------
     Storage
  ---------------------------------------------------------- */
  function loadSettings() {
    return new Promise(resolve => {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.sync.get(['tileSize','bgSpeed','glowEnabled','charSetKey','density','streamGap','tileLabels',
                                  'showClock','idleFloat','idleGlowOn','clockFormat','storageVersion'], data => {
          if (data.storageVersion !== STORAGE_VERSION) {
            // Preserve any existing user settings — only fill in missing ones
            tileSize    = data.tileSize    || 'large';
            const rawSpeed = data.bgSpeed  || '80';
            const legacyMap = { slow: '8', normal: '40', fast: '80' };
            bgSpeed     = legacyMap[rawSpeed] || rawSpeed;
            glowEnabled = data.glowEnabled || 'off';
            charSetKey  = data.charSetKey  || 'classic';
            const rawDensity = data.density || '90';
            const densityMap = { sparse: '35', normal: '65', dense: '90' };
            density     = densityMap[rawDensity] || rawDensity;
            tileLabels  = data.tileLabels  || 'hover';
            showClock   = data.showClock   !== undefined ? data.showClock   : true;
            idleFloat   = data.idleFloat   !== undefined ? data.idleFloat   : true;
            idleGlowOn  = data.idleGlowOn  !== undefined ? data.idleGlowOn  : false;
            clockFormat = data.clockFormat || '24h';
            // Just stamp the new version, keep everything else
            chrome.storage.sync.set({ tileSize, bgSpeed, glowEnabled, charSetKey, density, streamGap, tileLabels,
              showClock, idleFloat, idleGlowOn, clockFormat, storageVersion: STORAGE_VERSION });
          } else {
            tileSize   = data.tileSize   || 'large';
            const rawSpeed = data.bgSpeed || '80';
            const legacyMap = { slow: '8', normal: '40', fast: '80' };
            bgSpeed    = legacyMap[rawSpeed] || rawSpeed;
            glowEnabled= data.glowEnabled|| 'off';
            charSetKey = data.charSetKey || 'classic';
            const rawDensity = data.density || '90';
            const densityMap = { sparse: '35', normal: '65', dense: '90' };
            density    = densityMap[rawDensity] || rawDensity;
            streamGap  = data.streamGap  || '50';
            tileLabels = data.tileLabels || 'hover';
            showClock   = data.showClock   !== undefined ? data.showClock   : true;
            idleFloat   = data.idleFloat   !== undefined ? data.idleFloat   : true;
            idleGlowOn  = data.idleGlowOn  !== undefined ? data.idleGlowOn  : false;
            clockFormat = data.clockFormat || '24h';
          }
          resolve();
        });
      } else { resolve(); }
    });
  }

  function saveSettings() {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.set({ tileSize, bgSpeed, glowEnabled, charSetKey, density, streamGap, tileLabels,
        showClock, idleFloat, idleGlowOn, clockFormat, storageVersion: STORAGE_VERSION });
    }
  }

  /* ----------------------------------------------------------
     Build all pages
  ---------------------------------------------------------- */
  function buildPages() {
    const overflowPages = Math.ceil(OVERFLOW_APPS.length / PAGE_SIZE);
    totalPages = 1 + overflowPages;

    const track = document.getElementById('pages-track');
    track.innerHTML = '';
    track.style.transition = 'none';
    track.style.transform  = 'translateY(0)';

    track.appendChild(createPageEl(PAGE1_APPS, PAGE_SIZE - P1_COUNT, 0));
    for (let p = 0; p < overflowPages; p++) {
      track.appendChild(createPageEl(OVERFLOW_APPS.slice(p * PAGE_SIZE, (p + 1) * PAGE_SIZE), 0, p + 1));
    }

    renderPageDots();
    goToPage(currentPage, false);
  }

  function createPageEl(apps, emptyCount, pageIndex) {
    const section = document.createElement('section');
    section.className = 'page';
    section.setAttribute('aria-label', `Page ${pageIndex + 1}`);

    const grid = document.createElement('div');
    grid.className = `page-grid page-grid--${tileSize}`;
    grid.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

    apps.forEach((app, i) => grid.appendChild(createTileEl(app, i)));
    for (let i = 0; i < emptyCount; i++) {
      const s = document.createElement('div');
      s.className = 'tile tile--empty';
      s.setAttribute('aria-hidden', 'true');
      grid.appendChild(s);
    }

    section.appendChild(grid);
    return section;
  }

  function createTileEl(app, index) {
    const col   = index % COLS;
    const row   = Math.floor(index / COLS);
    const delay = `${Math.round(Math.abs(col - (COLS - 1) / 2) * 50 + row * 90)}ms`;
    const floatDur   = (3.0 + (index * 0.31 % 1.8)).toFixed(2);
    const floatDelay = (index * 0.43 % 4.0).toFixed(2);

    if (app.type === 'incognito') {
      const tile = document.createElement('div');
      tile.className = 'tile';
      tile.style.setProperty('--glow-color', app.glowColor);
      tile.style.animationDelay = delay;
      tile.style.setProperty('--float-dur',   `${floatDur}s`);
      tile.style.setProperty('--float-delay', `${floatDelay}s`);
      tile.setAttribute('role', 'button'); tile.setAttribute('tabindex', '0');
      tile.setAttribute('aria-label', 'Open Incognito window');
      tile.innerHTML = `<div class="tile__icon-wrap"><img class="tile__icon" src="${escapeAttr(app.icon)}" alt="" draggable="false"></div><span class="tile__tooltip">${app.name}</span>`;
      const launch = () => {
        if (typeof chrome !== 'undefined' && chrome.windows) {
          chrome.windows.create({ incognito: true }, () => {
            if (chrome.runtime.lastError) alert('Enable "Allow in Incognito" for Matrix New Tab in chrome://extensions.');
          });
        }
      };
      tile.addEventListener('click', launch);
      tile.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launch(); } });
      tile.addEventListener('mousedown', e => e.preventDefault()); // stop browser focusing on click
      return tile;
    }

    const tile = document.createElement('a');
    tile.className = 'tile';
    tile.href      = app.url;
    tile.style.setProperty('--glow-color', app.glowColor);
    tile.style.animationDelay = delay;
    tile.style.setProperty('--float-dur',   `${floatDur}s`);
    tile.style.setProperty('--float-delay', `${floatDelay}s`);
    tile.setAttribute('aria-label', app.name);

    const domain    = getDomain(app.url);
    const iconSrc   = app.icon || `https://logo.clearbit.com/${domain}`;
    const fallback1 = `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=256`;

    tile.innerHTML = `
      <div class="tile__icon-wrap">
        <img class="tile__icon" src="${escapeAttr(iconSrc)}" alt="" draggable="false"
             data-fallback1="${escapeAttr(fallback1)}" data-fallback2="app-icons/fallback.svg">
      </div>
      <span class="tile__tooltip">${app.name}</span>`;
    tile.addEventListener('mousedown', e => e.preventDefault()); // stop browser focusing on click
    return tile;
  }

  /* ----------------------------------------------------------
     Page navigation
  ---------------------------------------------------------- */
  function goToPage(index, animate = true) {
    const track = document.getElementById('pages-track');
    const isWrap = animate && (
      (index === 0 && currentPage === totalPages - 1) ||
      (index === totalPages - 1 && currentPage === 0)
    );

    if (isWrap) {
      isTransitioning = navCooldown = true;
      track.style.transition = 'opacity 0.18s ease';
      track.style.opacity    = '0';
      setTimeout(() => {
        track.style.transition = 'none';
        track.style.transform  = `translateY(${-index * 100}vh)`;
        currentPage = index; updatePageDots();
        void track.getBoundingClientRect();
        track.style.transition = 'opacity 0.18s ease';
        track.style.opacity    = '1';
        setTimeout(() => { track.style.opacity = ''; track.style.transition = ''; isTransitioning = navCooldown = false; }, 220);
      }, 200);
      return;
    }

    currentPage = Math.max(0, Math.min(index, totalPages - 1));

    if (animate) {
      const pulse = document.createElement('div');
      pulse.className = 'page-warp-pulse';
      document.body.appendChild(pulse);
      requestAnimationFrame(() => {
        pulse.classList.add('visible');
        setTimeout(() => { pulse.classList.remove('visible'); pulse.addEventListener('transitionend', () => pulse.remove(), { once: true }); }, 200);
      });
      track.classList.add('pages-track--sliding');
      track.style.transition = 'transform 0.35s cubic-bezier(0.77,0,0.175,1)';
      isTransitioning = true;
      setTimeout(() => { track.classList.remove('pages-track--sliding'); isTransitioning = false; }, 400);
    } else {
      track.style.transition = 'none';
    }

    track.style.transform = `translateY(${-currentPage * 100}vh)`;
    updatePageDots();
  }

  function navigate(dir) {
    if (isTransitioning || navCooldown) return;
    let next = currentPage + dir;
    if (next >= totalPages) next = 0;
    if (next < 0) next = totalPages - 1;
    spawnScanLine(dir);
    navCooldown = true;
    setTimeout(() => { navCooldown = false; }, 450);
    goToPage(next);
  }

  function setupNavigation() {
    document.body.style.overflow = 'hidden';
    document.addEventListener('wheel', e => { if (Math.abs(e.deltaY) < 10) return; e.preventDefault(); navigate(e.deltaY > 0 ? 1 : -1); }, { passive: false });
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); navigate(1); }
      if (e.key === 'ArrowUp'   || e.key === 'PageUp')   { e.preventDefault(); navigate(-1); }
      if (e.ctrlKey && e.key >= '1' && e.key <= '9') { e.preventDefault(); goToPage(parseInt(e.key, 10) - 1); }
    });
    let touchStartY = 0;
    document.addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, { passive: true });
    document.addEventListener('touchend',   e => { const d = touchStartY - e.changedTouches[0].clientY; if (Math.abs(d) < 40) return; navigate(d > 0 ? 1 : -1); }, { passive: true });
  }

  /* ----------------------------------------------------------
     Page dots
  ---------------------------------------------------------- */
  function renderPageDots() {
    const nav = document.getElementById('page-dots');
    nav.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.className = 'page-dot' + (i === currentPage ? ' page-dot--active' : '');
      dot.setAttribute('aria-label', `Go to page ${i + 1}`);
      dot.addEventListener('click', () => goToPage(i));
      nav.appendChild(dot);
    }
    updatePageCounter();
  }

  function updatePageDots() {
    document.querySelectorAll('.page-dot').forEach((dot, i) => dot.classList.toggle('page-dot--active', i === currentPage));
    updatePageCounter();
  }

  function updatePageCounter() {
    const el = document.getElementById('page-counter');
    if (el) el.textContent = `${currentPage + 1} / ${totalPages}`;
  }

  /* ----------------------------------------------------------
     Settings panel
  ---------------------------------------------------------- */
  const settingsToggle = document.getElementById('settings-toggle');
  const settingsPanel  = document.getElementById('settings-panel');
  const settingsClose  = document.getElementById('settings-close');

  const openPanel  = () => { settingsPanel.classList.add('open');    settingsToggle.classList.add('panel-open');    settingsToggle.setAttribute('aria-expanded','true');  };
  const closePanel = () => { settingsPanel.classList.remove('open'); settingsToggle.classList.remove('panel-open'); settingsToggle.setAttribute('aria-expanded','false'); };

  settingsToggle.addEventListener('click', () => settingsPanel.classList.contains('open') ? closePanel() : openPanel());
  settingsClose.addEventListener('click', closePanel);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && settingsPanel.classList.contains('open')) closePanel(); });
  document.addEventListener('click', e => { if (settingsPanel.classList.contains('open') && !settingsPanel.contains(e.target) && !settingsToggle.contains(e.target)) closePanel(); });

  // Tile size
  document.querySelectorAll('.size-btn').forEach(btn => btn.addEventListener('click', () => {
    tileSize = btn.dataset.size;
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    saveSettings(); buildPages();
  }));

  // Rain speed — continuous slider (1–100 → 0.025–2.5 multiplier)
  const speedSlider = document.getElementById('speed-slider');

  function syncSpeedSlider() {
    if (!speedSlider) return;
    const pct = ((+speedSlider.value - 1) / 99) * 100;
    speedSlider.style.setProperty('--fill-pct', pct.toFixed(1) + '%');
  }

  if (speedSlider) {
    speedSlider.addEventListener('input', () => {
      bgSpeed = speedSlider.value;          // store as "1"–"100"
      syncSpeedSlider();
      document.documentElement.dataset.bgSpeed = bgSpeed;
      document.dispatchEvent(new CustomEvent('matrixBgSpeedChange'));
      saveSettings();
    });
  }

  // Character set
  document.querySelectorAll('.charset-btn').forEach(btn => btn.addEventListener('click', () => {
    charSetKey = btn.dataset.charset;
    document.querySelectorAll('.charset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.dispatchEvent(new CustomEvent('matrixCharsetChange', { detail: charSetKey }));
    saveSettings();
  }));

  // Density — continuous slider (1–100 → 0.01–1.0 fraction)
  const densitySlider = document.getElementById('density-slider');

  function syncDensitySlider() {
    if (!densitySlider) return;
    const pct = ((+densitySlider.value - 1) / 99) * 100;
    densitySlider.style.setProperty('--fill-pct', pct.toFixed(1) + '%');
  }

  if (densitySlider) {
    densitySlider.addEventListener('input', () => {
      density = densitySlider.value;
      syncDensitySlider();
      document.dispatchEvent(new CustomEvent('matrixDensityChange', { detail: density }));
      saveSettings();
    });
  }

  // Stream gap slider
  const gapSlider = document.getElementById('gap-slider');

  function syncGapSlider() {
    if (!gapSlider) return;
    const pct = ((+gapSlider.value) / 100) * 100;
    gapSlider.style.setProperty('--fill-pct', pct.toFixed(1) + '%');
  }

  if (gapSlider) {
    gapSlider.addEventListener('input', () => {
      streamGap = gapSlider.value;
      syncGapSlider();
      document.dispatchEvent(new CustomEvent('matrixStreamGapChange', { detail: streamGap }));
      saveSettings();
    });
  }

  // Glow — toggle switch
  const glowToggle = document.getElementById('glow-toggle');
  if (glowToggle) {
    glowToggle.addEventListener('change', () => {
      glowEnabled = glowToggle.checked ? 'on' : 'off';
      document.dispatchEvent(new CustomEvent('matrixGlowChange', { detail: glowEnabled }));
      saveSettings();
    });
  }

  // Tile labels — toggle switch
  const labelsToggle = document.getElementById('labels-toggle');
  if (labelsToggle) {
    labelsToggle.addEventListener('change', () => {
      tileLabels = labelsToggle.checked ? 'always' : 'hover';
      applyTileLabels();
      saveSettings();
    });
  }

  // Show Clock & Date
  const clockToggle = document.getElementById('clock-toggle');
  if (clockToggle) {
    clockToggle.addEventListener('change', () => {
      showClock = clockToggle.checked;
      applyClockVisibility();
      saveSettings();
    });
  }

  // Idle Float
  const idleFloatToggle = document.getElementById('idle-float-toggle');
  if (idleFloatToggle) {
    idleFloatToggle.addEventListener('change', () => {
      idleFloat = idleFloatToggle.checked;
      applyIdleFloat();
      saveSettings();
    });
  }

  // Idle Glow
  const idleGlowToggle = document.getElementById('idle-glow-toggle');
  if (idleGlowToggle) {
    idleGlowToggle.addEventListener('change', () => {
      idleGlowOn = idleGlowToggle.checked;
      if (!idleGlowOn) {
        document.querySelectorAll('.tile--idle-glow').forEach(t => t.classList.remove('tile--idle-glow'));
      }
      saveSettings();
    });
  }

  // Reset
  document.getElementById('reset-btn').addEventListener('click', () => {
    if (!confirm('Reset all settings to defaults?')) return;
    tileSize = 'large'; bgSpeed = '80'; glowEnabled = 'off';
    charSetKey = 'classic'; density = '90'; tileLabels = 'hover';
    showClock = true; idleFloat = true; idleGlowOn = false; clockFormat = '24h';
    saveSettings(); applySettingsToUI(); buildPages();
  });

  function applySettingsToUI() {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.toggle('active', b.dataset.size === tileSize));
    // Sync speed slider
    const speedSlider = document.getElementById('speed-slider');
    if (speedSlider) { speedSlider.value = bgSpeed; syncSpeedSlider(); }
    document.querySelectorAll('.charset-btn').forEach(b => b.classList.toggle('active', b.dataset.charset === charSetKey));
    // Sync density slider
    const densitySlider = document.getElementById('density-slider');
    if (densitySlider) { densitySlider.value = density; syncDensitySlider(); }
    // Sync gap slider
    const gapSlider = document.getElementById('gap-slider');
    if (gapSlider) { gapSlider.value = streamGap; syncGapSlider(); }
    document.dispatchEvent(new CustomEvent('matrixStreamGapChange', { detail: streamGap }));
    // Sync toggle switches
    const glowToggle = document.getElementById('glow-toggle');
    if (glowToggle) glowToggle.checked = glowEnabled === 'on';
    const labelsToggle = document.getElementById('labels-toggle');
    if (labelsToggle) labelsToggle.checked = tileLabels === 'always';
    const clockToggle = document.getElementById('clock-toggle');
    if (clockToggle) clockToggle.checked = showClock;
    const idleFloatToggle = document.getElementById('idle-float-toggle');
    if (idleFloatToggle) idleFloatToggle.checked = idleFloat;
    const idleGlowToggle = document.getElementById('idle-glow-toggle');
    if (idleGlowToggle) idleGlowToggle.checked = idleGlowOn;
    applyClockVisibility();
    applyIdleFloat();
    document.documentElement.dataset.bgSpeed = bgSpeed;
    document.dispatchEvent(new CustomEvent('matrixGlowChange',    { detail: glowEnabled }));
    document.dispatchEvent(new CustomEvent('matrixCharsetChange', { detail: charSetKey  }));
    document.dispatchEvent(new CustomEvent('matrixDensityChange', { detail: density     }));
    applyTileLabels();
  }

  function applyTileLabels() {
    document.body.classList.toggle('labels-always', tileLabels === 'always');
  }

  /* ----------------------------------------------------------
     Icon fallback chain
  ---------------------------------------------------------- */
  document.body.addEventListener('error', e => {
    const img = e.target;
    if (img.tagName !== 'IMG') return;
    if (!img.dataset.failed1 && img.dataset.fallback1) { img.dataset.failed1 = '1'; img.src = img.dataset.fallback1; }
    else if (!img.dataset.failed2 && img.dataset.fallback2) { img.dataset.failed2 = '1'; img.src = img.dataset.fallback2; }
  }, true);

  /* ----------------------------------------------------------
     Helpers
  ---------------------------------------------------------- */
  function getDomain(url) { try { return new URL(url).hostname.replace(/^www\./,''); } catch { return url; } }
  function escapeAttr(s)  { return String(s).replace(/"/g,'&quot;'); }
  function spawnScanLine(dir) {
    const line = document.createElement('div');
    line.className = `page-scan-line page-scan-line--${dir > 0 ? 'down' : 'up'}`;
    document.body.appendChild(line);
    line.addEventListener('animationend', () => line.remove(), { once: true });
  }

  /* ----------------------------------------------------------
     Quick search
  ---------------------------------------------------------- */
  (function setupQuickSearch() {
    const overlay = document.getElementById('quick-search');
    const input   = document.getElementById('quick-search-input');
    const open    = ch => { overlay.classList.add('visible'); input.value = ch || ''; setTimeout(() => input.focus(), 20); };
    const close   = ()  => { overlay.classList.remove('visible'); input.blur(); };
    const submit  = ()  => { const q = input.value.trim(); if (q) window.location.href = `https://www.google.com/search?q=${encodeURIComponent(q)}`; else close(); };
    document.addEventListener('keydown', e => {
      if (overlay.classList.contains('visible') || document.getElementById('settings-panel').classList.contains('open')) return;
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) open(e.key);
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } if (e.key === 'Escape') { e.preventDefault(); close(); } });
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  })();

  /* ----------------------------------------------------------
     Idle glow
  ---------------------------------------------------------- */
  (function setupIdleGlow() {
    let idleTimer, glowInterval;
    const startGlow = () => {
      if (!idleGlowOn) return;
      glowInterval = setInterval(() => {
        if (!idleGlowOn) { clearInterval(glowInterval); return; }
        const activePage = document.querySelectorAll('.page')[currentPage];
        if (!activePage) return;
        const tiles = [...activePage.querySelectorAll('.tile:not(.tile--empty):not(.tile--idle-glow)')];
        if (!tiles.length) return;
        const tile = tiles[Math.floor(Math.random() * tiles.length)];
        tile.classList.add('tile--idle-glow');
        tile.addEventListener('animationend', () => tile.classList.remove('tile--idle-glow'), { once: true });
      }, 1800);
    };
    const resetIdle = () => { clearTimeout(idleTimer); clearInterval(glowInterval); idleTimer = setTimeout(startGlow, 5000); };
    document.addEventListener('mousemove', resetIdle, { passive: true });
    document.addEventListener('keydown',   resetIdle, { passive: true });
    document.addEventListener('wheel',     resetIdle, { passive: true });
    resetIdle();
  })();

  /* ----------------------------------------------------------
     First-run scroll hint
  ---------------------------------------------------------- */
  function showScrollHint() {
    if (localStorage.getItem('matrixHinted') || totalPages < 2) return;
    localStorage.setItem('matrixHinted', '1');
    const hint = document.createElement('div');
    hint.className   = 'scroll-hint';
    hint.textContent = '↕  Scroll to switch pages';
    document.body.appendChild(hint);
    setTimeout(() => hint.classList.add('visible'), 800);
    setTimeout(() => { hint.classList.remove('visible'); hint.addEventListener('transitionend', () => hint.remove(), { once: true }); }, 4000);
  }

  /* ----------------------------------------------------------
     Boot
  ---------------------------------------------------------- */
  async function init() {
    await loadSettings();
    applySettingsToUI();
    buildPages();
    setupNavigation();
    showScrollHint();
    startClock();
  }

  /* ----------------------------------------------------------
     Digital clock
  ---------------------------------------------------------- */
  let _clockTick = null;   // exposed so format changes update immediately

  function applyClockVisibility() {
    const el = document.getElementById('matrix-clock');
    if (el) el.style.display = showClock ? '' : 'none';
  }

  function applyIdleFloat() {
    document.body.classList.toggle('no-idle-float', !idleFloat);
  }

  function startClock() {
    const timeEl = document.getElementById('clock-time');
    const dateEl = document.getElementById('clock-date');
    if (!timeEl || !dateEl) return;

    const DAYS   = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
    const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const pad    = n => String(n).padStart(2, '0');

    function tick() {
      const now = new Date();
      if (clockFormat === '12h') {
        const h    = now.getHours();
        const h12  = h % 12 || 12;
        const ampm = h < 12 ? 'AM' : 'PM';
        timeEl.textContent = `${pad(h12)}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${ampm}`;
      } else {
        timeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      }
      dateEl.textContent = `${DAYS[now.getDay()]} ${pad(now.getDate())} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
    }

    _clockTick = tick;
    tick();
    setInterval(tick, 1000);

    // Click the time to toggle 12 hr / 24 hr
    timeEl.addEventListener('click', (e) => {
      e.stopPropagation();   // prevent bubbling to tiles/grid below
      clockFormat = clockFormat === '24h' ? '12h' : '24h';
      tick();          // immediate update — no waiting for next second
      saveSettings();
    });
  }

  init();
})();
