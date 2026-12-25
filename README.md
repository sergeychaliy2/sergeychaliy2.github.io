# Сергей Чалый · Unity Developer

[Портфолио](https://sergeychaliy2.github.io/?theme=modern) · [Классическое оформление](https://sergeychaliy2.github.io/?theme=classic) · [Все проекты](https://sergeychaliy2.github.io/projects.html) · [Плейблы](https://sergeychaliy2.github.io/projects.html?cat=playables) · [AI Game Builder](https://sergeychaliy2.github.io/projects.html?cat=builder)

Здесь собраны мои проекты на Unity, XR-тренажёры, мобильные приложения, веб-сервисы, игры и визуальные концепты. Оформление и язык (RU / EN) можно сменить в шапке сайта. Выбор сохраняется в браузере.

## Игры

- **[Fruit Merge](https://sergeychaliy2.github.io/fruit-merge/)** — соединяйте одинаковые фрукты, чтобы собрать арбуз. Есть [короткий режим на пять бросков](https://sergeychaliy2.github.io/fruit-merge/?playable), [видео](https://sergeychaliy2.github.io/fruit-merge/gameplay.mp4) и [исходники с инструкцией по сборке](fruit-merge/).
- **[Neural Slice](https://sergeychaliy2.github.io/play.html)** — разрезайте светящиеся узлы свайпом и обходите красные ловушки. [Код игры](assets/js/game/).

## Локальный запуск

Статический сайт на HTML, CSS и JavaScript. GitHub Pages публикует корень ветки `main`. Для просмотра сайта вместе с модулями Neural Slice запустите HTTP-сервер в корне репозитория.

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Откройте [локальную главную](http://127.0.0.1:8080/). Fruit Merge также запускается прямо из `fruit-merge/index.html`.

## Обновление каталога

- В [data.js](assets/js/data.js) находятся названия и описания работ на двух языках, ссылки, категории, теги и галереи. Первое изображение в `img` служит обложкой.
- В [catalog.js](assets/js/catalog.js) задаются порядок показа, подборки и поиск. Для прямой ссылки на подборку используйте `projects.html?cat=unity`, для поиска — `projects.html?q=Neon+Dash`.
- Основные изображения лежат в [preview](assets/img/preview/), дополнительные кадры — в [projects](assets/img/projects/). Сжатые обложки с суффиксом `-small` используются на карточках.
- Общие настройки и навигация находятся в [preferences.js](assets/js/preferences.js) и [main.js](assets/js/main.js). Оформление описано в [style.css](assets/css/style.css) и [portfolio.css](assets/css/portfolio.css).
- После обновления скриптов и стилей измените версию в ссылках на них в HTML, чтобы браузеры получили новые файлы.

## Материалы

© Сергей Чалый. Права на сторонние материалы и товарные знаки принадлежат их владельцам. Лицензии шрифтов приложены в [assets/fonts](assets/fonts/) и [fruit-merge/src/assets](fruit-merge/src/assets/OFL.txt).
