# T009 — Шаблоны Eleventy

## Инвентаризация и миграция

До изменений в src/_includes находились девять файлов.

```text
src/_includes/
  base.njk  vibe.njk  portfolio.njk  journey.njk
  header.njk  footer.njk  links.njk  consent.njk  article-card.njk
```

portfolio.njk выбирал каталог, материал или путь по id и kind. Включённый journey.njk
повторно выбирал между оглавлением и главой. Общими для обоих представлений пути
были номер, период, опыт и эпиграф. В остальных шаблонах переключения страниц не было.

Итоговое дерево одновременно перечисляет созданные и перенесённые файлы.

```text
src/_includes/
  layouts/
    base.njk  vibe.njk
    article-list.njk  article.njk
    project-list.njk  project.njk
    journey.njk  journey-chapter.njk
  components/
    header.njk  footer.njk  links.njk  consent.njk
    article-card.njk  project-card.njk  journey-card.njk  journey-details.njk
```

Удалены прежние portfolio.njk и journey.njk. Остальные семь файлов перенесены
с сохранением имён. Обновлены пути в base, vibe и footer. Новые файлы — шесть
предметных layouts и три компонента project-card, journey-card, journey-details.
Самостоятельные src/biography.njk, src/robots.njk и src/sitemap.njk остались
на месте. Они формируют экспорт Markdown, правила обхода и карту сайта.

## Ответственность и входные данные

- base задаёт HTML, SEO, JSON-LD, ресурсы, аналитику и общие фрагменты.
  Семь шаблонов страниц наследуют его через layout Eleventy.
- vibe сохраняет интерактивную главную и оба английских адреса.
- article-list и project-list выводят соответствующий каталог через listing.
- article отображает дату, теги, обложку и Markdown.
- project отображает дату, статус, стек, ссылки и Markdown.
- journey формирует оглавление с карточками, копированием и скачиванием.
- journey-chapter выводит главу, связанные материалы и переходы. Фильтр
  chapterPage(items, lang, id) использует chapters и возвращает current,
  previous и next. На границах отсутствующий сосед не выводится.

Макросы articleCard(item) и projectCard(item) получают элемент коллекции Eleventy.
journeyCard(entry, words), facts(entry, words) и lessons(entry, words) получают
подготовленную главу с языком и локализованные строки. Последние два макроса
из journey-details используются и карточкой, и страницей главы.

Общие include используют контекст оболочки. Для header нужны ui, v, id, kind,
journey и lang. Footer использует v и подключает links с versions, languages,
lang и ui. Consent получает ui и lang.

## Остальные файлы

- В каждом из src/en, src/ru, src/zh изменено только поле layout в index.md и
  во всех Markdown-файлах articles, projects и path, включая их index.md.
  Всего 42 файла. Каскад eleventyComputed и маршрутизация сохранены.
- scripts/journey.ts и eleventy.config.js реализуют и регистрируют фильтр.
  scripts/new.ts назначает layout, scripts/check.ts проверяет соответствие типу.
  tests/content.test.ts проверяет назначение для шести созданных переводов.
- Обновлены docs/architecture/ARCHITECTURE.md, docs/standards/CONTENT_STANDARDS.md
  и docs/standards/FRONTEND_STANDARDS.md. Добавлен этот отчёт.

## Проверки до и после

- Успешны npm run check (оба typecheck, ESLint, Stylelint, Prettier, проверка
  контента), npm run build, npm run verify и npm test. Проверены 43 страницы.
  Изолированный тест Node с генерацией проектов и статей и tests/article.md
  прошёл, как и 19 сценариев Playwright. Тестовые материалы удалены с фикстурой.
  Песочница блокировала дочерние процессы и Chromium, поэтому тесты выполнялись вне неё.
- Списки путей production-сборок совпали. Cheerio подтвердил совпадение HTML
  всех страниц после удаления пробельных узлов с переносами строк вне pre, code,
  textarea, script и style. Остальные файлы, включая три экспорта и sitemap,
  совпали побайтно. Промежуточное сравнение выявило замену упоминаний старого
  шаблона в статье emerging-architecture. Текст всех переводов восстановлен.
- Временный сценарий Playwright открывал изолированные копии сборок с production
  prefix и блокировал внешние запросы. Полноразмерные снимки Chromium при ширине
  390 и 1440 px, reduced motion, после загрузки изображений и шрифтов покрыли
  все языки и типы страниц. Сразу совпала 81 из 86 пар PNG. Пять расхождений
  на главных связаны с перемешиванием цитат в client/main.ts. При повторной съёмке
  всех четырёх главных с одинаковым Math.random в браузере совпали все восемь пар.
  Итог — 78 пар внутренних страниц и 8 пар главных совпали побайтно.
  Снимки и списки URL оставлены во временном каталоге /tmp/t009.

## Ограничения

Prettier --file-info для .njk возвращает inferredParser: null. В ESLint отсутствует
парсер Nunjucks, Stylelint проверяет SCSS. Отступы проверены вручную. Для линтинга
и форматирования стоит отдельно испытать djLint с профилем Nunjucks и сравнить
результат рендеринга. Зависимости не добавлялись. Другие браузеры и GitHub Actions
не запускались. Коммит и push не выполнялись.
