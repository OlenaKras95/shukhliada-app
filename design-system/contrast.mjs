// Контраст пар з design-system/tokens.css за WCAG 2.1.
// Запуск з кореня репо: node design-system/contrast.mjs
// Друкує таблицю Markdown — її копія в DESIGN.md, «Напрями і вибір».
// З --write ще й пише таблицю на сторінку концепту concept.html, між позначками contrast:start і contrast:end.
import { readFileSync, writeFileSync } from 'node:fs';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); // коментарі не читаємо: у них трапляються імена токенів
const raw = {};
for (const m of css.matchAll(/--([\w-]+):\s*([^;]+);/g)) raw[m[1]] = m[2].trim();
const resolve = (name, seen = new Set()) => {
  if (seen.has(name)) throw new Error(`цикл у --${name}`);
  seen.add(name);
  const v = raw[name];
  if (v === undefined) throw new Error(`немає --${name}`);
  const ref = v.match(/^var\(--([\w-]+)\)$/);
  return ref ? resolve(ref[1], seen) : v;
};
// Зерно паперу на столі (--texture-grain): колір шуму #241F1A, прозорість 0–11,5 % (.18 × 1 − .065).
// Найгірший випадок для тексту на столі — найтемніша точка зерна поверх --color-page-bg.
const GRAIN = { color: '#241F1A', maxAlpha: 0.115 };
const blend = (top, base, a) => '#' + [1, 3, 5].map(i => Math.round(parseInt(top.slice(i, i + 2), 16) * a + parseInt(base.slice(i, i + 2), 16) * (1 - a)).toString(16).padStart(2, '0')).join('').toUpperCase();
const hex = name => {
  if (name === 'desk-grain-darkest') return blend(GRAIN.color, hex('color-page-bg'), GRAIN.maxAlpha);
  const v = resolve(name);
  if (!/^#[0-9a-f]{6}$/i.test(v)) throw new Error(`--${name}: не hex (${v})`);
  return v.toUpperCase();
};
const lum = h => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

// [передній план, тло, де трапляється, поріг]: 4.5 — текст (AA), 3 — значуща графіка й межі (1.4.11)
const TEXT = 4.5, UI = 3;
const PAIRS = [
  ['color-text', 'color-page-bg', 'Текст на столі', TEXT],
  ['color-text', 'color-card-bg', 'Текст на картці', TEXT],
  ['color-text-muted', 'color-page-bg', 'Другорядний текст на столі', TEXT],
  ['color-text-muted', 'color-card-bg', 'Сайт, дата, підказка на картці', TEXT],
  ['color-text', 'desk-grain-darkest', 'Текст на столі — над найтемнішою точкою зерна', TEXT],
  ['color-text-muted', 'desk-grain-darkest', 'Другорядний текст — над найтемнішою точкою зерна', TEXT],
  ['color-text-muted', 'desk-grain-darkest', 'Підписи під зрізом — над найтемнішою точкою зерна', TEXT],
  ['color-text-muted', 'color-muted-bg', 'Підпис на світлій пігулці, клавіша', TEXT],
  ['color-text', 'color-muted-bg', 'Дата події на картці, текст клавіші', TEXT],
  ['color-text', 'color-tag-bg', 'Тег — пігулка на картці й у сайдбарі', TEXT],
  ['color-text', 'color-tag-bg-hover', 'Тег під курсором', TEXT],
  ['color-progress', 'color-progress-bg', 'Підпис стану на картці: «Зберігаємо…», «Скасовуємо…»', TEXT],
  ['color-icon', 'color-card-bg', 'Значок «⋯», «×» на картці', UI],
  ['color-on-action', 'color-action', 'Головна кнопка — чорнило', TEXT],
  ['color-text', 'color-marker-bg', '«щойно» на маркері', TEXT],
  ['color-text', 'color-active-bg', 'Активний стан: вибраний фільтр, поточний розділ — біла плашка', TEXT],
  ['color-action', 'color-card-bg', 'Головна дія й фокус — чорнило на аркуші', TEXT],
  ['color-action-edge', 'color-page-bg', 'Край аркушів під головною кнопкою', UI],
  ['color-progress', 'color-progress-bg', 'Триває: «Зберігаємо…», «Беремо назву…», «готується»', TEXT],
  ['color-progress', 'color-card-bg', 'Триває — на картці', TEXT],
  ['color-success', 'color-success-bg', 'Вдалося: «Збережено в Шухляді», «Архів завантажено»', TEXT],
  ['color-success', 'color-card-bg', 'Вдалося — на картці', TEXT],
  ['color-error', 'color-error-bg', 'Не вдалося: бейдж', TEXT],
  ['color-error', 'color-card-bg', 'Не вдалося: заголовок повідомлення на картці', TEXT],
  ['color-neutral', 'color-neutral-bg', 'Спокійні стани: вгадана, лише домен, порожня', TEXT],
  ['color-marker', 'color-marker-bg', '«Вже переглянуто»', TEXT],
  ['color-text', 'color-marker-bg', '«Змінено щойно, було «Інше»»', TEXT],
  ['color-text-muted', 'color-page-bg', 'Підписи під зрізом', TEXT],
  ['color-text-muted', 'color-card-bg', 'Підписи під зрізом на картці', TEXT],
  ['color-border-field', 'color-card-bg', 'Межа поля вставки', UI],
  ['color-border-field', 'color-page-bg', 'Межа поля вставки — на столі', UI],
  ['color-border-strong', 'color-card-bg', 'Межа кнопки, вибраного й будь-якого поля у фокусі', UI],
  ['color-border-input', 'color-field-bg', 'Межа поля пошуку, текстового поля й фільтра', UI],
  ['color-text-muted', 'color-tag-bg', '«#» перед тегом на пігулці', TEXT],
  ['color-text-muted', 'color-field-quiet-bg', 'Підказка в полі пошуку шапки на телефоні', TEXT],
  ['color-text', 'color-field-quiet-bg', 'Запит у полі пошуку шапки на телефоні', TEXT],
  ['color-on-danger', 'color-danger', 'Небезпечна дія: «Видалити назавжди»', TEXT],
  ['color-danger-edge', 'color-page-bg', 'Край аркушів під кнопкою небезпечної дії', UI],
  ['color-tooltip-text', 'color-tooltip-bg', 'Підпис прапорця зрізу під курсором', TEXT],
  ['color-text', 'color-muted-bg', 'Фільтр «Пошуку» без вибору — світла пігулка', TEXT],
  ['color-border-input', 'color-muted-bg', 'Межа фільтра без вибору', UI],
  ['color-neutral', 'color-neutral-bg', 'Бейдж «що саме схоже» в «Пошуку»', TEXT],
  ['color-focus', 'color-page-bg', 'Рамка фокусу на столі', UI],
  ['color-focus', 'color-card-bg', 'Рамка фокусу на картці', UI],
  ['color-error-border', 'color-card-bg', 'Межа повідомлення про помилку', UI],
  ['color-border-strong', 'color-page-bg', 'Корінець зрізу', UI],
  ['color-cat-films', 'color-card-bg', 'Прапорець «Фільми й серіали»', UI],
  ['color-cat-places', 'color-card-bg', 'Прапорець «Місця»', UI],
  ['color-cat-articles', 'color-card-bg', 'Прапорець «Статті й ресурси»', UI],
  ['color-cat-docs', 'color-card-bg', 'Прапорець «Документи»', UI],
  ['color-cat-events', 'color-card-bg', 'Прапорець «Події»', UI],
  ['color-cat-courses', 'color-card-bg', 'Прапорець «Курси»', UI],
  ['color-cat-shop', 'color-card-bg', 'Прапорець «Покупки»', UI],
  ['color-cat-other', 'color-card-bg', 'Прапорець «Інше»', UI],
  ['color-cat-courses', 'color-page-bg', 'Найслабший прапорець — «Курси» на столі', UI],
  ['color-progress', 'color-page-bg', 'Статус процесу на столі: «Готуємо архів…», «Завантажуємо Шухляду…»', TEXT],
  ['color-progress', 'color-card-bg', 'Статус процесу на аркуші, «Видаляємо…»', TEXT],
  ['color-success', 'color-page-bg', 'Позначка «зроблено» на столі: «Архів уже забрано»', TEXT],
  ['color-success', 'color-card-bg', 'Позначка «зроблено» й «Збережено» на аркуші', TEXT],
  ['color-control-off', 'color-card-bg', 'Доріжка вимкненого перемикача «Вже переглянуто»', UI],
  ['color-card-bg', 'color-control-on', 'Повзунок увімкненого перемикача', UI],
  ['color-link', 'color-card-bg', 'Посилання й посилання-дії: «Закрити», «Скасувати»', TEXT],
  ['color-link-underline', 'color-card-bg', 'Підкреслення посилання в спокої', UI],
];

const fmt = n => n.toFixed(2).replace('.', ',');
const rows = PAIRS.map(([fg, bg, where, min]) => {
  const r = ratio(hex(fg), hex(bg));
  return { fg, bg, where, min, r, ok: r >= min };
});
console.log('| Де | Колір тексту чи позначки | Колір тла | Коефіцієнт | Поріг | Проходить |');
console.log('|---|---|---|---|---|---|');
for (const x of rows) {
  const bgName = x.bg === 'desk-grain-darkest' ? '`--color-page-bg` + зерно' : `\`--${x.bg}\``;
  console.log(`| ${x.where} | \`--${x.fg}\` ${hex(x.fg)} | ${bgName} ${hex(x.bg)} | ${fmt(x.r)}:1 | ${x.min === TEXT ? '4,5:1 текст' : '3:1 графіка'} | ${x.ok ? 'так' : '**ні**'} |`);
}
if (process.argv.includes('--write')) {
  const page = new URL('../concept.html', import.meta.url);
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const NL = '\n';
  const body = rows.map(x => `<tr><td>${esc(x.where)}</td><td><code>--${x.fg}</code> ${hex(x.fg)}</td><td>${x.bg === 'desk-grain-darkest' ? '<code>--color-page-bg</code> + зерно' : `<code>--${x.bg}</code>`} ${hex(x.bg)}</td><td class="cpt-num">${fmt(x.r)}:1</td><td class="cpt-num">${x.min === TEXT ? '4,5:1 текст' : '3:1 графіка'}</td><td>${x.ok ? 'проходить' : '<b>не проходить</b>'}</td></tr>`).join(NL);
  const table = ['<!-- contrast:start -->',
    `<p>${rows.length} пар, не проходять: ${rows.filter(x => !x.ok).length}.</p>`,
    '<div class="cpt-scroll"><table class="cpt-table"><thead><tr><th>Де</th><th>Текст чи позначка</th><th>Тло</th><th>Контраст</th><th>Поріг</th><th>Результат</th></tr></thead><tbody>',
    body, '</tbody></table></div>', '<!-- contrast:end -->'].join(NL);
  const raw = readFileSync(page, 'utf8'); const crlf = raw.includes('\r\n'); const html = raw.replace(/\r\n/g, NL);
  const marks = /<!-- contrast:start -->[\s\S]*?<!-- contrast:end -->/;
  if (!marks.test(html)) throw new Error('concept.html: немає позначок contrast:start/end');
  const next = html.replace(marks, () => table);
  writeFileSync(page, crlf ? next.replace(/\n/g, '\r\n') : next);
  console.error('таблицю записано в concept.html');
}
const failed = rows.filter(x => !x.ok).length;
console.error(`${rows.length} пар, не проходять: ${failed}`);
process.exitCode = failed ? 1 : 0;
