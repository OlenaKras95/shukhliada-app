// Контраст пар з design-system/tokens.css за WCAG 2.1.
// Запуск з кореня репо: node design-system/contrast.mjs
// Друкує таблицю Markdown — її копія в DESIGN.md, «Напрями і вибір».
// З --write ще й пише таблицю на сторінку концепту concept.html, між позначками contrast:start і contrast:end.
import { readFileSync, writeFileSync } from 'node:fs';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');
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
// Зерно паперу на столі (--texture-desk): колір шуму #241F1A, прозорість 0–11,5 % (.18 × 1 − .065).
// Найгірший випадок для тексту на столі — найтемніша точка зерна поверх --color-bg.
const GRAIN = { color: '#241F1A', maxAlpha: 0.115 };
const blend = (top, base, a) => '#' + [1, 3, 5].map(i => Math.round(parseInt(top.slice(i, i + 2), 16) * a + parseInt(base.slice(i, i + 2), 16) * (1 - a)).toString(16).padStart(2, '0')).join('').toUpperCase();
const hex = name => {
  if (name === 'desk-grain-darkest') return blend(GRAIN.color, hex('color-bg'), GRAIN.maxAlpha);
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
  ['color-text', 'color-bg', 'Текст на столі', TEXT],
  ['color-text', 'color-surface', 'Текст на картці', TEXT],
  ['color-text-muted', 'color-bg', 'Другорядний текст на столі', TEXT],
  ['color-text-muted', 'color-surface', 'Сайт, дата, підказка на картці', TEXT],
  ['color-text', 'desk-grain-darkest', 'Текст на столі — над найтемнішою точкою зерна', TEXT],
  ['color-text-muted', 'desk-grain-darkest', 'Другорядний текст — над найтемнішою точкою зерна', TEXT],
  ['chart-label', 'desk-grain-darkest', 'Підписи під зрізом — над найтемнішою точкою зерна', TEXT],
  ['color-text-muted', 'color-surface-muted', 'Підпис на світлій пігулці, клавіша', TEXT],
  ['color-text', 'color-surface-muted', 'Дата події на картці, текст клавіші', TEXT],
  ['color-text', 'color-tag-bg', 'Тег — пігулка на картці й у сайдбарі', TEXT],
  ['color-text', 'color-border', 'Тег під курсором', TEXT],
  ['tone-progress-fg', 'tone-progress-bg', 'Підпис стану на картці: «Зберігаємо…», «Скасовуємо…»', TEXT],
  ['color-text-muted', 'color-surface', 'Іконка «⋯» на картці', UI],
  ['color-on-accent', 'color-accent', 'Головна кнопка — чорнило', TEXT],
  ['color-text', 'color-accent-soft', '«щойно» на маркері', TEXT],
  ['status-search-filter-on-fg', 'status-search-filter-on-bg', 'Увімкнений фільтр у «Пошуку» — біла плашка', TEXT],
  ['color-accent', 'color-surface', 'Головна дія й фокус — чорнило на аркуші', TEXT],
  ['color-accent-edge', 'color-bg', 'Край аркушів під головною кнопкою', UI],
  ['tone-progress-fg', 'tone-progress-bg', 'Триває: «Зберігаємо…», «Беремо назву…», «готується»', TEXT],
  ['tone-progress-fg', 'color-surface', 'Триває — на картці', TEXT],
  ['tone-success-fg', 'tone-success-bg', 'Вдалося: «Збережено в Шухляді», «Архів завантажено»', TEXT],
  ['tone-success-fg', 'color-surface', 'Вдалося — на картці', TEXT],
  ['tone-error-fg', 'tone-error-bg', 'Не вдалося: бейдж', TEXT],
  ['tone-error-fg', 'color-surface', 'Не вдалося: заголовок повідомлення на картці', TEXT],
  ['tone-neutral-fg', 'tone-neutral-bg', 'Спокійні стани: вгадана, лише домен, порожня', TEXT],
  ['tone-marker-fg', 'tone-marker-bg', '«Вже переглянуто»', TEXT],
  ['color-text', 'tone-marker-bg', '«Змінено щойно, було «Інше»»', TEXT],
  ['chart-label', 'color-bg', 'Підписи під зрізом', TEXT],
  ['chart-label', 'color-surface', 'Підписи під зрізом на картці', TEXT],
  ['color-border-field', 'color-surface', 'Межа поля вставки', UI],
  ['color-border-field', 'color-bg', 'Межа поля вставки — на столі', UI],
  ['color-border-strong', 'color-surface', 'Межа кнопки, вибраного фільтра й поля пошуку у фокусі', UI],
  ['color-text-muted', 'color-surface', 'Межа фільтра «Пошуку» й поля пошуку', UI],
  ['color-text-muted', 'color-tag-bg', '«#» перед тегом на пігулці', TEXT],
  ['color-on-danger', 'color-danger', 'Небезпечна дія: «Видалити назавжди»', TEXT],
  ['color-danger-edge', 'color-bg', 'Край аркушів під кнопкою небезпечної дії', UI],
  ['color-surface', 'color-text', 'Підпис прапорця зрізу під курсором', TEXT],
  ['status-search-filter-off-fg', 'status-search-filter-off-bg', 'Фільтр «Пошуку» без вибору — світла пігулка', TEXT],
  ['color-text-muted', 'status-search-filter-off-bg', 'Межа фільтра без вибору', UI],
  ['status-search-similar-fg', 'status-search-similar-bg', 'Бейдж «що саме схоже» в «Пошуку»', TEXT],
  ['color-focus', 'color-bg', 'Рамка фокусу на столі', UI],
  ['color-focus', 'color-surface', 'Рамка фокусу на картці', UI],
  ['tone-error-border', 'color-surface', 'Межа повідомлення про помилку', UI],
  ['chart-spine', 'color-bg', 'Корінець зрізу', UI],
  ['color-cat-films', 'color-surface', 'Прапорець «Фільми й серіали»', UI],
  ['color-cat-places', 'color-surface', 'Прапорець «Місця»', UI],
  ['color-cat-articles', 'color-surface', 'Прапорець «Статті й ресурси»', UI],
  ['color-cat-docs', 'color-surface', 'Прапорець «Документи»', UI],
  ['color-cat-events', 'color-surface', 'Прапорець «Події»', UI],
  ['color-cat-courses', 'color-surface', 'Прапорець «Курси»', UI],
  ['color-cat-shop', 'color-surface', 'Прапорець «Покупки»', UI],
  ['color-cat-other', 'color-surface', 'Прапорець «Інше»', UI],
  ['color-cat-courses', 'color-bg', 'Найслабший прапорець — «Курси» на столі', UI],
  ['status-link-saving-fg', 'color-bg', 'Статус процесу на столі: «Готуємо архів…», «Завантажуємо Шухляду…»', TEXT],
  ['status-link-saving-fg', 'color-surface', 'Статус процесу на аркуші', TEXT],
  ['status-link-saved-fg', 'color-bg', 'Позначка «зроблено» на столі: «Архів уже забрано»', TEXT],
  ['status-link-saved-fg', 'color-surface', 'Позначка «зроблено» й «Збережено» на аркуші', TEXT],
  ['color-border-field', 'color-surface', 'Доріжка вимкненого перемикача «Вже переглянуто»', UI],
  ['color-surface', 'color-accent', 'Повзунок увімкненого перемикача', UI],
];

const fmt = n => n.toFixed(2).replace('.', ',');
const rows = PAIRS.map(([fg, bg, where, min]) => {
  const r = ratio(hex(fg), hex(bg));
  return { fg, bg, where, min, r, ok: r >= min };
});
console.log('| Де | Колір тексту чи позначки | Колір тла | Коефіцієнт | Поріг | Проходить |');
console.log('|---|---|---|---|---|---|');
for (const x of rows) {
  const bgName = x.bg === 'desk-grain-darkest' ? '`--color-bg` + зерно' : `\`--${x.bg}\``;
  console.log(`| ${x.where} | \`--${x.fg}\` ${hex(x.fg)} | ${bgName} ${hex(x.bg)} | ${fmt(x.r)}:1 | ${x.min === TEXT ? '4,5:1 текст' : '3:1 графіка'} | ${x.ok ? 'так' : '**ні**'} |`);
}
if (process.argv.includes('--write')) {
  const page = new URL('../concept.html', import.meta.url);
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const NL = '\n';
  const body = rows.map(x => `<tr><td>${esc(x.where)}</td><td><code>--${x.fg}</code> ${hex(x.fg)}</td><td>${x.bg === 'desk-grain-darkest' ? '<code>--color-bg</code> + зерно' : `<code>--${x.bg}</code>`} ${hex(x.bg)}</td><td class="cpt-num">${fmt(x.r)}:1</td><td class="cpt-num">${x.min === TEXT ? '4,5:1 текст' : '3:1 графіка'}</td><td>${x.ok ? 'проходить' : '<b>не проходить</b>'}</td></tr>`).join(NL);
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
