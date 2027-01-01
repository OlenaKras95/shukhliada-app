/*
 * Меню на телефоні: сайдбар виїжджає за бургером (рішення PM 2026-11-24, sitemap.md, «Навігація»).
 * Закривається: «Закрити», затемнення, Esc, свайп ліворуч, вибір пункту чи категорії.
 * Фокус не виходить з відкритого меню: решта сторінки — inert. Закрили — фокус на бургер.
 * Ширина телефона — та сама, що в _frame.css.
 */
// Телефон: позначка data-phone на <body> — на всіх сторінках, і без меню («Вхід»). Кіт бере телефонний вигляд з неї (брейкпоінти — урок 10)
(() => {
  const phone = matchMedia('(max-width: 720px)');
  const set = () => {
    document.body.toggleAttribute('data-phone', phone.matches);
    // фільтри «Пошуку»: на телефоні згорнуто за кнопкою «Фільтри», на комп'ютері розгорнуто (рішення PM 2026-12-15)
    document.querySelectorAll('.search-filters-toggle').forEach((d) => { d.open = !phone.matches; });
  };
  phone.addEventListener('change', set);
  set();
})();

// «До поля вставки»: фокус у поле без зміни адреси — у вайрфреймі якір у адресі перемкнув би варіант стану
document.addEventListener('click', (e) => {
  const a = e.target.closest('.skip-link');
  const field = a && document.querySelector(a.getAttribute('href'));
  if (field) { e.preventDefault(); field.focus(); }
});

(() => {
  const device = document.querySelector('.device');
  const burger = device && device.querySelector('.wf-burger, .mobile-nav__open'); // сірі сторінки — класи каркаса, сторінки на кіті — класи кіта
  const nav = device && device.querySelector(':scope > nav');
  if (!burger || !nav) return;

  const scrim = device.querySelector(':scope > .wf-scrim, :scope > .mobile-nav__scrim');
  const closeBtn = nav.querySelector('.wf-menu-close, .mobile-nav__close');
  const phone = matchMedia('(max-width: 720px)');
  let outside = [];

  const isOpen = () => device.classList.contains('wf-menu-open');

  function open() {
    device.classList.add('wf-menu-open');
    burger.setAttribute('aria-expanded', 'true');
    // усе, крім меню: шапка, main, а також навігатор репо поза рамкою
    outside = [
      ...[...device.children].filter((el) => el !== nav && el !== scrim),
      ...[...document.body.children].filter((el) => el !== device && el.tagName !== 'SCRIPT'),
    ];
    outside.forEach((el) => { el.inert = true; });
    (closeBtn || nav.querySelector('a')).focus();
  }

  function close({ focusBurger = true } = {}) {
    device.classList.remove('wf-menu-open');
    burger.setAttribute('aria-expanded', 'false');
    outside.forEach((el) => { el.inert = false; });
    outside = [];
    if (focusBurger) burger.focus();
  }

  burger.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', () => close());
  if (scrim) scrim.addEventListener('click', () => close());

  // вибір пункту чи категорії закриває меню — інакше воно лишиться поверх відкритого шару
  nav.addEventListener('click', (e) => {
    if (isOpen() && e.target.closest('a')) close({ focusBurger: false });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) close();
  });

  // свайп ліворуч по меню
  let x0 = null;
  nav.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  nav.addEventListener('touchend', (e) => {
    if (x0 !== null && e.changedTouches[0].clientX - x0 < -60) close();
    x0 = null;
  });

  // повернули телефон чи розширили вікно до десктопа — сайдбар знову звичайний
  phone.addEventListener('change', () => {
    if (!phone.matches && isOpen()) close({ focusBurger: false });
    setPhone();
  });

  // Сторінки на кіті: телефонний вигляд шапки й сайдбара — модифікатори кіта; ширину телефона знає лише каркас
  const header = device.querySelector(':scope > .app-header');
  function setPhone() {
    if (header) header.classList.toggle('app-header--phone', phone.matches);
    if (nav.classList.contains('sidebar')) nav.classList.toggle('sidebar--phone', phone.matches);
  }
  setPhone();
})();

// Підказки клавіш на Mac — ⌘ замість Ctrl (рішення PM 2026-12-04): «Ctrl+K» → «⌘K», «Ctrl+V» → «⌘V».
// Лише в рамці .device; тексти — microcopy.md, `common.kbd.mac`.
(() => {
  const ua = navigator.userAgentData;
  const isMac = ua && ua.platform ? /mac/i.test(ua.platform) : /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  if (!isMac) return;
  document.querySelectorAll('.device kbd').forEach((k) => {
    k.textContent = k.textContent.replace(/^Ctrl\+/, '⌘');
  });
})();


/* Зріз: ширина підпису місяця — за кількістю посилань у ньому (data-count, _conventions.md §10).
   Кількість — дані, тож у розмітці лише число, а ширину рахує скрипт (рішення PM 2026-12-04) */
(function () {
  document.querySelectorAll('.edge-months [data-count], .spine__months [data-count]').forEach(function (el) {
    el.style.flexGrow = el.getAttribute('data-count');
  });
})();

/* Вкладки варіантів і примітка над рамкою: відкритий варіант — за якорем, без якоря — перший (_conventions.md, розділ 7).
   Скрипт позначає відкриту вкладку й блок примітки, а сайдбару сторінки на кіті ставить стан з data-sidebar варіанта — кожне слово стає
   модифікатором кіта sidebar--<слово>: «loading» — кількості й теги ще не прийшли, «no-data» — Шухляду не завантажено,
   «no-tags» — тегів ще немає, «empty» — Шухляда порожня. data-sidebar-zero — кількості, яких у варіанті ще немає:
   «categories:7» (7-й рядок категорій), «tags:4», «all» — показуємо «0», на інших вкладках повертаємо справжні.
   Так на екрані немає вбудованих стилів для кожного якоря */
(function () {
  var variants = Array.prototype.slice.call(document.querySelectorAll('main > .wf-variant, .wf-layer > .wf-variant'));
  if (!variants.length) return;
  var nav = document.querySelector('.device > nav.sidebar');
  function sync() {
    var id = decodeURIComponent(location.hash.slice(1));
    var active = variants.filter(function (v) { return v.id === id; })[0] || variants[0];
    document.querySelectorAll('.wf-tabs a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + active.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('.wf-note__variant').forEach(function (n) { n.classList.toggle('is-current', n.getAttribute('data-variant') === active.id); });
    if (nav) syncSidebar(nav, active);
    // Шар «Посилання» називається за сайтом посилання відкритого варіанта: «Посилання google.com/maps», а не просто «Посилання» (critique F19)
    var layer = document.querySelector('dialog.wf-layer'); var head = active.querySelector('.sheet-header--link h2');
    if (layer) { if (!('wfLabel' in layer.dataset)) layer.dataset.wfLabel = layer.getAttribute('aria-label') || ''; layer.setAttribute('aria-label', head ? layer.dataset.wfLabel + ' ' + head.textContent.trim() : layer.dataset.wfLabel); }
    // Попередження перед незворотною дією: фокус одразу на безпечному виході («Не видаляти», autofocus у розмітці), а не на «Видалити назавжди» (critique F20)
    var safe = location.hash && active.id === id ? active.querySelector('[autofocus]') : null;
    if (safe) { var focusSafe = function () { safe.focus({ preventScroll: true }); }; if (document.readyState === 'complete') setTimeout(focusSafe, 0); else window.addEventListener('load', function () { setTimeout(focusSafe, 0); }, { once: true }); } // після завантаження: інакше фокус перехоплює сторінка
    // «До поля вставки» веде в поле вставки відкритого варіанта
    var skip = document.querySelector('.skip-link'); var field = active.querySelector('.paste-field input');
    if (skip && field) skip.setAttribute('href', '#' + field.id);
    // data-backdrop="empty": під шаром — порожня Шухляда. Лічильник «Моєї Шухляди» — 0, зріз і картки сховано (_frame.css). Інакше за «Шухляда порожня» видно 48 посилань (critique №7 F2)
    var backdropEmpty = active.getAttribute('data-backdrop') === 'empty';
    var dev = document.querySelector('.device');
    if (dev) {
      dev.classList.toggle('wf-backdrop-empty', backdropEmpty);
      dev.querySelectorAll(':scope > main > .page-header data').forEach(function (d) {
        if (!('wfValue' in d.dataset)) d.dataset.wfValue = d.textContent;
        d.textContent = backdropEmpty ? '0' : d.dataset.wfValue;
      });
    }
    // data-inert-chrome: поки йде незворотна дія, шапка й сайдбар недоступні й приглушені (_frame.css, «варіанти, що змінюють рамку»)
    var chrome = active.hasAttribute('data-inert-chrome');
    var device = document.querySelector('.device');
    if (device) {
      device.classList.toggle('wf-chrome-inert', chrome);
      // Шапка й сайдбар, вимкнені в розмітці (екран під відкритим шаром), лишаються вимкненими: запам'ятовуємо початковий стан, а не скидаємо його (critique F17)
      device.querySelectorAll(':scope > header, :scope > nav').forEach(function (el) {
        if (!('wfInert' in el.dataset)) el.dataset.wfInert = el.hasAttribute('inert') ? '1' : '';
        el.inert = chrome || el.dataset.wfInert === '1';
      });
      // Шар, що закривається у варіанті (data-layer="closed", link-success.html → «видалено»): поки шар відкрито, шапка, сайдбар і екран під ним недоступні;
      // закрили — знову працюють. CSS-властивість interactivity (_frame.css) браузери ще не всі знають, тож inert ставимо тут (critique F17)
      if (device.querySelector('.wf-variant[data-layer="closed"]')) {
        var layerOpen = !(active.id === id && active.getAttribute('data-layer') === 'closed'); // без якоря шар відкрито, як і в _frame.css (:target)
        device.querySelectorAll(':scope > header, :scope > nav, :scope > main').forEach(function (el) { el.inert = chrome || layerOpen; });
      }
    }
  }
  function syncSidebar(nav, active) {
    var states = (active.getAttribute('data-sidebar') || '').split(/\s+/).filter(Boolean);
    Array.prototype.slice.call(nav.classList).forEach(function (c) {
      if (/^sidebar--/.test(c) && c !== 'sidebar--phone') nav.classList.remove(c);
    });
    states.forEach(function (st) { nav.classList.add('sidebar--' + st); });
    var zero = (active.getAttribute('data-sidebar-zero') || '').split(/\s+/);
    var add = (active.getAttribute('data-sidebar-add') || '').split(/\s+/); // щойно додане посилання вже в кількостях: «categories:5» — +1 у 5-му рядку
    nav.querySelectorAll('.sidebar-group').forEach(function (group) {
      var key = group.classList.contains('sidebar-group--categories') ? 'categories' : 'tags';
      group.querySelectorAll('li').forEach(function (li, i) {
        var count = li.querySelector('.count');
        if (!count) return;
        if (!count.hasAttribute('data-value')) count.setAttribute('data-value', count.textContent); // справжня кількість — щоб повернути на іншій вкладці
        var real = count.getAttribute('data-value');
        if (zero.indexOf('all') > -1 || zero.indexOf(key + ':' + (i + 1)) > -1) count.textContent = '0';
        else if (add.indexOf(key + ':' + (i + 1)) > -1) count.textContent = String(Number(real) + 1);
        else count.textContent = real;
      });
    });
  }
  sync();
  window.addEventListener('hashchange', sync);
})();
