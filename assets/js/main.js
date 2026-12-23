/* =========================================================
   Kong Ling · Personal Homepage
   交互脚本：主题切换、移动端菜单、滚动显现、项目筛选、复制邮箱等
   原生 JavaScript，无任何第三方依赖
   ========================================================= */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = !!(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  /* ---------- 1. 主题切换 ---------- */
  var themeToggle = doc.getElementById('themeToggle');
  var themeMeta = doc.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    var isDark = theme === 'dark';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggle) {
      var label = isDark ? '切换到浅色模式' : '切换到深色模式';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#0a0c11' : '#f6f5f1');
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* 隐私模式下 localStorage 不可用，忽略即可 */
      }
    });
  }

  /* ---------- 2. 页头滚动态 & 回到顶部按钮 ---------- */
  var header = doc.getElementById('siteHeader');
  var toTop = doc.getElementById('toTop');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (toTop) toTop.classList.toggle('is-visible', y > 560);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 3. 移动端菜单 ---------- */
  var menuToggle = doc.getElementById('menuToggle');
  var navMenu = doc.getElementById('navMenu');

  function setMenu(open) {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(!navMenu.classList.contains('is-open'));
    });

    navMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    doc.addEventListener('click', function (e) {
      if (!navMenu.classList.contains('is-open')) return;
      if (navMenu.contains(e.target) || menuToggle.contains(e.target)) return;
      setMenu(false);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) setMenu(false);
    });
  }

  /* ---------- 4. 导航高亮（当前所在区块） ---------- */
  var navLinks = Array.prototype.slice.call(
    doc.querySelectorAll('.nav-menu .nav-link[href^="#"]')
  );
  var navSections = navLinks
    .map(function (link) {
      return doc.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && navSections.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var hash = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            var isCta = link.classList.contains('nav-cta-mobile');
            var active = !isCta && link.getAttribute('href') === hash;
            link.classList.toggle('is-active', active);
            if (active) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    navSections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- 5. 滚动显现动画 ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- 6. 贡献热力图（示意数据） ---------- */
  var contribGrid = doc.getElementById('contribGrid');

  if (contribGrid) {
    var WEEKS = 26;
    var DAYS = 7;
    var seed = 20261222;

    // 简单可复现的伪随机数（mulberry32），保证每次刷新图案一致
    function rand() {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    var frag = doc.createDocumentFragment();

    for (var w = 0; w < WEEKS; w++) {
      // 制造一点“忙一阵、闲一阵”的节奏感
      var intensity = 0.5 + 0.45 * Math.sin(w * 0.55) + 0.2 * Math.sin(w * 1.4 + 1);

      for (var d = 0; d < DAYS; d++) {
        var cell = doc.createElement('i');
        var weekend = d === 0 || d === 6 ? 0.72 : 1;
        var r = rand() * intensity * weekend;
        var level = r < 0.16 ? 0 : r < 0.3 ? 1 : r < 0.46 ? 2 : r < 0.62 ? 3 : 4;
        var count = level === 0 ? 0 : Math.round(level * (1.5 + rand() * 3.5));

        cell.className = 'lv' + level;
        cell.title = count + ' contributions（示意数据）';
        frag.appendChild(cell);
      }
    }

    contribGrid.appendChild(frag);
  }

  /* ---------- 7. 项目筛选 ---------- */
  var filterBtns = Array.prototype.slice.call(doc.querySelectorAll('.filter'));
  var projectCards = Array.prototype.slice.call(
    doc.querySelectorAll('#projectGrid .project-card')
  );

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      projectCards.forEach(function (card) {
        var match =
          filter === 'all' || card.getAttribute('data-category') === filter;

        card.classList.remove('is-entering');

        if (match) {
          card.classList.remove('is-hidden');
          card.classList.add('is-visible');
          if (!reduceMotion) {
            void card.offsetWidth; // 重置动画
            card.classList.add('is-entering');
          }
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  projectCards.forEach(function (card) {
    card.addEventListener('animationend', function (e) {
      if (e.animationName === 'cardIn') card.classList.remove('is-entering');
    });
  });

  /* ---------- 8. 复制邮箱 ---------- */
  var copyBtn = doc.getElementById('copyEmail');
  var copyText = doc.getElementById('copyEmailText');
  var toast = doc.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function fallbackCopy(text) {
    var ta = doc.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.opacity = '0';
    doc.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = doc.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    doc.body.removeChild(ta);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || '';
      if (!email) return;

      function done(ok) {
        if (!ok) {
          showToast('复制失败，请手动复制：' + email);
          return;
        }
        showToast('✓ 邮箱已复制到剪贴板');
        if (copyText) {
          copyText.textContent = '已复制！';
          setTimeout(function () {
            copyText.textContent = email;
          }, 1800);
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            done(true);
          },
          function () {
            done(fallbackCopy(email));
          }
        );
      } else {
        done(fallbackCopy(email));
      }
    });
  }

  /* ---------- 9. 资料卡轻微 3D 跟随（仅桌面端、非减少动态） ---------- */
  var heroVisual = doc.getElementById('heroVisual');
  var profileCard = doc.getElementById('profileCard');
  var canHover =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (heroVisual && profileCard && canHover && !reduceMotion) {
    heroVisual.addEventListener('pointermove', function (e) {
      var rect = profileCard.getBoundingClientRect();
      var px = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      var py = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      px = Math.max(-1, Math.min(1, px));
      py = Math.max(-1, Math.min(1, py));
      profileCard.style.setProperty('--ry', (px * 5).toFixed(2) + 'deg');
      profileCard.style.setProperty('--rx', (-py * 5).toFixed(2) + 'deg');
    });

    heroVisual.addEventListener('pointerleave', function () {
      profileCard.style.setProperty('--rx', '0deg');
      profileCard.style.setProperty('--ry', '0deg');
    });
  }

  /* ---------- 10. 年份 ---------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- 11. GitHub 实时统计（公开数据，1 小时缓存，限流时回退静态值） ---------- */
  var GH_USER = 'konglingllq';
  var GH_STATS_KEY = 'gh-stats-' + GH_USER;
  var ghEls = {
    repos: doc.querySelector('[data-gh="repos"]'),
    followers: doc.querySelector('[data-gh="followers"]'),
    age: doc.querySelector('[data-gh="age"]')
  };

  function yearsSince(iso) {
    var then = new Date(iso).getTime();
    if (!then) return null;
    return Math.max(0, Math.floor((Date.now() - then) / (365.25 * 24 * 3600 * 1000)));
  }

  function renderGhStats(data) {
    if (!data) return;
    if (ghEls.repos && typeof data.public_repos === 'number') {
      ghEls.repos.textContent = String(data.public_repos);
    }
    if (ghEls.followers && typeof data.followers === 'number') {
      ghEls.followers.textContent = String(data.followers);
    }
    if (ghEls.age) {
      var yrs = yearsSince(data.created_at);
      if (yrs !== null) ghEls.age.textContent = String(yrs);
    }
  }

  function fetchGhStats() {
    if (!window.fetch) return;
    try {
      var cached = JSON.parse(localStorage.getItem(GH_STATS_KEY) || 'null');
      if (cached && cached.data && Date.now() - cached.ts < 3600000) {
        renderGhStats(cached.data);
        return;
      }
    } catch (e) {
      /* localStorage 不可用时直接走网络 */
    }

    fetch('https://api.github.com/users/' + GH_USER)
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        if (!data || typeof data.public_repos !== 'number') return;
        renderGhStats(data);
        try {
          localStorage.setItem(GH_STATS_KEY, JSON.stringify({ ts: Date.now(), data: data }));
        } catch (e) {
          /* 忽略写入失败 */
        }
      })
      .catch(function () {
        /* 限流或离线时保留页面上的静态数值 */
      });
  }

  if (ghEls.repos || ghEls.followers || ghEls.age) fetchGhStats();
})();
