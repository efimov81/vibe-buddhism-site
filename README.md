# ROGA & KOPYTA AI

Статический сайт на Eleventy. [Главная](https://efimov81.github.io/vibe-buddhism-site/ru/)
открывает интерактивный Vibe Buddhism. [История проекта](https://efimov81.github.io/vibe-buddhism-site/ru/projects/vibe-buddhism/)
описывает его разработку и архитектуру. Ссылки указывают целевые адреса после публикации.

## Запуск

Нужны Node.js 24 и npm. Из корня репозитория выполните

```sh
npm ci
npx playwright install chromium
npm run dev
```

Сайт откроется по адресу http://localhost:8080/ с автоматическим обновлением.
Главная на английском доступна по `/` и `/en/`, на русском по `/ru/`, на китайском по `/zh/`.
Исходники стилей находятся в `src/styles/`. Изменения SCSS автоматически подхватывает Eleventy.
См. [стандарт стилей](docs/standards/STYLES.md).

Разделы доступны в шапке, переводы — в подвале. Логотип ведёт на главную текущего языка.

## Новый материал

```sh
npm run new:project -- example-project
npm run new:article -- example-article
```

Каждая команда создаёт три Markdown-черновика в соответствующих каталогах
`src/{en,ru,zh}/{projects,articles}/`. Заполните YAML и текст после второго разделителя
`---`. Положите иллюстрацию в `src/assets/`, задайте путь от `/assets/`. Для публикации
конкретного перевода задайте `draft: false`. Черновики скрыты и в dev. Чтобы добавить перевод
существующей публикации, скопируйте Markdown в нужный языковой каталог, сохраните
`id` и `kind`, измените `lang`, переведите текст и SEO. Допустимо изменить `slug`.
Подробнее в [правилах контента](docs/standards/CONTENT_STANDARDS.md).

## Проверка и сборка

Остановите dev перед сборкой, обе команды используют `_site/`.

```sh
npm run format
npm run typecheck
npm run lint
npm run check
npm run build
npm run verify
npm test
npm run preview
```

`check` запускает строгую проверку TypeScript для браузера и Node.js, ESLint, Stylelint, Prettier в режиме проверки и валидацию контента.
`build` пересоздаёт `_site/`, компилирует клиентский TypeScript и SCSS и генерирует HTML, `verify` проверяет production HTML и XML.
`npm test` использует собранный сайт и запускает preview на порту 8081.
Для ручной проверки откройте http://localhost:8081/vibe-buddhism-site/.
Dev-сборку можно проверить командой `node scripts/verify.ts` при работающем dev.
Команды сборки и проверок рассчитаны на Linux или WSL.

## GitHub Pages

Владелец один раз выбирает **Repository → Settings → Pages → Build and deployment → Source → GitHub Actions**.
После push в `main` или ручного запуска **Actions → Deploy Pages → Run workflow**
GitHub собирает и тестирует сайт, затем публикует артефакт `_site/`.
Проверьте успешный deploy и [главную](https://efimov81.github.io/vibe-buddhism-site/).
Для смены адреса измените `site.ts`. ChatGPT Sites не синхронизируется.

## Скриншоты проектов

Храните скриншоты в `src/assets/project-galleries/` с именем проекта и номером,
например `devboard-1.png`. В `gallery` метаданных нужного проекта добавьте путь,
исходные размеры, локализованные `alt` и `caption`. Изображения общие для переводов;
галерея появится автоматически без изменений компонента.

См. [архитектуру](docs/architecture/ARCHITECTURE.md) и [отчёт T001](docs/tasks/reports/T001-report.md).

## Путь мастера

Раздел доступен по `/ru/path/`, `/en/path/` и `/zh/path/`. Для замены временных
периодов достаточно изменить [timeline.json](src/_data/timeline.json).
[Редактирование глав и экспорт](docs/standards/CONTENT_STANDARDS.md#путь-мастера).
