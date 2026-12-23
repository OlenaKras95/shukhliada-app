# Аудит токенів

Знімок на 2026-12-17. 2026-12-18 внесено технічні правки, які не змінюють вигляду (позначено ✅ у §2). Що потребує рішення PM — у [§4](#4-рішення-pm). Рішення PM внесено 2026-12-20 — [§4.3](#43-що-зроблено-за-рішеннями-2026-12-20); таблиця §1 і знахідки §2 — знімок до них. 2026-12-20 токени перебудовано на два рівні — [§5](#5-два-рівні-токенів-2026-12-20).

**Що прочитано:** `design-system/tokens.css` (231 змінна), `design-system/kit.css`, усі 23 сторінки `wireframes/*.html`. До них додано `wireframes/_frame.css`: його підключають усі 23 сторінки, і частина його правил діє на екранах.

**Як читати**
- **HTML-сторінки** не мають `style="…"`, блоків `<style>` і hex-кольорів. Усі 23 мають `<body data-direction="zakladky" data-kit>` і підключають `tokens.css` → `_frame.css` → `kit.css` у цьому порядку. Тому «де вживається» — це правило в `kit.css` чи `_frame.css` плюс екрани, на яких стоїть його клас.
- **Екрани** — з `sitemap.md`: «Шухляда» = «Моя Шухляда» (`drawer*.html`), «Пошук» (`search*.html`), «Посилання» (`link*.html`), «Акаунт» (`account*.html`), «Вхід» (`login*.html`). «Усі» — усі п'ять. Екрани взято з `design-system/inventory.md`. Копія «Моєї Шухляди» під шаром не рахується.
- **→** — змінна посилається на іншу змінну: `--a → --b` значить `--a: var(--b)`.
- **Не вжито** — змінна є в `tokens.css`, але жодне правило `kit.css` чи `_frame.css` її не читає, ні напряму, ні через іншу змінну.

---

## 1. Таблиця змінних

### 1.1 Основні кольори

| Змінна | Значення | Де вживається (файл · клас → екрани) | Роль у кожному місці |
|---|---|---|---|
| `--color-primary` | `#23211D` | kit `.link-card[data-duplicate]` outline → Шухляда · tokens → `--chart-spine` → kit `.spine__flags` border-left → Шухляда | обведення картки «Вже в Шухляді» (статус) · лінія корінця зрізу (графік) |
| `--color-on-primary` | `#FFFFFF` | — | **не вжито** |
| `--color-accent` | `#23211D` | kit `.button--primary` background, border → усі · `.confirm-dialog--offer .button--primary` → Акаунт · `.checkbox input` accent-color → Пошук · `.checkbox input[role="switch"]:checked` background → Посилання · tokens → `--color-focus` | головна дія · безпечна головна дія в пропозиції «Спершу забери архів?» · поставлений прапорець · увімкнений перемикач · рамка фокусу |
| `--color-on-accent` | `#FFFFFF` | kit `.button--primary`, `.confirm-dialog--offer .button--primary` color → усі | текст на головній дії |
| `--color-accent-soft` | `#ECE5D3` | kit `::selection` → усі · `.link-card mark`, `.match-note mark` → Пошук · `.link-meta [data-when="now"]` → Шухляда | виділення тексту · підсвітка збігу в результатах · ярлик «додано щойно» |
| `--color-bg` | `#F4F4F1` | _frame `[data-direction="zakladky"] .device` background → усі · tokens → `--status-drawer-filled-bg` (не вжито) | стіл, тло екрана |
| `--texture-desk` | SVG-шум, колір `#241F1A`, прозорість 0–11,5 % | _frame `.device` background → усі | зерно паперу на столі |
| `--texture-desk-size` | `220px 220px` | _frame `.device` background → усі | крок плитки зерна |
| `--color-surface` | `#FFFFFF` | **kit, аркуші:** `.link-card` (Шухляда, Пошук), `.notice` (усі), `.sheet` (Пошук, Посилання), `.illustration` (Шухляда, Пошук), `.event-date` (Шухляда, Пошук, Посилання) · **поля:** `.search-field input` (Шухляда, Пошук, Посилання, Акаунт), `.paste-field input` (Шухляда), `.text-field input/textarea`, `.category-picker summary` (Посилання) · **кнопки:** `.button`, `.sheet-header--link a.button`, `.mobile-nav__open/__close`, `[data-phone] .search-filters-toggle > summary`, `.skip-link` · **вибране:** `.sidebar a[aria-current="page"]`, `.button--option[aria-current]`, `.search-filters select` з вибором (через `--status-search-filter-on-bg`) · **під курсором:** `.sidebar a:not([aria-current]):hover` · **інше:** `.sidebar--phone`, `.checkbox input[role="switch"]::before`, `.export-facts__cols li` (Акаунт), `.spine__flags li[data-label]:hover::after` color · tokens → `--chart-paper`, `--shadow-button-sheets(-pressed)`, 6 статусів · _frame `--wf-surface` | папір картки, повідомлення, шару · тло поля · тло паперової кнопки · активний стан (біла плашка) · тло під курсором · сайдбар на телефоні · повзунок перемикача · ярлик колонки архіву · **текст** підказки над прапорцем зрізу (інверсія) · смуга паперу під зрізом · верхні аркуші стосу паперової кнопки |
| `--color-surface-muted` | `#F4F4F1` | kit `.kbd` → Шухляда, Пошук, Посилання, Акаунт · `.site-icon` → Шухляда, Пошук, Посилання · `.button:disabled` → Шухляда, Акаунт, Вхід · tokens → `--status-search-filter-off-bg` → `.search-filters select` → Пошук · _frame `--wf-fill` | тло клавіші · плашка під фавіконом · вимкнена кнопка · фільтр без вибору · заливка заглушок каркаса |
| `--color-text` | `#23211D` | **kit, текст:** `.sheet`, `.sidebar a`, `.link-card :is(h3, h4) a`, `.category-flag`, `.tag-pill`, `.event-date b`, `.button`, `.button--option[aria-current]`, `.paste-field input`, `.text-field input`, `.mobile-nav__open/__close`, `.skip-link`, `.sheet-header__address b`, `.search-scope b`, `mark`, `.link-meta [data-when="now"]`, `::selection` · **посилання:** `:where(a)`, `.sheet-header a`, `.action-row > a:not(.button)` · **під курсором:** `.button--link:hover` та ще три — color і text-decoration-color, `.button--icon:hover` · **інверсія:** `.spine__flags li[data-label]:hover::after` background · _frame `.device` color і caret-color, `--wf-text` · tokens → 8 статусів (`--status-link-full-fg`, `-category-changed-fg`, `--status-tag-active-fg`, `--status-drawer-filled-fg`, `--status-search-query-filled-fg`, `-exact-fg`, `-filter-off-fg`, `-filter-on-fg`) | основний текст · назва посилання · текст поля · посилання в тексті й у ряду дій · підкреслення під курсором · іконка-кнопка під курсором · **тло** підказки над прапорцем зрізу · каретка |
| `--color-text-muted` | `#5E5B55` | **kit, другорядний текст:** `.link-meta` і крапки між частинами, `.link-note`, `.date-label`, `.count`, `.hint`, `.page-header p`, `.sheet-header__address`, `.sidebar-group__empty`, `.text-field__source`, `.category-picker__hint`, `.checkbox__hint`, `.search-scope`, `.export-facts dt`, `.spine__title`, `.event-date span`, `.empty-state p + p` і `h3 + p`, `.illustration`, `.notice--error[data-plot]::after`, `.spine:focus-visible::after`, `.tag-pill::before` («#») · **текст-дія:** `.sheet__close` color · **плейсхолдер:** `.paste-field input::placeholder`, `.text-field ::placeholder`, через `--status-search-query-empty-fg` — `.search-field input::placeholder` · **межа поля:** `.search-field input`, `.text-field input/textarea`, `.search-filters select` · **межа у фокусі:** `.paste-field input:focus` · **підкреслення в спокої:** `.button--link`, `.sheet-header a`, `.sheet__close`, `.action-row > a`, `.category-picker__change` · **іконки:** `.button--icon`, `.search-field__clear`, `.tag-pill__remove`, `.site-icon--none::before`, `.empty-state--icon::before` · **вимкнене:** `.button:disabled` color · tokens → `--chart-label` → `.spine__months` · _frame `--wf-text-2` | другорядний текст (сайт, дата, кількість, підказки, нотатка, адреса) · текст дії «Закрити» в шарі · плейсхолдер · межа поля (3 поля) · межа поля вставки у фокусі · колір підкреслення посилань-дій · колір значків · текст вимкненої кнопки · підписи місяців під зрізом |
| `--color-tag-bg` | `#E2DFD7` | kit `.tag-pill` → Шухляда, Пошук, Посилання, Акаунт | тло пігулки тегу й чипа категорії |
| `--color-border` | `#DAD8D2` | **kit, роздільні лінії:** `.app-header` (усі), `.sidebar`, `.sidebar footer`, `.sidebar-group`, `.result-group` (Пошук), `.notice--inline` (Шухляда, Посилання), `.link-fields`, `.link-foot` (Посилання), `.account-zone--danger` (Акаунт) · **межі:** `.kbd`, `.event-date`, `.button--option`, `.category-picker summary`, `.export-facts__cols li`, `.button:disabled` · **пунктир:** `.illustration`, `.notice--error[data-plot]::after` · **заливка заглушки:** `.skeleton`, `.link-card--skeleton::after`, `.spine__flags li` без категорії, `.sidebar--loading … .count / .tag-pill` · **під курсором:** `.tag-pill:hover` background · _frame `--wf-line`, `--wf-line-soft`, `--wf-fill` у сайдбарі | роздільна лінія між зонами · тонка межа дрібного елемента · пунктир рамки ілюстрації · сіра заглушка під час завантаження · тло тегу під курсором · межа вимкненої кнопки |
| `--color-border-strong` | `#23211D` | kit `.button`, `.sheet-header--link a.button` → усі · `.button--option[aria-current]` → Шухляда, Посилання · `.search-filters select` з вибором, `[data-phone] .search-filters-toggle > summary` → Пошук · `.search-field input:focus` → Шухляда, Пошук, Посилання, Акаунт | межа паперової кнопки · межа вибраного варіанта категорії · межа вибраного фільтра · межа кнопки «Фільтри» · межа поля пошуку у фокусі |
| `--color-border-field` | `#8A867E` | kit `.paste-field input` → Шухляда · `.checkbox input[role="switch"]` background → Посилання | межа поля вставки · доріжка вимкненого перемикача |
| `--color-focus` | → `--color-accent` | kit `:focus-visible` outline → усі | рамка фокусу |
| `--color-scrim` | `rgba(84, 52, 24, 0.4)` | kit `.mobile-nav__scrim` → Шухляда, Пошук, Посилання, Акаунт (телефон) | тепле затемнення під меню |

### 1.2 Категорії

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--color-cat-films` | `#8E2F5B` | kit `[data-cat="films"]`, `.link-card:has([data-cat="films"])`, `.sidebar-group--categories li:nth-child(1)` → `--cat` · tokens → `--chart-series-1` | колір категорії «Фільми й серіали» |
| `--color-cat-places` | `#6E8F3E` | те саме, `nth-child(2)` · → `--chart-series-2` | «Місця» |
| `--color-cat-articles` | `#2F5F9E` | те саме, `nth-child(3)` · → `--chart-series-3` | «Статті й ресурси» |
| `--color-cat-docs` | `#8F7BD0` | те саме, `nth-child(4)` · → `--chart-series-4` | «Документи» |
| `--color-cat-events` | `#D2622F` | те саме, `nth-child(5)` · → `--chart-series-5` · запасне значення в `.event-date::before` | «Події» · прапорець плитки дати, коли `--cat` не задано |
| `--color-cat-courses` | `#B58414` | те саме, `nth-child(6)` · → `--chart-series-6` | «Курси» |
| `--color-cat-shop` | `#1F8A87` | те саме, `nth-child(7)` · → `--chart-series-7` | «Покупки» |
| `--color-cat-other` | `#8A857C` | те саме, `nth-child(8)` · → `--chart-series-8` | «Інше» |
| `--cat` (локальна, задає кіт) | одна з `--color-cat-*` | kit background у `.link-card::after` (Шухляда, Пошук), `.sidebar-group--categories a::before` (Шухляда, Пошук, Посилання, Акаунт), `.category-flag--mark::before`, `.button--option::before` (Шухляда, Посилання), `.tag-pill--category::before` (Пошук), `.event-date::before`, `.notice b[data-cat]::before` (Шухляда), `.spine__flags li` (Шухляда) | прапорець на краю картки · малий прапорець у сайдбарі, полі «Категорія», виборі, чипі, плитці дати, підтвердженні · прапорець на зрізі |

### 1.3 Тони станів

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--tone-progress-fg` | `#4A4740` | tokens → `--status-link-saving-fg`, `--status-link-fetching-fg`, `--status-export-preparing-fg` | джерело для «триває»; на екрани потрапляє лише через `--status-link-saving-fg` (див. 1.4) |
| `--tone-progress-bg` | `#F4F4F1` | tokens → `--status-link-saving-bg`, `-fetching-bg`, `--status-export-preparing-bg` | тло «триває»; на екрані лише `.status-badge` |
| `--tone-success-fg` | `#1F6A3A` | tokens → `--status-link-saved-fg`, `--status-account-signed-in-fg`, `--status-export-done-fg` | «вдалося»; на екрани потрапляє лише через `--status-link-saved-fg` |
| `--tone-success-bg` | `#E8F3EC` | tokens → три `*-bg` статусів, жоден не вжито | **на екранах не видно** |
| `--tone-error-fg` | `#B42318` | kit `.notice--error > :first-child::before` і `b` → усі · tokens → `--status-link-save-failed-fg`, `--status-export-failed-fg` (не вжито) | значок і заголовок «не вдалося» |
| `--tone-error-bg` | `#FDECEA` | tokens → два `*-failed-bg`, не вжито | **на екранах не видно** |
| `--tone-error-border` | `#B42318` | kit `.paste-field input[aria-invalid="true"]` → Шухляда · `.text-field [aria-invalid="true"]` → Посилання | межа поля з помилкою |
| `--tone-neutral-fg` | `#5E5B55` | tokens → 11 статусів; з них вжито лише `--status-search-similar-fg` | тихий текст «спокійного» стану; на екрані — бейдж «що саме схоже» |
| `--tone-neutral-bg` | `#F4F4F1` | tokens → 9 статусів; вжито лише `--status-search-similar-bg` | тло того самого бейджа |
| `--tone-marker-fg` | `#5E5B55` | tokens → `--status-link-seen-fg` → `.link-meta [data-status="seen"]` → Шухляда, Пошук | текст позначки «Вже переглянуто» |
| `--tone-marker-bg` | `#ECE5D3` | tokens → `--status-link-seen-bg` (вжито), `--status-link-category-changed-bg` (не вжито) | тло позначки «Вже переглянуто» |

### 1.4 Статуси сутностей

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--status-link-saving-fg` | → `--tone-progress-fg` `#4A4740` | kit `.status-badge` → Шухляда, Посилання · `.text-field__status--busy` → Посилання · `.hint--busy` → Пошук, Акаунт, Вхід · `.spine--loading .spine__title` → Шухляда | «Зберігаємо…», «Скасовуємо…», «Беремо назву й опис…», «Завантажуємо посилання…» · «Беремо назву зі сторінки…» · «Шукаємо…», «Готуємо архів…», «Виходимо на всіх пристроях…», «Входимо через Google…» · «Завантажуємо Шухляду…» |
| `--status-link-saving-bg` | → `--tone-progress-bg` `#F4F4F1` | kit `.status-badge` → Шухляда, Посилання | тло бейджа процесу |
| `--status-link-saved-fg` | → `--tone-success-fg` `#1F6A3A` | kit `.notice--success > :first-child::before` і `b` → усі · `.text-field__status` → Посилання · `.hint--done` → Акаунт | «Збережено в Шухляді», «Скасовано», «Тег видалено», «Категорію змінено», «Посилання видалено», «Архів завантажено», «Ти в Шухляді», «На цьому пристрої вхід закрито», «Тут вхід закрито», «Акаунт видалено» · «Збережено» біля поля · «Архів уже забрано» |
| `--status-link-seen-fg` | → `--tone-marker-fg` `#5E5B55` | kit `.link-meta [data-status="seen"]` → Шухляда, Пошук | текст бейджа «Вже переглянуто» |
| `--status-link-seen-bg` | → `--tone-marker-bg` `#ECE5D3` | те саме | тло бейджа «Вже переглянуто» |
| `--status-search-query-empty-fg` | → `--color-text-muted` | kit `.search-field input::placeholder` → Шухляда, Пошук, Посилання, Акаунт | плейсхолдер поля пошуку, зокрема в шапці, де це поле-виклик, а не запит |
| `--status-search-query-filled-fg` | → `--color-text` | kit `.search-field input` color → ті самі | введений запит |
| `--status-search-exact-fg` | → `--color-text` | kit `.match-note` → Пошук | рядок «де знайшлося» під карткою |
| `--status-search-similar-fg` / `-bg` | → `--tone-neutral-fg` / `-bg` | kit `.match-note--similar` → Пошук | бейдж «що саме схоже» |
| `--status-search-filter-off-fg` / `-bg` | → `--color-text` / `--color-surface-muted` | kit `.search-filters select` → Пошук | фільтр без вибору |
| `--status-search-filter-on-fg` / `-bg` | → `--color-text` / `--color-surface` | kit `.search-filters select:has(option[selected]:not([value=""]))` → Пошук | вибраний фільтр |
| `--status-link-saved-bg`, `--status-link-save-failed-fg/-bg`, `--status-link-fetching-fg/-bg`, `--status-link-full-fg/-bg`, `--status-link-domain-only-fg/-bg`, `--status-link-category-guessed-fg/-bg`, `--status-link-category-changed-fg/-bg`, `--status-link-unseen-fg/-bg`, `--status-link-cancelled-fg/-bg`, `--status-link-deleted-fg/-bg`, `--status-tag-active-fg/-bg`, `--status-tag-deleted-fg/-bg`, `--status-account-signed-out-fg/-bg`, `--status-account-signed-in-fg/-bg`, `--status-account-deleted-fg/-bg`, `--status-drawer-empty-fg/-bg`, `--status-drawer-filled-fg/-bg`, `--status-export-preparing-fg/-bg`, `--status-export-done-fg/-bg`, `--status-export-failed-fg/-bg`, `--status-search-exact-bg`, `--status-search-nothing-fg/-bg` | посилання на `--tone-*`, `--color-text`, `--color-surface`, `--color-bg` | — | **не вжито** (40 змінних). Стани, які вони описують, на екранах є, але фарбуються іншими змінними (див. 2.2) |

### 1.5 Помилка й небезпечна дія

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--color-error` | → `--tone-error-fg` (#B42318) ✅ | tokens → `--color-danger` | джерело кольору небезпечної дії; напряму не вжито |
| `--color-error-bg` | → `--tone-error-bg` (#FDECEA) ✅ | — | **не вжито** |
| `--color-error-border` | → `--tone-error-border` (#B42318) ✅ | — | **не вжито** |
| `--color-danger` | → `--color-error` | kit `.button--danger` → Акаунт, Посилання, Пошук · `.confirm-dialog .button--primary` → Пошук, Посилання, Акаунт | «Видалити назавжди», «Видалити тег» у попередженні |
| `--color-on-danger` | `#FFFFFF` | те саме, color | текст на небезпечній дії |
| `--color-danger-sheet` | `#C9473C` | tokens → `--shadow-button-danger(-pressed)` | нижні аркуші стосу небезпечної кнопки |
| `--color-danger-edge` | `#C0675E` | те саме | край нижніх аркушів |
| `--color-accent-sheet` | `#4A4740` | tokens → `--shadow-button-primary(-pressed)` | нижні аркуші стосу головної кнопки |
| `--color-accent-edge` | `#8A867E` | те саме | край нижніх аркушів |

### 1.6 Глибина й світло

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--shadow-warm` | `84, 52, 24` | tokens → `--elevation-raised(-hover)`, `--color-scrim`, 6 тіней кнопок | RGB теплої тіні · колір затемнення |
| `--elevation-flat` | `none` | kit `.search-field input`, `.text-field input/textarea`, `.checkbox input[role="switch"]::before`, `.notice--inline` | плаский рівень: поле пошуку, текстові поля, повзунок, повідомлення в картці |
| `--elevation-raised` | дві тіні, прозорість 0,10 і 0,08 | kit `.paste-field input` → Шухляда · `.notice--error` → усі · tokens → `--shadow-paper` | піднятий рівень: поле вставки, «не вдалося», картка |
| `--elevation-raised-hover` | дві тіні, прозорість 0,12 і 0,12 | kit `.sheet` → Пошук, Посилання · `.paste-field input:focus` → Шухляда · tokens → `--shadow-lift`, `--shadow-float` | шар · поле вставки у фокусі · картка під курсором · підтвердження |
| `--shadow-paper` | → `--elevation-raised` | kit `.link-card` → Шухляда, Пошук | аркуш на столі |
| `--shadow-lift` | → `--elevation-raised-hover` | kit `.link-card:hover` | аркуш під курсором |
| `--shadow-float` | → `--elevation-raised-hover` | kit `.notice` → усі · `.skip-link` → Шухляда | підтвердження над списком · перехід «До поля вставки» |
| `--shadow-button-primary` / `-pressed` | стос з `--color-accent-sheet/-edge` | kit `.button--primary(:active)`, `.confirm-dialog--offer .button--primary(:active)` | стос головної кнопки · натиснута |
| `--shadow-button-danger` / `-pressed` | стос з `--color-danger-sheet/-edge` | kit `.button--danger(:active)`, `.confirm-dialog .button--primary(:active)` | стос небезпечної кнопки · натиснута |
| `--shadow-button-sheets` / `-pressed` | стос з `--color-surface` і `--chart-grid` | kit `.button(:active)`, `.sheet-header--link a.button(:hover, :active)` | стос паперової кнопки · «Відкрити сторінку» |
| `--glow-lamp` | radial-gradient, `rgba(255, 214, 150, 0.12)` | kit `.paste-field::before` → Шухляда | світло лампи під полем вставки |

### 1.7 Шрифти й текст

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--font-display` | Literata | kit `.logo-mark`, `.page-header h1`, `.sheet-header h2`, `.link-list__title`, `.result-group h3`, `.link-card :is(h3, h4)`, `.link-note`, `.event-date b`, `.confirm-dialog > :first-child`, `.empty-state h3`, `.account-zone > h2` | заголовок екрана, шару, зони, групи · назва посилання · нотатка курсивом · число дати · питання попередження |
| `--font-ui` | Golos Text | _frame `.device` → усі · kit `.sheet`, `.button`, `.search-filters select` | шрифт інтерфейсу |
| `--font-numbers` | → `--font-ui` ✅ | kit `.count` | числа |
| `--font-numbers-variant` | `tabular-nums lining-nums` | kit `.count`, `.tag-pill--category`, `.event-date`, `.search-scope` | табличні цифри |
| `--text-xs` | 12px | kit `.kbd`, `.notice--error[data-plot]::after`, `.spine__flags li[data-label]:hover::after`, `.spine:focus-visible::after` · tokens → `--chart-label-size` → `.spine__months` | клавіша · підпис сюжету ілюстрації · підказка над прапорцем · підсумок зрізу · місяці |
| `--text-sm` | 13px | kit — 29 правил: `.link-meta`, `.tag-pill`, `.link-note`, `.hint`, `.date-label--field`, `.event-date`, `.match-note`, `.status-badge`, `.button`, `.text-field > label`, `.text-field__source/__status`, `.category-picker__change/__hint`, `.sheet__close`, `.sheet-header a`, `.sheet-header__address`, `.sidebar-group__empty`, `.mobile-nav__*`, `.skip-link`, `.illustration`, `.spine__title`, `.search-filters`, `.search-scope`, `.export-facts__cols li` | другорядний текст: метарядок, підказки, нотатка, адреса · текст кнопки · підпис поля · бейдж · «Закрити», «Меню» |
| `--text-md` | 14px, позначено «поза шкалою» | kit `.sidebar-group a`, `.category-picker legend`, `.notice p + p`, `.confirm-dialog > :first-child + p`, `.confirm-dialog ul`, `.empty-state p + p`, `.empty-state h3 + p`, `.export-facts` | назви в сайдбарі · легенда вибору · другий рядок повідомлення · пояснення в попередженні й порожньому стані · факти архіву |
| `--text-base` | 15px | _frame `.device` → усі · kit `.page-header p`, `.sheet-header h2 .count`, `.result-group h3 .count`, `.checkbox--switch` | текст інтерфейсу · підзаголовок екрана · кількість біля заголовка · перемикач |
| `--text-title` | 16px | kit `.link-card :is(h3, h4)` → Шухляда, Пошук | назва посилання на картці |
| `--text-lg` | 18px | kit `.link-list__title`, `.result-group h3`, `.account-zone > h2`, `.empty-state h3`, `.confirm-dialog > :first-child`, `.sheet-header--link h2`, `.event-date b`, `.sidebar--phone .mobile-nav__close` | заголовок зони й групи · питання попередження · назва в шарі «Посилання» · число дати · «Закрити» меню на телефоні |
| `--text-xl` | 26px | kit `.page-header h1`, `.sheet-header h2` | заголовок екрана й шару |
| `--number-key-size` / `--number-key-weight` | 18px / 600 | — | **не вжито** |
| `--number-table-size` | 13px | kit `.sidebar-group .count`, `.count--table` · _frame `nav .count[data-after-delete]::after` | цифри в сайдбарі й списках |
| `--number-table-weight` | 500 | kit `.sidebar-group .count`, `.count--table` | вага цифр у списках |
| `--weight-regular` | 400 | kit `.page-header p`, `.sheet-header h2 .count`, `.result-group h3 .count` | підзаголовок · кількість біля заголовка |
| `--weight-medium` | 500 | kit `.link-card :is(h3, h4)`, `.button--link`, `.sheet-header a`, `.button--option`, `.status-badge`, `.hint--busy`, `.hint--done`, `.spine--loading .spine__title` | назва посилання · посилання-дія · варіант категорії · статус процесу й «зроблено» |
| `--weight-semibold` | 600 | kit — 28 правил: заголовки, `.logo-mark`, `.button`, підписи полів, `.category-flag`, `mark`, `.sidebar a[aria-current]`, `.button--option[aria-current]`, вибраний фільтр, `.text-field__status`, `.sidebar-group summary`, `.export-file` | заголовок · текст кнопки · підпис поля · категорія в метарядку · збіг · **активний стан** (поточний розділ, вибраний варіант, вибраний фільтр) |
| `--leading-tight` | 1.15 | kit `.page-header h1`, `.sheet-header h2`, `.event-date b` | заголовок екрана · число дати |
| `--leading-snug` | 1.3 | kit `.link-card :is(h3, h4)`, `.button`, `.event-date`, `.sheet-header--link h2`, `.empty-state h3`, `.account-zone > h2`, підказки зрізу й рамки сюжету | назви й заголовки зон · кнопка · дрібні підписи |
| `--leading-body` | 1.5 | _frame `.device` → усі · kit `.tag-pill`, `button.tag-pill`, `.export-facts__cols li`, `.sidebar--phone .mobile-nav__close` | текст · пігулка тегу |

### 1.8 Форма

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--radius-sm` | 8px | tokens → `--radius-control`, `--radius-badge`, `--radius-icon` · kit напряму `.event-date`, `.search-filters select`, `.export-facts__cols li`, підказка над прапорцем, `.spine:focus-visible` | дрібне: плитка дати, випадний список, ярлик, рамка фокусу зрізу |
| `--radius-md` | 12px | kit `.notice`, `.notice--error[data-plot]::after`, `.notice__illustration` · tokens → `--radius-paper` | повідомлення · рамка ілюстрації в повідомленні |
| `--radius-lg` | 16px | kit `.sheet`, `.illustration`, `.illustration img` · _frame `.device` | шар · велика ілюстрація · рамка екрана |
| `--radius-paper` | → `--radius-md` | kit `.link-card`, `.link-card :is(h3, h4) a::after` | картка-аркуш і її клікабельна площа |
| `--radius-control` | → `--radius-sm` | kit `.button`, `.search-field input`, `.paste-field input`, `.text-field input`, `.category-picker summary`, `.kbd`, `.sidebar a`, `.skip-link`, `.mobile-nav__*`, `[data-phone] .search-filters-toggle > summary` | поле · кнопка · **клавіша** · **пункт сайдбара** · перехід для клавіатури |
| `--radius-badge` | → `--radius-sm` | kit `.status-badge`, `.link-meta [data-status="seen"]`, `.link-meta [data-when="now"]`, `.match-note--similar`, `.skeleton` | бейдж · позначка · **заглушка** |
| `--radius-icon` | → `--radius-sm` | kit `.site-icon` | плашка фавікона |
| `--radius-flag` | `0 6px 6px 0` | kit `.link-card::after` | прапорець на краю картки |
| `--radius-flag-edge` | `3px 3px 0 0` | kit `.spine__flags li` | прапорець на зрізі |
| `--radius-flag-mark` | `0 3px 3px 0` | kit 6 малих прапорців (`::before` у сайдбарі, метарядку, чипі, плитці дати, виборі, повідомленні) | малий прапорець |
| `--radius-pill` | 999px | kit `.tag-pill`, `.checkbox input[role="switch"]` і `::before`, `.skeleton--pill` | пігулка тегу · доріжка й повзунок перемикача · заглушка тегу |
| `--border-width-field` | 1.5px | kit `.link-card[data-duplicate]` outline, `.search-filters select` з вибором, `.illustration` і `.notice--error[data-plot]::after` (пунктир), `.spine__flags` border-left, `.mobile-nav__*` (прозора межа) | обведення «Вже в Шухляді» · межа вибраного фільтра · пунктир рамки ілюстрації · лінія корінця · запас під межу кнопки «Меню» |
| `--border-width-hairline` | 1px | kit — 44 правила. Межі: `.button`, поля, `.kbd`, роздільні лінії. Не межі: розмір `.vh` і схованого `.skip-link`, `padding` клавіші, зсуви `vertical-align`, `margin` у `.link-meta` і `.link-note`, `transform` картки й кнопки під курсором, `right` прапорця картки | товщина межі · **1 px як одиниця зсуву й розміру** |
| `--button-height` | 40px | kit `.button`, `.sheet-header`, `.sheet-header--link a.button`, `.category-picker .button--link` | висота кнопки · мінімальна висота рядка заголовка шару |
| `--button-stack-depth` | 6px | kit `.button`, `.sheet-header--link a.button` margin-bottom | місце під стосом кнопки |
| `--focus-ring-width` | 2px | kit `:focus-visible` | товщина рамки фокусу |
| `--focus-ring-offset` | 2px | kit `:focus-visible`, `.link-card[data-duplicate]` | відступ рамки фокусу · відступ обведення «Вже в Шухляді» |
| `--link-underline-offset` | 3px | kit `.button--link`, `.sheet-header a`, `.sheet__close`, `.action-row > a`, `.category-picker__change`, `.skip-link`, `.link-card:hover … a` | відступ підкреслення посилань |
| `--link-underline-rest` | 1px | kit `.button--link`, `.sheet-header a`, `.action-row > a` | товщина підкреслення в спокої |
| `--link-underline-hover` | 2px | kit `.button--link:hover`, `.sheet-header a:hover`, `.action-row > a:hover`, `.sheet__close:hover` | товщина підкреслення під курсором |
| `--opacity-skeleton` | 0.6 | kit `.spine--loading .spine__flags li` → Шухляда | прапорці зрізу під час завантаження |
| `--opacity-disabled` | 0.45 | kit `.button--icon:disabled` | вимкнене «⋯» |
| `--opacity-inert` | 0.45 | kit `.sheet [inert]`, `.account-zone[inert]` · _frame `.device:has(> .wf-layer[open]) > …`, `.wf-chrome-inert > :is(header, nav)` | приглушена недоступна частина: решта шару, зона «Акаунта», екран під шаром, шапка й сайдбар під час незворотної дії |

### 1.9 Відступи

| Змінна | Значення | Вживань у kit | Роль, крім відступу |
|---|---|---|---|
| `--space-1` | 4px | 99 | основа для 2, 3, 6, 10, 14 px у `calc()` (див. 2.3) · зсув `vertical-align` значків · розмір заглушок · ширина й хід перемикача · позиція «⋯» на телефоні |
| `--space-2` | 8px | 75 | позиція клавіші в полі, «×» очистити, «Закрити» шару · висота смуги зрізу · зсув прапорця картки |
| `--space-3` | 12px | 46 | **висота заглушки** `.skeleton` · позиція `.skip-link` · мін. ширина плитки дати |
| `--space-4` | 16px | 29 | ширина `.skeleton--pill` · позиція «Закрити» шару |
| `--space-5` | 20px | 25 | **висота перемикача** і позиція повзунка · позиція прапорця картки · мін. ширина заглушки кількості |
| `--space-6` | 24px | 18 | **розмір іконки сайту** `.site-icon` · **висота рядка** чипа категорії · мін. висота «Закрити» шару · ціль «зняти тег» · ширина колонки знака в шапці |
| `--space-7` | 32px | 4 | **ширина перемикача** · межі світла лампи |
| `--space-8` | 40px | 5 | межі світла лампи · **висота заглушки поля** |
| `--space-9` | 48px | 1 | відступ «Входу» згори |
| `--space-10` | 64px | 6 | правий відступ поля пошуку під клавішу · **ширина заглушок** · мін. ширина плитки дати · відступ зони «Видалити акаунт» |

### 1.10 Рух

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | kit переходи `.link-card`, `.button`, `.spine__flags li`, перемикач; анімація `spine-tuck` | плавний вихід: під курсором і «вкладання» |
| `--duration-hover` | 200ms | kit ті самі переходи | реакція на курсор |
| `--duration-tuck` | 700ms | kit `.spine__flags li[data-when="now"]` → Шухляда | прапорець щойно доданого вкладається в зріз |
| `--delay-tuck` | 300ms | те саме | затримка перед вкладанням |
| `--flag-lift` | -5px | — | **не вжито** |

### 1.11 Розміри деталей

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--icon-size-xs` | 14px | kit `.link-meta [data-status="seen"]::before` | око в «Вже переглянуто» |
| `--icon-size-sm` | 16px | kit 25 правил: значки `::before` у `.hint--busy`, `.hint--done`, `.text-field__status--busy`, `.button--delete`, `.sidebar-group summary::after`, `.sidebar-group__empty`, `.spine--loading`, стрілка у `.search-filters select` · **розмір** `.checkbox input` · **повзунок** перемикача і його позиція | значок 16 px · розмір прапорця-галочки · повзунок |
| `--icon-size-md` | 18px | kit `.notice > :first-child::before`, `.status-badge::before`, `.sidebar footer a::before`, `.site-icon--none::before` (маска), `.tag-pill__remove` і розрахунок його цілі | значок статусу · іконка посилання замість фавікона · «×» на тегу |
| `--icon-size-lg` | 20px | kit `.button--icon::before`, `.search-field__clear::before`, лупа в `.search-field input`, іконка посилання в `.paste-field input` | «⋯», «×», лупа, іконка в полі вставки |
| `--icon-size-xl` | 32px | kit `.empty-state--icon::before`, `.sheet-header--link .site-icon` | значок порожнього стану · іконка сайту в заголовку шару «Посилання» |
| `--icon-button-size` | 36px | kit `.button--icon`, `.search-field__clear` | ціль значка на картці й «×» у полі |
| `--touch-target` | 44px | kit 15 правил `[data-phone] …` | мін. ціль для пальця · **правий відступ картки** на телефоні під «⋯» |
| `--sidebar-width` | 232px | kit `.app-header` (колонка знака: мінус `--space-6`) · `_frame.css` `.device` ✅ | ширина сайдбара · колонка знака в шапці |
| `--search-max-width` | 640px | kit `.app-header` | найширше поле пошуку |
| `--login-box-width` | 440px | kit `.login-box` → Вхід | колонка входу |
| `--account-measure` | 760px | kit `.account-zone` → Акаунт | ширина зон «Акаунта» |
| `--flag-mark-width` / `-height` | 10px / 14px | kit 6 малих прапорців | малий прапорець |
| `--flag-card-width` / `-height` | 20px / 28px | kit `.link-card::after` | прапорець на краю картки |
| `--illustration-min-height` | 200px | kit `.illustration`, `.illustration img` → Шухляда, Пошук | рамка ілюстрації порожнього стану |
| `--illustration-plot-measure` | 60ch | kit `.illustration[data-plot]::after` | рядок підпису сюжету |
| `--illustration-frame-width` | 176px | kit `.notice--error` колонка; `max-width` малюнка на «Вході» й телефоні | ілюстрація «не вдалося» |
| `--illustration-frame-width-compact` | 140px | kit `.notice--inline` | ілюстрація в картці |
| `--illustration-frame-width-phone` | 96px | kit `[data-phone] .notice--error > .notice__illustration` | ілюстрація на телефоні |
| `--illustration-frame-min-height` / `-compact` / `-phone` | 104 / 88 / 72px | kit рамка сюжету `.notice--error[data-plot]::after` у трьох варіантах | мін. висота рамки сюжету |
| `--illustration-error-aspect` | `1 / 1` | kit `.notice--error > .notice__illustration` | квадрат під картинку |

### 1.12 Знак, іконки, графік

| Змінна | Значення | Де вживається | Роль |
|---|---|---|---|
| `--logo-mark` | `url(../design-system/logo.svg)` | kit `.logo-mark::before` → усі | знак Шухляди |
| `--logo-size` | 40px | kit `.logo-mark::before` height · tokens → `--logo-width` | висота знака |
| `--logo-width` | `calc(40px × 81 / 57)` | kit `.logo-mark::before` width | ширина знака |
| `--icon-magnifier` | SVG, обведення `#5E5B55` | kit `.search-field input` **тлом** · `.notice--search`, `.empty-state--search` маскою | лупа в полі · значок «нічого не знайшлося» |
| `--icon-link` | SVG, `#5E5B55` | kit `.paste-field input` **тлом** · `.site-icon--none::before`, `.notice--link` маскою | іконка в полі вставки · замість фавікона · «Вже в Шухляді» |
| `--icon-chevron-down` | SVG, `#5E5B55` | kit `.search-filters select` **тлом** · `.sidebar-group summary::after`, `[data-phone] .search-filters-toggle > summary::after` маскою | стрілка випадного списку · розгорнути групу · «Фільтри» |
| `--icon-clock-circle` | SVG, `#5E5B55` | kit маскою: `.status-badge`, `.notice--busy`, `.confirm-dialog.notice--busy`, `.hint--busy`, `.text-field__status--busy`, `.spine--loading .spine__title` | «триває» |
| `--icon-check-circle` | SVG, `#5E5B55` | kit маскою: `.notice--success`, `.hint--done` | «вдалося» |
| `--icon-danger-circle` | SVG, `#5E5B55` | kit маскою: `.notice--error` | «не вдалося» |
| `--icon-close` | SVG, `#5E5B55` | маскою: `.button--close.sheet__close` | закрити шар «Пошук» чи «Посилання» (з 2026-12-22, critique F1) |
| `--icon-close-circle` | SVG, `#5E5B55` | kit маскою: `.button--close`, `.search-field__clear`, `.tag-pill__remove` | закрити картку · очистити запит · зняти тег |
| `--icon-trash` | SVG, `#5E5B55` | kit маскою: `.button--delete`, `.confirm-dialog` | видалення · питання попередження |
| `--icon-tag` | SVG, `#5E5B55` | kit маскою: `.sidebar-group__empty`, `.empty-state--tag` | «Тегів ще немає» · тег без посилань |
| `--icon-eye` | SVG, `#5E5B55` | kit маскою: `.link-meta [data-status="seen"]` | «Вже переглянуто» |
| `--icon-menu-dots` | SVG, `#5E5B55` | kit маскою: `.button--more` | «⋯» на картці |
| `--icon-user-circle` | SVG, `#5E5B55` | kit маскою: `.sidebar footer a::before` | «Акаунт» у сайдбарі |
| `--chart-series-1…8` | → `--color-cat-*` | kit `.spine__flags li[data-cat=…]` → Шухляда | прапорець категорії на зрізі |
| `--chart-series-dimmed-opacity` | 0.22 | — | **не вжито** (зрізу на «Пошуку» в розмітці ще немає) |
| `--chart-label` | → `--color-text-muted` | kit `.spine__months` | місяці під зрізом |
| `--chart-label-size` | → `--text-xs` | kit `.spine__months` | розмір місяців |
| `--chart-grid` | `#C9C6BF` | kit `.spine__months span` border-top · tokens → `--shadow-button-sheets(-pressed)` | поділки місяців · **край нижніх аркушів паперової кнопки** |
| `--chart-spine` | → `--color-primary` | kit `.spine__flags` border-left | корінець зрізу |
| `--chart-paper` | → `--color-surface` | kit `.spine__flags` background | смуга паперу під прапорцями |
| `--chart-paper-height` | `calc(20px × 0.8)` | kit `.spine__flags` background | висота смуги паперу |
| `--chart-flag-gap` | 2px | kit `.spine__flags`, `.spine__months` | проміжок між прапорцями |
| `--chart-flag-height` | 20px | kit `.spine__flags`, `.spine__flags li` · tokens → `--chart-paper-height` | висота прапорця на зрізі |

---

## 2. Знахідки

### 2.1 Дрейф значень: та сама роль має різні значення

| # | Роль | Значення й де | Що розходиться |
|---|---|---|---|
| Д1 | **Межа поля** | поле вставки `.paste-field input` — `--color-border-field` `#8A867E` · поле пошуку, текстові поля «Посилання», випадні списки фільтрів — `--color-text-muted` `#5E5B55` | три поля, дві межі. Темніша межа стоїть на другорядних полях |
| Д2 | **Межа поля у фокусі** | поле вставки — `#5E5B55` (`--color-text-muted`) · поле пошуку — `#23211D` (`--color-border-strong`) · текстові поля — без власного кольору межі, лише рамка фокусу `--color-focus` | три способи показати фокус поля |
| Д3 | **«Триває»** | бейдж, підказка, статус поля, назва зрізу — `#4A4740` (`--tone-progress-fg`) · «Видаляємо…» в `.notice--busy` і `.confirm-dialog.notice--busy` — без кольору процесу, чорнилом `#23211D` · тихий текст поруч — `#5E5B55` | у «триває» два кольори, а `#4A4740` і `#5E5B55` на око майже однакові |
| Д4 | **Позначка в метарядку** | «Вже переглянуто» — `--tone-marker-bg` `#ECE5D3` · «додано щойно» — `--color-accent-soft` `#ECE5D3` | однаковий тон записано двома літералами в різних змінних: зміниш один, і позначки розійдуться |
| Д5 | **Категорію змінено людиною** | токен `--status-link-category-changed-*` задумано як чорнило `#23211D` на `#ECE5D3` · на екрані «Змінено щойно, було «Інше»» стоїть у `.text-field__source`, тобто `#5E5B55` без тла | задумане й намальоване не збігаються |
| Д6 | **Тонка тепла сіра** | `--color-border` `#DAD8D2` (межі, роздільники) · `--chart-grid` `#C9C6BF` (поділки зрізу, край паперової кнопки) · `--color-tag-bg` `#E2DFD7` (тег), а тег під курсором — `#DAD8D2` | три близькі сірі для ліній і плашок |
| Д7 | **Вибраний стан** | поточний розділ сайдбара — біла плашка, 600, межа прозора · вибраний фільтр — біла, 600, межа чорнилом **1,5 px** (`--border-width-field`) · вибраний варіант категорії — біла, 600, межа чорнилом **1 px** (`--border-width-hairline`) | межа вибраного: 0, 1 чи 1,5 px |
| Д8 | **«Закрити» тихою дією** | у шарі `.sheet__close` — текст `#5E5B55` · у повідомленнях і попередженнях `.button--link` — текст `#23211D`. Підкреслення в обох `#5E5B55` | та сама дія двома кольорами тексту |
| Д9 | **Другорядний рядок** | 13 px (`--text-sm`): підказка, метарядок, адреса, нотатка · 14 px (`--text-md`): другий рядок повідомлення, пояснення порожнього стану й попередження, сайдбар, факти архіву | два розміри тихого тексту. `--text-md` у `tokens.css` сам позначений «поза шкалою» |
| Д10 ✅ | **Помилка** | `--tone-error-fg/-bg/-border` і `--color-error/-bg/-border` — два набори з однаковими значеннями `#B42318` і `#FDECEA`. Кіт бере `--tone-error-*` для повідомлення й поля, а `--color-error` — лише через `--color-danger` | однакові значення без зв'язку між наборами: зміна одного не зачепить другий |
| Д11 | **Той самий hex — окремими літералами** | `#23211D` ×4: `--color-primary`, `--color-accent`, `--color-text`, `--color-border-strong` · `#F4F4F1` ×4: `--color-bg`, `--color-surface-muted`, `--tone-progress-bg`, `--tone-neutral-bg` · `#5E5B55` ×3: `--color-text-muted`, `--tone-neutral-fg`, `--tone-marker-fg`, і ще в 11 SVG-іконках · `#B42318` ×4 (з 2026-12-18 — ×2, див. Д10) · `#FFFFFF` ×4 · `#ECE5D3` ×2 · `#8A867E` ×2 · `#4A4740` ×2 | змінні не посилаються одна на одну, тож дрейф почнеться з першої правки |
| Д12 | **Майже однакові значення різних ролей** | `--color-cat-other` `#8A857C` і `--color-border-field` / `--color-accent-edge` `#8A867E` (відрізняються на одиницю в зеленому) · `--color-accent-sheet` = `--tone-progress-fg` = `#4A4740` | прапорець «Інше» на око не відрізнити від межі поля вставки |
| Д13 ✅ | **Ширина сайдбара** | `--sidebar-width` 232px у токенах · 232px і 208px літералами в `_frame.css` (`.device`, сіра шапка) | значення продубльовано поза токенами |
| Д14 | **Висота рядка тексту** | `--leading-body` 1.5 у рамці `.device` · `body` у `_frame.css` — `15px/1.45` | стосується лише смуги станів і примітки над рамкою, не самої Шухляди |
| Д15 | **Кінцеві статуси: нейтральні чи «вдалося»** | у токенах `скасовано`, `видалено` (посилання, тег, акаунт) і `не ввійшли` — нейтральний тон `--tone-neutral-*` · на екранах «Скасовано», «Посилання видалено», «Тег видалено», «Акаунт видалено», «На цьому пристрої вхід закрито» стоять у `.notice--success`: зелений `#1F6A3A` з галочкою. «Забирати поки нічого» — у `.notice` без тону | той самий клас статусу в токенах тихий, а на екрані — зелений |

### 2.2 Одна змінна на кілька ролей

| # | Змінна | Ролі |
|---|---|---|
| Р1 | `--color-text-muted` (41 правило) | другорядний текст · плейсхолдер · **межа поля** (пошук, текстові поля, фільтри) · **межа поля вставки у фокусі** · **колір підкреслення** посилань-дій · **колір значків** («⋯», «×», іконка посилання, значок порожнього стану) · **текст вимкненої кнопки** · текст «Закрити» в шарі · підписи зрізу |
| Р2 | `--color-accent` = `#23211D` | **головна дія** · **рамка фокусу** (`--color-focus`) · **поставлений прапорець** і **увімкнений перемикач**. Те саме чорнило під іншими іменами — текст, посилання (`--color-text`), межа кнопки й вибраного (`--color-border-strong`), «Вже в Шухляді» й корінець зрізу (`--color-primary`) |
| Р3 | `--color-text` | основний текст · **посилання** (`:where(a)`, `.action-row > a`) — окремої ролі посилання немає · підкреслення під курсором · **тло** підказки над прапорцем зрізу · каретка · 8 статусів через `--status-*` |
| Р4 | `--color-surface` | фон картки, повідомлення, шару · фон поля · фон кнопки · **активний стан** (поточний розділ, вибраний фільтр, вибраний варіант) · фон під курсором · повзунок перемикача · смуга паперу зрізу · аркуші стосу паперової кнопки · **текст** підказки зрізу |
| Р5 | `--color-border` | роздільна лінія · межа дрібного елемента · пунктир ілюстрації · **заливка заглушки** · **тло тегу під курсором** · межа вимкненої кнопки |
| Р6 | `--color-primary` | **статус** «Вже в Шухляді» (обведення картки) · **графік** (корінець зрізу) |
| Р7 | `--color-accent-soft` | виділення тексту · підсвітка збігу в пошуку · **статус** «додано щойно» |
| Р8 | `--color-border-field` | межа поля вставки · доріжка вимкненого перемикача |
| Р9 | `--chart-grid` | поділки зрізу · край нижніх аркушів **кнопки** |
| Р10 | `--status-link-saved-fg` | «Збережено в Шухляді» — статус посилання · а ще «Архів завантажено» й «Архів уже забрано» (статус експорту), «Ти в Шухляді» (акаунт `ввійшли`), «Акаунт видалено», «На цьому пристрої вхід закрито» (акаунт `не ввійшли`), «Скасовано», «Посилання видалено», «Тег видалено», «Категорію змінено»: `.notice--success` фарбує будь-яке завершення кольором збереженого посилання. `--status-export-done-fg`, `--status-account-*`, `--status-link-cancelled-*`, `--status-link-deleted-*`, `--status-tag-deleted-*` є, але не вжиті |
| Р11 | `--status-link-saving-fg` / `-bg` | «Зберігаємо…» · «Беремо назву зі сторінки…» (окрема `--status-link-fetching-*` не вжита) · «Готуємо архів…» (`--status-export-preparing-*` не вжита) · «Входимо…», «Виходимо…», «Шукаємо…», «Завантажуємо Шухляду…» |
| Р12 | червоний `#B42318` | **статус** «не вдалося» (`--tone-error-fg`) · **валідація** поля (`--tone-error-border`) · **дія** «Видалити назавжди» (`--color-danger`). Крім того, `.confirm-dialog .button--primary` перефарбовує головну дію в небезпечну, а `.confirm-dialog--offer` фарбує її назад |
| Р13 | `--elevation-raised-hover` | шар · картка під курсором · підтвердження · поле вставки у фокусі |
| Р14 | `--radius-control` | поле, кнопка · а також клавіша `.kbd`, пункт сайдбара, перехід для клавіатури. `--radius-badge` — бейдж і заглушка |
| Р15 | `--border-width-hairline` | товщина межі · 1 px як одиниця зсуву й розміру: `.vh`, `padding` клавіші, `vertical-align`, `margin`, `transform` під курсором |
| Р16 | `--icon-size-sm` | значок 16 px · розмір прапорця-галочки `.checkbox input` · повзунок перемикача та його позиція |
| Р17 | `--space-*` | відступ · розмір елемента: іконка сайту 24 px = `--space-6`, перемикач 36×20 = `--space-7 + --space-1` × `--space-5`, висота заглушки = `--space-3`, ширини заглушок з `--space-10`, висота рядка чипа = `--space-6` |
| Р18 | `--touch-target` | мін. ціль для пальця · правий відступ картки на телефоні |
| Р19 | `--opacity-inert` = `--opacity-disabled` = 0.45 | недоступна частина екрана · вимкнений значок. Значення однакове, змінні не пов'язані |

### 2.3 Значення поза змінними

**HTML-сторінки (23):** чисто — жодного `style="…"`, `<style>`, hex чи числа.

**`kit.css`:** жодного hex і жодного `px`. Але є:

| # | Де | Що |
|---|---|---|
| З1 | Арифметика замість значення (позначка «як у зразку») | **10 px** = `calc(var(--space-2) + var(--space-1) / 2)`: `.app-header` padding, `.search-field input` padding, `.search-field .kbd` right, `.sheet .search-field`, `.sidebar-group summary`, `.sidebar-group__empty`, `.link-card` gap, `.confirm-dialog`, `.empty-state p`, `.empty-state h3`, `.search-filters`, `[data-phone] .search-filters-toggle > summary` · **6 px** = `--space-1 + --space-1 / 2`: `.page-header--stacked p`, `.sidebar-group summary`, `.link-card--skeleton` gap, `.tag-list--categories`, `.checkbox`, `.category-picker ul`, `.hint`, `.search-filters > label`, `.search-scope` · **2 px** = `--space-1 / 2`: `.tag-pill` padding, `.sheet-header__address`, `.match-note`, `.sidebar-group__empty`, `.notice p + p`, `.empty-state p + p`, `.confirm-dialog.notice--busy … + p` · **3 px** = `--space-1 − 1px`: `.link-meta`, `.link-note`, `.status-badge`, `.link-card--skeleton .link-card__text` · **14 px**: висота першої смуги заглушки, хід анімації `spine-tuck`, `[data-phone] .app-header--compact` · **26 px**: `.sheet__close` top · зсуви значків −3 px і −2 px (`vertical-align`), −9 px (прапорець картки) |
| З2 | Розміри, складені з відступів | `.skeleton--count` 90 px, `.skeleton--field` 36 px, `.skeleton--pill` 80×20 px, `.event-date` мін. ширина 76 px, перемикач 36×20 px |
| З3 | Голі числа | `z-index: 30` (`.skip-link`) · ширини заглушок `55%` і `35%` (`.link-card--skeleton .skeleton`) · `rotate(-90deg)` (`.sidebar-group`), `rotate(180deg)` (фільтри на телефоні) · `line-height: 1` (`.mobile-nav__open/__close`) |

**`tokens.css` — значення, вписані всередину інших змінних, без власної ролі:**

| # | Змінна | Що всередині |
|---|---|---|
| З4 | `--glow-lamp` | колір лампи `rgba(255, 214, 150, …)` і геометрія `50% 60% at 50% 55%`, `70%` |
| З5 | `--texture-desk` | колір шуму `#241F1A` (матриця `.14 .12 .10`), прозорість, `baseFrequency .85` |
| З6 | `--elevation-*`, `--shadow-button-*` | прозорості 0.08 / 0.10 / 0.12 / 0.14 / 0.18 і зсуви 1–24 px |
| З7 | `--icon-*` (11 SVG) | обведення `%235E5B55` — копія `--color-text-muted`. Для масок це неважливо. Але три іконки стоять **тлом**, і їхній колір від змінної не залежить: лупа в полі пошуку, іконка посилання в полі вставки, стрілка у випадному списку фільтрів |
| З8 | `--radius-flag`, `--radius-flag-edge`, `--radius-flag-mark` | 6 px і 3 px — поза шкалою радіусів 8/12/16 |
| З9 ✅ | `--font-numbers` | повторює рядок `"Golos Text", system-ui, sans-serif` замість `var(--font-ui)` |
| З10 ✅ | `tokens.css:271` | коментар «ціль для пальця на телефоні» стоїть у рядку `--search-max-width`, а не біля `--touch-target` |

**`wireframes/_frame.css` (підключено на всіх 23 сторінках перед кітом):**

| # | Що | Чи діє на екранах |
|---|---|---|
| З11 | 7 hex у `--wf-*`: `#ececec`, `#ffffff`, `#f3f3f3`, `#bdbdbd`, `#dedede`, `#1f1f1f`, `#555555` | у `.device` їх перевизначено токенами. `--wf-page` `#ececec` лишається тлом сторінки навколо рамки, у смузі станів і примітці |
| З12 | `.device` — 1280 / 232 / 560 / 16 / 32 px | так: рамка екрана й колонка сайдбара. 232 px з 2026-12-18 береться з `--sidebar-width` ✅ |
| З13 | `.device > main` padding `16px 28px 28px`, на телефоні `12px 14px 20px` | так: поля вмісту всіх екранів. 28 і 14 px немає в шкалі `--space-*` (там 24 і 32, 12 і 16), а 14 — ще й поза кроком 4 px |
| З14 | `.wf-layer` ширина `min(760px, 100% − 48px)`, відступ 12 px | так: ширина шарів «Пошук» і «Посилання». 760 px випадково збігається з `--account-measure` |
| З15 | телефонне меню `min(300px, 85vw)`, брейкпоінт `720px`, `z-index` 5 / 19 / 20 | так |
| З16 | `.wf-scrim` `rgb(0 0 0 / .4)` | ні: на екранах стоїть `.mobile-nav__scrim` з `--color-scrim`. Але холодне чорне затемнення лишилося в каркасі |
| З17 | `mark` — `font-weight: 700`, підкреслення | у картках і рядку «де знайшлося» кіт перекриває (600, тло `--color-accent-soft`). `<mark>` поза ними діяв би з вагою 700, а такої ваги в шкалі немає |
| З18 | решта px і `font-size` (22 / 18 / 16 / 15 / 14 / 13 / 12 px), `font-weight: 600` | ні: правила під `:where(body:not([data-kit]))`, а всі 23 сторінки мають `data-kit` |

**Не вжито** — 49 змінних: `--color-on-primary`, `--color-error-bg`, `--color-error-border`, 40 змінних `--status-*` (див. 1.4), `--number-key-size`, `--number-key-weight`, `--flag-lift`, `--chart-series-dimmed-opacity`. Через них не вжито й `--tone-success-bg` та `--tone-error-bg`.

---

## 3. Кандидати в семантичні ролі

Назви робочі, в токени не перенесено.

### Фон сторінки
Видно з: `_frame.css` `.device` — `--color-bg` + `--texture-desk` (стіл із зерном); задумане `--status-drawer-filled-bg → --color-bg`. Те саме значення `#F4F4F1` має `--color-surface-muted`, але це не фон сторінки: клавіша, плашка фавікона, вимкнена кнопка, фільтр без вибору. Сайдбар і шапка лежать на тому самому столі.

### Фон картки
Видно з: `--color-surface` у `.link-card`, `.notice`, `.sheet`, `.illustration`, `.event-date`, `.export-facts__cols li`; `--chart-paper`; задумані `--status-link-full-bg`, `--status-search-exact-bg`. Тим самим білим зараз фарбують:
- **фон поля** — `.search-field input`, `.paste-field input`, `.text-field input`, `.category-picker summary`;
- **фон паперової кнопки** — `.button`, `--shadow-button-sheets`;
- **активний стан** — `.sidebar a[aria-current]`, `.button--option[aria-current]`, `--status-search-filter-on-bg`.

Окремо від картки:
- **приглушений фон** `--color-surface-muted` — `.kbd`, `.site-icon`, `.button:disabled`, `--status-search-filter-off-bg`;
- **фон тегу** `--color-tag-bg` — `.tag-pill`.

### Основний текст
Видно з: `--color-text` у `.device`, `.sheet`, `.link-card :is(h3, h4) a`, `.category-flag`, `.tag-pill`, `.event-date b`, `.button`, `.text-field input`, `.paste-field input`, `.sidebar a`, `.search-scope b`; задумані `--status-link-full-fg`, `--status-drawer-filled-fg`, `--status-search-query-filled-fg`. Те саме `#23211D` окремими змінними несуть дія, межа кнопки й корінець зрізу (Р2).

### Другорядний текст
Видно з: `--color-text-muted` у `.link-meta`, `.link-note`, `.date-label`, `.count`, `.hint`, `.page-header p`, `.sheet-header__address`, `.text-field__source`, `.category-picker__hint`, `.checkbox__hint`, `.search-scope`, `.export-facts dt`, `.spine__title`, `.empty-state p + p`; `--chart-label`; плейсхолдер `--status-search-query-empty-fg`. Розходиться за розміром (13 і 14 px, Д9) і з «триває» `#4A4740` (Д3). З тієї ж змінної варто відділити межу поля, колір значків і колір підкреслення (Р1).

### Дія
Видно з трьох рівнів:
- **головна** — `--color-accent`, `--color-on-accent`, `--shadow-button-primary` у `.button--primary`, `.confirm-dialog--offer .button--primary`;
- **звичайна, паперова** — `--color-surface`, `--color-border-strong`, `--shadow-button-sheets` у `.button`, `.sheet-header--link a.button`, `[data-phone] .search-filters-toggle > summary`;
- **небезпечна** — `--color-danger`, `--color-on-danger`, `--shadow-button-danger` у `.button--danger`, `.confirm-dialog .button--primary`.

Поруч, але не дія: **фокус** (`--color-focus → --color-accent`, `:focus-visible`) і **увімкнений контроль** (`.checkbox input` accent-color, `.checkbox input[role="switch"]:checked`). Зараз вони беруть колір головної дії (Р2).

### Посилання
Окремої змінної немає. Видно з: `:where(a)` і `.action-row > a` — колір `--color-text`; `.button--link`, `.sheet-header a`, `.category-picker__change`, `.sheet__close`, `.skip-link` — підкреслення кольору `--color-text-muted` у спокої й `--color-text` під курсором, товщина `--link-underline-rest` / `-hover`, відступ `--link-underline-offset`; назва картки — без підкреслення, з підкресленням під курсором. Розходиться колір тексту «Закрити» (Д8).

### Статуси продукту
Перелік — з `sitemap.md` («Сутності»), `design-system/inventory.md` і з того, що стоїть на екранах (`data-status`, `data-when`, `data-duplicate`, `aria-invalid`, `data-sidebar`, модифікатори `--busy`, `--done`, `--success`, `--error`).

| Кандидат | Статуси, що в нього лягають | Видно з |
|---|---|---|
| **Триває** | Посилання: `вкладається`, `підтягується` · Експорт: `готується` · Акаунт: вхід і вихід у процесі · Шухляда: завантаження · Пошук: шукаємо, завантажуємо категорію чи тег · «Скасовуємо…», «Видаляємо…», «Видаляємо тег…» | `.status-badge`, `.hint--busy`, `.text-field__status--busy`, `.spine--loading .spine__title` — `--status-link-saving-fg/-bg` (`#4A4740` на `#F4F4F1`) + `--icon-clock-circle` · `.notice--busy` — лише значок, текст чорнилом (Д3) |
| **Вдалося** | Посилання: `збережено` · Експорт: `готово` · Акаунт: `ввійшли` · категорію змінено | `.notice--success`, `.text-field__status`, `.hint--done` — `--status-link-saved-fg` (`#1F6A3A`) + `--icon-check-circle`. `--tone-success-bg` на екранах не видно. Сюди ж зараз потрапляють кінцеві статуси з рядка «Спокійний» (Д15) |
| **Не вдалося** | Посилання: `не вдалося зберегти` · Експорт: `не вдалося` · не вдалося завантажити, шукати, увійти, вийти, видалити, змінити категорію, скасувати | `.notice--error` — `--tone-error-fg` + `--icon-danger-circle` + `--elevation-raised` · `--tone-error-bg` на екранах не видно |
| **Помилка в полі** | «Це не схоже на посилання», помилка поля в «Посиланні» | `[aria-invalid="true"]` у `.paste-field`, `.text-field` — `--tone-error-border` |
| **Вже є, чекає** (інформація) | «Вже в Шухляді», «Посилання чекає» | `.notice--link` — `--icon-link`, без кольору · `.link-card[data-duplicate]` — обведення `--color-primary` 1,5 px |
| **Позначка людини** | Посилання: `вже переглянуто` · категорія `змінена людиною` · «додано щойно» | `[data-status="seen"]` — `--status-link-seen-*` (`--tone-marker-*`) + `--icon-eye` · `[data-when="now"]` — `--color-accent-soft` · «Змінено щойно» — `.text-field__source`, `--color-text-muted` (Д4, Д5) |
| **Спокійний, нейтральний** | Посилання: `лише домен`, `вгадана`, `не переглянуто`, `скасовано`, `видалено` · Тег: `видалено` · Акаунт: `не ввійшли`, `видалено` · Шухляда: `порожня` · Пошук: `нічого не знайшлося` | задумано `--tone-neutral-*` через 11 статусів, на екранах не вжито. Видно з `.site-icon--none` (іконка посилання `--color-text-muted`), порожнього стану (`.empty-state`, `.illustration`), «нічого не знайшлося» (`.notice--search`) і «Забирати поки нічого» (`.notice` без тону). `скасовано`, `видалено` й `не ввійшли` на екранах зелені, у `.notice--success` (Д15) |
| **Результат пошуку** | `точні збіги`, `лише схожі` | `.match-note` — `--status-search-exact-fg` (= текст) · `.match-note--similar` — `--status-search-similar-*` (= нейтральний) · `mark` — `--color-accent-soft` |
| **Вибрано / активне** | Пошук: `з фільтром` · поточний розділ сайдбара · поточна категорія у виборі | `--status-search-filter-on-*`, `.sidebar a[aria-current]`, `.button--option[aria-current]` — біла плашка й вага 600, межа 0 / 1 / 1,5 px (Д7) |
| **Не вибрано** | Пошук: `без фільтра`, запит `порожній` | `--status-search-filter-off-*`, `--status-search-query-empty-fg` |
| **Завантаження, заглушка** | стан «завантаження» екранів | `.skeleton`, `.link-card--skeleton`, `.sidebar--loading` — `--color-border` · `.spine--loading` — `--opacity-skeleton` |
| **Вимкнено, недоступно** | кнопка, поки триває дія · решта шару під попередженням · шапка й сайдбар під час незворотної дії | `.button:disabled` — `--color-text-muted` на `--color-surface-muted` з межею `--color-border` · `.button--icon:disabled` — `--opacity-disabled` · `[inert]` — `--opacity-inert` |

Поза переліком, але теж семантика кольору: **категорія** (`--color-cat-*` → `--cat`, `--chart-series-*`) — єдиний колір у напрямі «Закладки» (бриф §6.2).

---

## 4. Рішення PM

### 4.1 Що виправлено без рішення (2026-12-18)

Вигляд не змінився: кожна змінна дає те саме значення, що й до правки (звірено скриптом). `node design-system/contrast.mjs`: 59 пар, жодна не провалена.

| Знахідка | Правка |
|---|---|
| Д10 | `--color-error`, `--color-error-bg`, `--color-error-border` посилаються на `--tone-error-*`. Значення помилки записано один раз. `DESIGN.md`, «Токени, яких екрани ще не вживають», оновлено |
| Д13, З12 | `_frame.css`: колонка сайдбара — `var(--sidebar-width)`, колонка знака в сірій шапці — `--sidebar-width − --space-6` (як у коментарі токена) |
| З9 | `--font-numbers: var(--font-ui)` |
| З10 | коментар «ціль для пальця» перенесено до `--touch-target` |

**Не виправлено, бо не потрібно зараз:**
- **З7.** Три іконки стоять тлом, тож колір у них записано в самому SVG. Поки `--color-text-muted` = `#5E5B55`, вони збігаються. Правити треба разом зі зміною цього кольору.
- **Д14, З16–З18.** Правила каркаса для сторінок без кіта або для смуги станів над рамкою. На екран Шухляди вони не потрапляють.
- **З3.** `z-index`, кути повороту, відсотки заглушок — голі числа без ролі в напрямі.

### 4.2 Що вирішити

Кожен пункт змінює вигляд або імена. Перший варіант — рекомендований.

| # | Питання | Знахідки | Варіанти |
|---|---|---|---|
| **Р-1** | **Кінцеві статуси.** «Скасовано», «Посилання видалено», «Тег видалено», «Акаунт видалено», «На цьому пристрої вхід закрито» зараз зелені, з галочкою — як «Збережено в Шухляді» | Д15, Р10 | **а)** тихі, без зеленого й галочки, як задумано в токенах (`--tone-neutral-*`): видалення й скасування — не успіх, а факт · б) лишити зеленими |
| **Р-2** | **Статусні токени.** 40 з 50 `--status-*` не вжито: кіт фарбує всі завершення як «посилання збережено», а всі процеси — як «посилання вкладається» | Р10, Р11, 1.4 | **а)** кіт бере тони `--tone-*` напряму, невжиті `--status-*` прибрати: менше імен, той самий вигляд · б) кожен екран ставить свій статус-токен (`--status-export-done-*`, `--status-account-*`…): точніше, але 50 імен на 5 тонів |
| **Р-3** | **Межа поля і фокус.** Поле вставки — межа `#8A867E`, у фокусі `#5E5B55`. Поле пошуку — `#5E5B55`, у фокусі чорнило. Текстові поля «Посилання» — `#5E5B55`, у фокусі лише рамка фокусу | Д1, Д2 | **а)** межу лишити як є (поле вставки виділяють лампа й тінь), а фокус зробити однаковим на всіх полях: чорнильна межа плюс рамка фокусу · б) одна межа й один фокус на всіх полях · в) лишити |
| **Р-4** | **«Триває».** «Видаляємо…» в попередженні написано чорнилом, решта процесів — `#4A4740`, який на око не відрізнити від другорядного `#5E5B55` | Д3 | **а)** «Видаляємо…» — як решта процесів (`--tone-progress-fg`) · б) прибрати `#4A4740`: «триває» = другорядний текст плюс годинник · в) лишити |
| **Р-5** | **Позначка людини.** «Змінено щойно, було «Інше»» на екрані сіра, без тла. У токенах і в таблиці контрасту задумано чорнило на маркері `#ECE5D3`, як «Вже переглянуто» | Д4, Д5 | **а)** як задумано: маркер. Тоді `--tone-marker-bg` посилається на `--color-accent-soft`, і тон записано один раз · б) лишити сірим, а `--status-link-category-changed-*` прибрати |
| **Р-6** | **Межа вибраного.** Поточний розділ сайдбара без межі, вибраний фільтр — межа 1,5 px, вибрана категорія — 1 px | Д7 | **а)** на столі без межі, на білому аркуші — 1 px. Бриф §6.2: активний стан — біла плашка й вага шрифту · б) 1 px скрізь · в) лишити |
| **Р-7** | **«Закрити».** У шарі сіре, у повідомленнях і попередженнях чорне | Д8 | **а)** скрізь чорнилом, як у повідомленнях · б) скрізь сіре |
| **Р-8** | **Семантичні ролі кольору.** Затвердити ролі з §3 і їхні імена. Після цього розвести змінні, що несуть кілька ролей | Р1–Р9, Д11, §3 | **а)** затвердити 7 ролей з §3 і окремо розвести: `--color-text-muted` на текст, межу поля й значок; `--color-surface` на картку, поле й активний стан; додати роль «посилання»; однакові hex звести до посилань на ролі. Значення не змінюються, лише імена · б) відкласти до етапу 3, до перенесення в Tailwind |
| **Р-9** | **Значення поза шкалою.** У кіті 2, 3, 6, 10 і 14 px зібрано арифметикою з `--space-*`. Поля екрана 28 і 14 px, кути прапорців 6 і 3 px | З1, З2, З8, З13 | **а)** 2 і 6 px — окремі токени, бо їх багато; 10 → 8 чи 12, 14 → 12 чи 16, 28 → 32, з перевіркою на око; кути прапорців лишити як свою геометрію · б) усі як є, лише записати токенами · в) лишити арифметику |
| **Р-10** | **Невжиті змінні поза статусами** | 2.3, «Не вжито» | **а)** прибрати `--color-on-primary`, `--number-key-size`, `--number-key-weight`, `--flag-lift`: їх читає лише старий `wireframes/drawer.css`, а той підключено тільки на `concept/logo.html`. Лишити `--chart-series-dimmed-opacity` для зрізу на «Пошуку» · б) лишити все |
| **Р-11** | **Дрібне, можна не вирішувати.** Три близькі сірі (`#DAD8D2`, `#C9C6BF`, `#E2DFD7`); прапорець «Інше» `#8A857C` майже як межа поля вставки `#8A867E`; 13 і 14 px для другорядного тексту | Д6, Д9, Д12 | **а)** лишити: ролі різні, відмінність не заважає · б) звести до одного значення в кожній парі |

Р-1 і Р-2 зручно вирішувати разом: від Р-1 залежить, які тони потрібні статусам. Р-8 краще брати після Р-1–Р-7: тоді ролі зафіксують уже вирівняні значення.

### 4.3 Що зроблено за рішеннями (2026-12-20)

Усі пункти — за рекомендованим варіантом «а». Перевірено: `node design-system/contrast.mjs` — 61 пара, жодна не провалена; кожна змінна, яку читають кіт, каркас і сторінки, визначена в `tokens.css`; екрани «Моя Шухляда», «Посилання», «Пошук», «Вхід» звірено на око до і після.

| # | Що змінилося | Де |
|---|---|---|
| Р-1 | «Скасовано», «Посилання видалено», «Тег … видалено», «Акаунт видалено», «На цьому пристрої вхід закрито», «Тут вхід закрито» — `.notice` без тону: без галочки й зеленого | кіт; вітрина; `drawer.html`, `link-success.html`, `search-success.html`, `login.html` |
| Р-2 | 50 `--status-*` прибрано, кіт бере тони `--tone-*` напряму; карта «статус → тон» — коментар у `tokens.css` | `tokens.css`, `kit.css`, `contrast.mjs`, старий `wireframes/drawer.css` |
| Р-3 | фокус будь-якого поля — чорнильна межа плюс рамка фокусу; межі в спокої не змінено | кіт |
| Р-4 | «Видаляємо…», «Видаляємо тег…» — колір процесу `--tone-progress-fg` | кіт |
| Р-5 | «Змінено щойно, було «…»» — бейдж-маркер `.text-field__source[data-status="changed"]`; `--tone-marker-bg` → `--color-accent-soft` | `tokens.css`, кіт, вітрина, `link-success.html` |
| Р-6 | межа вибраного: 1 px на білому аркуші (фільтр, вибір категорії, сайдбар на телефоні), на столі без межі | кіт |
| Р-7 | «Закрити» в шарі — чорнилом, як у повідомленнях | кіт |
| Р-8 | hex — лише в палітрі `--palette-*`; нові ролі `--color-field-bg`, `--color-active-bg`, `--color-icon`, `--color-link`, `--color-link-underline`, `--color-border-input`, `--color-control-on/-off`, `--color-paper-edge`; `--color-primary` прибрано | `tokens.css`, кіт, `contrast.mjs`, `concept.html`, `DESIGN.md` |
| Р-9 | `--space-0-5` 2 px і `--space-1-5` 6 px; 10 px → 8 (усередині полів) чи 12 (між блоками), 14 → 16, 3 → 4, поля екрана 28 → 32 і 14 → 16 px. Складені розміри З2, зсуви значків і кути прапорців — як були | `tokens.css`, кіт, `_frame.css` |
| Р-10 | прибрано `--color-on-primary`, `--number-key-size`, `--number-key-weight`, `--flag-lift`; старий `drawer.css` переведено на наявні змінні | `tokens.css`, `wireframes/drawer.css` |
| Р-11 | без змін | — |

Реєстри оновлено: `design-system/inventory.md` (Notice без тону, позначка в TextField), `wireframes/_conventions.md` (`data-status="changed"`), `DESIGN.md` (ролі, стани, причини). Нового тексту немає — `microcopy.md` не змінювався.

## 5. Два рівні токенів (2026-12-20)

`design-system/tokens.css` перебудовано на два рівні: **primitive** (сирі значення без ролей) і **semantic** (ролі кольору з §3, кожна — `var()` на primitive з коментарем, з яких вживань вона виросла). Старі пласкі імена лишилися внизу як тимчасові псевдоніми — їх приберемо на кроці 04. Усі старі імена дають ті самі значення, що й до перебудови. Контраст — 61 пара, 0 не проходить. Опис — `DESIGN.md`, «Два рівні токенів».

**Зведений дрейф.** Значення були рівні, але жили окремо; тепер одне джерело:

| Було | Стало |
|---|---|
| `--opacity-disabled` 0.45, `--opacity-inert` 0.45 (Р19) | `--opacity-45` |
| `--button-stack-depth` 6px, `--space-1-5` 6px | `--space-1-5` |
| `--focus-ring-width` 2px, `--link-underline-hover` 2px | `--border-2` |
| `--icon-size-lg`, `--flag-card-width`, `--chart-flag-height` — 20px | `--size-20` |
| `--icon-size-xs`, `--flag-mark-height` — 14px | `--size-14` |
| `--button-height`, `--logo-size` — 40px | `--size-40` |
| `--number-table-size` 13px, `--text-sm` 13px | `--font-size-13` |
| `--number-table-weight` 500, `--weight-medium` 500 | `--font-weight-500` |
| `--palette-ash`: `--color-paper-edge` і `--chart-grid` | `--grey-80`, дві ролі |

Майже однакові значення не зведено, бо їх лишено рішенням PM (Р-4, Р-11): `--grey-56`/`--taupe-56` (Д12), `--grey-39`/`--grey-30` (Д3), 13/14 px (Д9).

**Кольори, що стоять в одному місці** (один файл, один клас) — розібрано до перенесення компонентів:

| Колір і де стоїть | Рішення | Чому |
|---|---|---|
| `--color-tag-bg` — `.tag-pill` | окрема роль `--color-tag-bg` | тег однаковий на картці й на столі; значення ні з чим не збігається |
| `--color-border` у `.tag-pill:hover` | окрема роль `--color-tag-bg-hover` (Р5) | це стан тегу, а не межа |
| `--color-border` у `.skeleton`, `.link-card--skeleton`, `.sidebar--loading` | окрема роль `--color-skeleton` (Р5) | статус «Завантаження»: заливка, а не межа |
| `--color-text` / `--color-surface` у підписі прапорця зрізу | окремі ролі `--color-tooltip-bg`, `--color-tooltip-text` (Р3, Р4) | темна плашка над графіком — не текст і не картка |
| `--color-scrim` — `.mobile-nav__scrim` | окрема роль | тепле затемнення, як тіні |
| світло лампи в `--glow-lamp` (З4) | окрема роль `--color-lamp-glow` | «коло світла лампи» — тепло напряму |
| `--color-focus` — `:focus-visible` | окрема роль | фокус видно на будь-якому тлі, хоч би якою стала дія |
| `--color-control-off` — перемикач | окрема роль (Р8) | доріжка — частина контролу, а не межа поля |
| `--color-border-field` — `.paste-field input` | окрема роль (Д1) | межа поля вставки тихіша за інші, бо його виділяють лампа й тінь |
| `--chart-grid` — `.spine__months span` | окрема роль `--color-chart-grid` | лінія під даними, а не межа; значення спільне з краєм паперової кнопки |
| `--chart-spine` — `.spine__flags` | прив'язано до `--color-border-strong` | та сама чорнильна лінія, що й сильна межа |
| `.link-card[data-duplicate]` — «Вже є / чекає» | прив'язано до `--color-border-strong` | та сама межа, що виділяє |
| `--tone-progress-bg` — `.status-badge` | окрема роль `--color-progress-bg` | тло бейджа статусу, а не стіл |
| `--tone-neutral-*` — `.match-note--similar` | окремі ролі `--color-neutral`, `--color-neutral-bg` | єдиний спокійний статус з тлом |
| `--tone-marker-fg` — `[data-status="seen"]` | окрема роль `--color-marker` | «Позначка людини»: око на маркері |
| аркуші й край під головною, паперовою й небезпечною кнопками | окремі ролі `--color-action-sheet`/`-edge`, `--color-action-paper-edge`, `--color-danger-sheet`/`-edge` | аркуші мають бути світлішими за кнопку, інакше стос не читається |
| `--color-accent-soft` у `::selection` і `mark` | окрема роль `--color-highlight` (Р7) | виділення тексту, а не позначка людини; значення спільне з `--color-marker-bg` |

Жодне значення з одним вживанням не виявилося випадковим, тож заміни на наявне як дрейф немає.

**Значення з класів kit.css** (З2–З3, Р17) стали primitive: `--size-12`, `--size-24`, `--size-36`, `--size-76`, `--size-80`, `--size-90`, `--size-35pct`, `--size-55pct`, `--line-height-100`. Кіт поки складає їх з `--space-*`; перейде на primitive на кроці 04. `z-index: 30` і повороти −90°/180° — форма одного правила, а не розмір, тож токенів не отримали.
