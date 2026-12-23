# Шухляда

**Репо:** https://github.com/OlenaKras95/shukhliada-app · **Сайт:** https://olenakras95.github.io/shukhliada-app/

Особистий цифровий архів посилань: фільми й серіали, місця, статті, документи, події, курси. Усе в одному місці.

**Навіщо.** Посилання розкидані по закладках, нотатках, «Збереженому» в Telegram і чатах, і згадати, де що лежить, неможливо. Шухляда це виправляє: зберегти посилання займає кілька секунд, а знайти його можна одним пошуком.

**Для кого.** Люди 22–40 років, які багато часу проводять онлайн: дизайнери, айтівці, студенти, ті, хто вчиться, планує поїздки й події.

## Перша версія
- Збереження вставкою посилання (`Ctrl+V`); назва, опис та іконка сайту підтягуються автоматично
- 8 категорій, серед них «Покупки» й «Інше»; категорії визначаються за сайтом і запам'ятовують виправлення; прості теги, нотатка, позначка «Вже переглянуто»
- Пошук, стійкий до одруківок і до різних форм слова (`Ctrl+K`), і фільтри
- Вхід через Google, синхронізація між пристроями; експорт усієї Шухляди одним файлом
- Desktop-first; зберігати й шукати можна й з телефона (на Android — через «Поділитися»); українською

## Настрій
М'який, теплий, людяний: затишний особистий простір, а не робочий інструмент.

Візуальний напрям — **«Закладки»**: Шухляда як книжка, з якої визирають закладки. Білі аркуші й тепле чорнило на столі з зерном паперу; колір мають лише прапорці 8 категорій. Чому так і звідки кожне значення — [DESIGN.md](./DESIGN.md).

## Стек
Next.js · Tailwind CSS · Supabase · Vercel

## Етапи
0. Дослідження — завершено
1. Клікабельний прототип з тестовими даними — вайрфрейми всіх екранів і станів готові
2. Бенчмарк і візуальний напрям (зараз): обрано «Закладки»; «Моя Шухляда» і «Пошук» уже в ньому
3. Робочий застосунок

Повний бриф лежить у [CLAUDE.md](./CLAUDE.md).

## Артефакти
| Що | Де |
|---|---|
| Стартова сторінка | [index.html](./index.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/) |
| Бриф і правила роботи | [CLAUDE.md](./CLAUDE.md) |
| Дослідження | [research/](./research/) |
| Ресерч | [research/research.md](./research/research.md) · [research.html](./research/research.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/research/research.html) |
| Відгуки користувачів | [research/notes/07-reviews.md](./research/notes/07-reviews.md) |
| Персони (primary — «Скидає з телефона») | [research/notes/10-personas.md](./research/notes/10-personas.md) |
| Jobs to be done і JTBD-матриця | [research/notes/11-jtbd.md](./research/notes/11-jtbd.md) |
| Персони і jobs — сторінка | [personas.html](./personas.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/personas.html) |
| Критика персон і доресерч | [research/notes/12-personas-review.md](./research/notes/12-personas-review.md) |
| Карта: сутності, екрани, навігація й трасування (чернетки) | [sitemap.md](./sitemap.md) |
| User flows: main job, R4, R3, E2 (чернетки) | [flows.md](./flows.md) |
| Структура IA: дерево екранів, навігація, flows і трасування — знімок `sitemap.md` і `flows.md` | [ia.html](./ia.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/ia.html) |
| Збирання `ia.html`: `node _build/build-ia.mjs` | [_build/build-ia.mjs](./_build/build-ia.mjs) · шаблон [_build/ia.template.html](./_build/ia.template.html) |
| Діаграми flows у SVG — малює заздалегідь, коли діаграми у `flows.md` змінилися (потрібен Chrome чи Edge) | [_build/render-flows.mjs](./_build/render-flows.mjs) · готові SVG [_build/flows-svg.json](./_build/flows-svg.json) |
| Скріни дослідження | [research/screens/](./research/screens/) · перелік: [README.md](./research/screens/README.md) |
| Голос продукту: принципи, словник, заборонене, правила мікрокопі | [voice.md](./voice.md) |
| Тексти інтерфейсу: ключі, «було» і «стало» — джерело правди тексту | [microcopy.md](./microcopy.md) |
| Мова конкурентів (розділ ресерчу) | [research/research.md, «Мова конкурентів»](./research/research.md#мова-конкурентів) |
| Правила вайрфреймів: рамка, стани, вкладки, підписи зон, вигляд лише з кіта, позначки `data-*` | [wireframes/_conventions.md](./wireframes/_conventions.md) |
| Візуальний напрям: смак, атрибути, вибір «Закладок», звідки кожне значення, іконки, контраст, рішення після аудиту | [DESIGN.md](./DESIGN.md) |
| Продукт коротко для дизайн-скілу impeccable: користувачі, бренд, стек | [PRODUCT.md](./PRODUCT.md) |
| Токени: кольори, шрифти, радіуси, тіні, відступи, графік, іконки, розміри — усі значення напряму | [design-system/tokens.css](./design-system/tokens.css) |
| Перевірка контрасту всіх пар кольорів: `node design-system/contrast.mjs`; з `--write` — ще й таблиця на [concept.html](./concept.html#contrast) | [design-system/contrast.mjs](./design-system/contrast.mjs) |
| Дизайн-система: усі екрани беруть вигляд лише з неї — токени, основа й файл на кожен компонент | [design-system/index.css](./design-system/index.css) · [components/](./design-system/components/) |
| Вітрина кіта: кожен компонент з розміткою, варіантами й станами; разове й рідкісні варіанти | [design-system/docs/index.html](./design-system/docs/index.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/design-system/docs/index.html) |
| Вигляд самої вітрини (не компонент і не екран) | [design-system/docs/docs.css](./design-system/docs/docs.css) |
| Ілюстрації порожніх станів і «не вдалося»: набір, сюжети, промпт генератора | [visuals/](./visuals/) · [README.md](./visuals/README.md) |
| Інвентар компонентів усього продукту: екрани, варіанти, стани, ілюстрації; клас кіта й ім'я в коді етапу 3 | [design-system/inventory.md](./design-system/inventory.md) |
| Референси й прийоми, на які спирається напрям (Bear, Craft, Headspace, Kinopio…) | [concept/references.md](./concept/references.md) |
| Три візуальні напрями для вибору; під кожним — макет від gpt-image ([промпт](./concept/mockups/README.md)) | [concept/directions.html](./concept/directions.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/concept/directions.html) |
| Концепт «Закладки» — стенд обраного напряму: колір, шрифти, форма, ілюстрації, іконки, компоненти, правки після перенесення, екрани в стилі, контраст, дефекти аудиту | [concept.html](./concept.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/concept.html) |
| Обраний напрям «Закладки» з мозаїкою — варіанти | [concept/zakladky.html](./concept/zakladky.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/concept/zakladky.html) |
| Знак Шухляди: обрана охра й жовта версія, у розмірах і в шапці | [concept/logo.html](./concept/logo.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/concept/logo.html) |
| Макет екрана для сторінки варіантів знака (історичний, колишній `wireframes/drawer.css`) | [concept/logo-mock.css](./concept/logo-mock.css) |
| Знак (SVG для сайту, PNG для іконки телефона, квадратний для вкладки браузера) | [design-system/logo.svg](./design-system/logo.svg) · [logo.png](./design-system/logo.png) · [logo-square.png](./design-system/logo-square.png) |
| Іконки сайтів для тестових карток | [wireframes/favicons/](./wireframes/favicons/) |
| Вайрфрейм «Моя Шухляда» (головний) і стани — у напрямі «Закладки» | [drawer.html](./wireframes/drawer.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/wireframes/drawer.html) |
| Вайрфрейм «Пошук» (контрастний) і стани — у напрямі «Закладки»; попередження для тегу без посилань | [search.html](./wireframes/search.html) · [search-empty.html#vydalyty-teh](./wireframes/search-empty.html#vydalyty-teh) · [на сайті](https://olenakras95.github.io/shukhliada-app/wireframes/search.html) |
| Вайрфрейм «Посилання» і стани — у напрямі «Закладки»; дані сторінки підтягуються | [link.html](./wireframes/link.html) · [link-loading.html#pidtiahuietsia](./wireframes/link-loading.html#pidtiahuietsia) · [на сайті](https://olenakras95.github.io/shukhliada-app/wireframes/link.html) |
| Вайрфрейм «Акаунт» і стани — у напрямі «Закладки»; «назавжди» для порожньої Шухляди | [account.html](./wireframes/account.html) · [account-empty.html#nazavzhdy](./wireframes/account-empty.html#nazavzhdy) · [на сайті](https://olenakras95.github.io/shukhliada-app/wireframes/account.html) |
| Вайрфрейм «Вхід» і стани — у напрямі «Закладки» | [login.html](./wireframes/login.html) · [на сайті](https://olenakras95.github.io/shukhliada-app/wireframes/login.html) |
| Навігатор: дерево сторінок | [_nav/tree.js](./_nav/tree.js) |
| Навігатор: скрипт і стилі | [_nav/nav.js](./_nav/nav.js) · [_nav/nav.css](./_nav/nav.css) |
