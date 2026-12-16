# Ілюстрації Шухляди

Набір ілюстрацій напряму «Закладки». Згенеровано 2026-12-15 генератором OpenAI `gpt-image-2`; ключ — `OPENAI_API_KEY` у `.env` у корені репо (у git не потрапляє).

**Склад** — колонка «Ілюстрація» в [`design-system/inventory.md`](../design-system/inventory.md): одна ілюстрація на кожен стан, якому інвентар дав ілюстрацію. Бриф §6.1: 4 для порожніх станів і 8 для «не вдалося» (рішення PM 2026-12-15, 2026-12-16). На екранах вайрфреймів стоять самі картинки (`<img alt="" loading="lazy">` у `.illustration` і `.notice__illustration`).

**Правила** (урок 6, DESIGN.md):
- ілюстрація стоїть лише там, де немає даних: порожній стан і «не вдалося»;
- сюжет відповідає темі стану: що людина бачить, коли даних ще немає або щось не працює;
- головні дані продукту — числа, зріз, кількості — лишаються даними, а не картинками;
- без кліше з анти-референсів DESIGN.md: без шухляд, дерева, папок і картотек, облич, холодного «робочого» вигляду; без градієнтів; без тексту.

## Набір

| Файл | Стан | Сюжет | Колір прапорця |
|---|---|---|---|
| `drawer-empty--open-book-one-flag.png` | «Моя Шухляда» — Шухляда порожня | Розгорнута книжка з чистими сторінками, з верхнього краю визирає один прапорець: перша закладка чекає | «Фільми й серіали» |
| `search-empty-category--lone-flag.png` | «Пошук» — порожня категорія | Один прапорець категорії лежить сам, без аркуша: місце позначене, але ще порожнє | «Курси» |
| `search-empty-tag--lone-tag-pill.png` | «Пошук» — тег без посилань; те саме — у попередженні «Видалити тег» | Пігулка тегу лежить окремо, до неї нічого не прикріплено | без кольору |
| `search-empty-drawer--unflagged-stack.png` | «Пошук» — «Шукати поки нічого» (Шухляда порожня) | Акуратний стос чистих аркушів без жодного прапорця | без кольору |
| `error--sheet-slipped-from-stack.png` | «Не вдалося» — «Моя Шухляда» й «Пошук» | Один аркуш вислизнув зі стосу й лежить поруч, стос цілий: збережене на місці | «Статті й ресурси» |
| `link-error--loose-flag-beside-sheet.png` | «Не вдалося» — «Посилання»: не вдалося змінити (нотатку, категорію) | Аркуш зі своїм прапорцем, поруч — ще один прапорець, не прикріплений: зміна не стала | «Місця» |
| `link-error-load--sheet-face-down.png` | «Не вдалося» — «Посилання»: не вдалося завантажити | Аркуш лежить лицем донизу, з-під краю визирає прапорець: посилання є, його просто не вдалося показати | «Місця» |
| `link-error-delete--sheet-still-in-place.png` | «Не вдалося» — «Посилання»: не вдалося видалити | Аркуш лежить на своєму місці, поруч — порожнє місце, позначене кутиками: нічого не прибрано | «Місця» |
| `account-error--bundle-string-undone.png` | «Не вдалося» — «Акаунт»: архів не зібрано, архів не забрано | В'язка аркушів, поруч — розв'язана нитка: архів не зібрано, аркуші цілі | «Документи» |
| `account-error-signout--one-book-still-open.png` | «Не вдалося» — «Акаунт»: не вдалося вийти на всіх пристроях (і без мережі) | Три книжки: дві закриті, третя ще розгорнута — один вхід ще відкритий | «Документи» |
| `account-error-delete--stack-untouched.png` | «Не вдалося» — «Акаунт»: не вдалося видалити акаунт | Невисокий стос окремих аркушів із двома прапорцями — усе на місці, нічого не забрано | «Документи» |
| `login-error--book-held-shut.png` | «Не вдалося» — «Вхід» | Закрита книжка, перехоплена стрічкою, з неї визирає прапорець: поки не відкрилася, усе всередині ціле | «Покупки» |

Назва файлу — `стан--сюжет.png`. Порожні стани — 1536×1024 (рамка широка), «не вдалося» — 1024×1024 (рамка поруч з повідомленням вузька). Друга редакція (audit 2026-12-16): усі предмети — в одній проєкції (легкий ракурс три чверті згори, видно товщину паперу) й одному масштабі (група займає приблизно половину ширини полотна); окремі сюжети для кожної дії «Посилання» й «Акаунта»; порожня категорія — прапорець без аркуша, щоб не плутати з помилкою «Посилання».

## Промпт стилю

Однаковий для всіх ілюстрацій — додавай його першим, а після нього `Scene: …` з сюжетом. Колір прапорця — з `design-system/tokens.css`, роль `--color-cat-*`: прапорець має той самий колір, що й категорія на екрані.

```text
Minimal editorial line illustration for a calm, warm personal bookmarks app. Drawn with one thin, even, warm near-black ink line (#23211D), like a fine pen on paper, the same stroke weight everywhere. Objects are filled with flat plain white paper (#FFFFFF) only; the single exception is a small paper flag when the scene names its color, filled flat with exactly that color. Background: plain, solid, perfectly uniform white (#FFFFFF) — no pattern, no checkerboard, no grid, no paper texture, no floor, no table edge, no drop shadows. One and the same projection for every object: a gentle three-quarter view from slightly above, so paper sheets and books show a thin visible edge of thickness, never a flat outline. One quiet object group in the center that fills about half of the canvas width, with generous empty space around it. Strictly no gradients, no shading, no hatching, no textures, no text, no letters, no numbers, no logos, no faces, no people, no hands, no drawers, no furniture, no wood, no folders, no filing cabinets, no boxes, no envelopes, no UI elements, no icons.
```

## Сюжети (`Scene: …`)

```text
drawer-empty--open-book-one-flag (1536x1024):
An open book lying flat, both pages completely blank. From the top edge of the pages one single small paper bookmark flag sticks out, filled flat muted raspberry #8E2F5B, with no marks on it. The first bookmark is waiting.

search-empty-category--lone-flag (1536x1024):
One single small paper bookmark flag, filled flat muted mustard #B58414, lying on its own. There is no sheet, no book and nothing else attached to it: the place for this category is marked, but nothing is there yet.

search-empty-tag--lone-tag-pill (1536x1024):
A single rounded pill-shaped paper tag lying alone, white, with a tiny round hole near one end and a visible paper edge. Nothing is attached to it, no sheets of paper nearby.

search-empty-drawer--unflagged-stack (1536x1024):
A neat small stack of blank white paper sheets with slightly offset edges. None of the sheets has a bookmark flag. Nothing else.

error--sheet-slipped-from-stack (1024x1024):
A neat stack of white paper sheets, intact and tidy. One single sheet has slipped off the stack and lies beside it at a slight angle; a small paper flag filled flat muted blue #2F5F9E sticks out from that slipped sheet. Everything is safe, nothing is torn.

link-error--loose-flag-beside-sheet (1024x1024):
A single sheet of white paper, its own small paper flag still firmly in place at its edge, filled flat muted green #6E8F3E. Beside the sheet lies one more small loose paper flag of the same green, not attached to anything, as if a change was not applied. The sheet is intact and unchanged.

link-error-load--sheet-face-down (1024x1024):
A single sheet of white paper lying face down, turned over, so its front cannot be seen; its small paper flag, filled flat muted green #6E8F3E, still peeks out from under one edge. The sheet is there and whole, it just cannot be shown right now.

link-error-delete--sheet-still-in-place (1024x1024):
A single sheet of white paper with its small paper flag, filled flat muted green #6E8F3E, still lying exactly in its place. Next to it, an empty spot marked only by four tiny corner marks shows where it would have gone, and that spot stays empty. Nothing was removed.

account-error--bundle-string-undone (1024x1024):
A neat bundle of white paper sheets, squared and tidy, with a thin string lying loose and untied beside it, as if the bundle was about to be tied up but was not. One small paper flag filled flat muted lavender #8F7BD0 sticks out from the middle of the bundle. Every sheet is in place, nothing is scattered or torn.

account-error-signout--one-book-still-open (1024x1024):
Three small books lying side by side. Two of them are closed; the third one still lies open, its pages blank, with a small paper flag filled flat muted lavender #8F7BD0 peeking out. One place is still open.

account-error-delete--stack-untouched (1024x1024):
A low, neat, untouched stack of loose thin white paper sheets with slightly offset edges, clearly separate paper sheets, not a block. Two small paper bookmark flags, filled flat muted lavender #8F7BD0, peek out from between the sheets at different heights. It must not look like a cabinet, a box or drawers. Everything is still here, nothing has been taken away.

login-error--book-held-shut (1024x1024):
A closed book lying flat, held shut by one thin plain band wrapped around it. One small paper flag filled flat muted teal #1F8A87 peeks out from between the pages. The book is whole and safe, it simply stays closed for now.
```

## Параметри запиту

`POST https://api.openai.com/v1/images/generations`

```json
{ "model": "gpt-image-2", "prompt": "<промпт стилю>\n\nScene: <сюжет>", "size": "1536x1024", "quality": "medium", "background": "opaque", "output_format": "png", "n": 1 }
```

**Що вже з'ясовано:**
- `gpt-image-2` не підтримує прозоре тло (`background: "transparent"` → `invalid_value`). Тло — біле, як рамка ілюстрації в кіті.
- Слово «transparent» у промпті не пиши: модель малює шахову клітинку «прозорості» прямо на картинці. Тому в промпті — «plain, solid, perfectly uniform white».
- `gpt-image-1` більше недоступна; доступні `gpt-image-2` і новіші 2.5–2.6.

Після генерації тло доведено до чистого білого (#FFFFFF): модель дає 252–254, і на білому аркуші було видно сіруватий квадрат. Пікселі, світліші за 240 на всіх каналах, стали білими (critique 2026-12-15); файли — PNG 25–115 КБ. На етапі 3 ще стиснути (WebP чи AVIF) перед тим, як ставити в застосунок.
