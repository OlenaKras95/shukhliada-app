# Макети напрямів від іншого генератора

Під кожним напрямом на [directions.html](../directions.html) — той самий головний екран «Моя Шухляда», намальований gpt-image (`gpt-image-2`, 1536×1024, якість high, WebP). Це картинка, а не код: перевірка, чи опис напряму відтворює й інший генератор. Що він зробив інакше — у підписі під макетом. Згенеровано 2026-12-16.

| Файл | Напрям |
|---|---|
| `smalta.webp` | Смальта |
| `zakladky.webp` | Закладки (на день вибору: неонові прапорці, жовтий маркер) |
| `linii.webp` | Лінії |

## Промпт екрана

Однаковий для всіх трьох; після нього — опис стилю напряму.

```text
A realistic, high-fidelity UI design screenshot of a desktop web app (light theme), flat front view, no device frame, no browser chrome, no people.
Product: "Шухляда" — a personal archive of saved links. All interface text is in Ukrainian, spelled exactly as given.
Layout: a header across the top with the product name «Шухляда» on the left and a wide search field «Шукай — знайдемо й з одруківкою» with a small key hint «Ctrl+K». Below it, a left sidebar: item «Моя Шухляда» (current), a group «Категорії» with counts — Фільми й серіали 12, Місця 7, Статті й ресурси 13, Документи 4, Події 3, Курси 5, Покупки 2, Інше 2 — then a group «Теги» with #дизайн, #карпати, #київ, and «Акаунт» at the bottom.
Main area: page title «Моя Шухляда» with a small count «48»; a paste field labeled «Встав посилання — і воно вже в Шухляді»; a block that shows all 48 links by category (see style); then the section «Нещодавно додане» with four link cards. Each card: a small site icon, the link title, a meta line «category · site · date», tags. Cards have NO preview images or thumbnails.
Cards: «Interstellar (2014) — IMDb» · Фільми й серіали · imdb.com · додано сьогодні · #на вихідні; «Рюкзак туристичний 40 л» · Покупки · rozetka.com.ua · додано сьогодні · #карпати; «Поїздка в Карпати — план» · Документи · docs.google.com · додано вчора · #карпати; «Музей Ханенків — Google Карти» · Місця · google.com/maps · додано вчора · #київ.
Every category always has its own colour, used consistently in the sidebar, the overview block and on the cards.
```

## Опис стилю

Взято з рядків «Напрям», «Палітра» й «Шрифти» сторінки напрямів.

### smalta

```text
Visual style «Смальта»: the archive as a mosaic panel of Kyiv modernism (1960–80s facade mosaics of glass smalt). Background: light lime plaster #ECEDE8; cards white #FFFFFF; text #1B2321, secondary #55625D. The main content shell is a whole field of emerald smalt #0E4A42; the primary action is ochre #E2A93B. Category colours are saturated stones: films #B3324A, places #2E7D52, articles #2B4CB3, documents #7A5230, events #6E3E9E, courses #2479AE, shopping #C2412A, other #66747A. The overview block is a mosaic panel of 48 small smalt tiles, one per link, coloured by category. Shapes: little stones with slightly uneven rounded corners, never a perfect circle or square. Fonts: a wide geometric grotesque (like Unbounded) for headings and big numbers, a calm grotesque (like Manrope) for text, tabular figures.
```

### zakladky

```text
Visual style «Закладки»: the app as a book with paper bookmark flags sticking out of its page edge. Everything is clean white paper and warm black ink; colour exists only on the category flags and the primary action. Background: desk #F4F4F1; cards are white paper #FFFFFF; text warm ink #23211D, secondary #5E5B55; no coloured shell. Primary action: yellow marker #FFD60A. Category flags are fluorescent: films #FF4D8D, places #2ECF9B, articles #26B5E8, documents #8C6CFF, events #FF8A1F, courses #A3D62A, shopping #4D7CFF, other #B8B5AE. Each card has a small coloured flag sticking out of its right edge. The overview block is the edge of a book: 48 thin flags in a row, one per link, coloured by category. Shapes: straight paper rectangles with barely rounded corners; a flag is straight on one side and rounded on the other. Fonts: a bookish serif (like Literata) for link titles and headings, a plain grotesque (like Golos Text) for the interface, tabular figures.
```

### linii

```text
Visual style «Лінії»: the app as a Kyiv metro map and city wayfinding. White background #F6F6F3, cards #FFFFFF, text #1A1D21, secondary #5B616A. Thick coloured lines and station circles; dark navy signs #1F2B4D with white letters for the shell and the primary action. Category = metro line, each link = a station on it, «Нещодавно додане» = a route from «щойно» downwards. Category colours: films #D7263D, places #17873F, articles #1F6FD1, documents #8C5A2B, events #B86200, courses #7B4FC9, shopping #0B8592, other #6F777F. The overview block draws the 8 categories as metro lines with station dots, length by count. Shapes: pills and circles — buttons, chips, stations; almost no square corners. Fonts: a condensed wayfinding grotesque (like Fira Sans Condensed) for headings, a normal grotesque (like Fira Sans) for text, tabular figures.
```
