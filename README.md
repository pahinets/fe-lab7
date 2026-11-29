# Лабораторна робота №7 — React, компоненти та props

Проєкт створено **Create React App**, як у методичці. Header та Image — функціональні компоненти; Content — класовий. GoodsCard отримує зображення, назву та ціну через props.

## Сайт

https://pahinets.github.io/fe-lab7/

GitHub Pages публікує корінь гілки `gh-pages`, яка містить готові файли `build`. `homepage` у `package.json` задає підшлях `/fe-lab7/`. Після змін застосунку потрібно повторно виконати `npm run build` і оновити вміст `gh-pages`: push у `main` сам по собі сайт не перебудовує.

Перевірено публічну HTTPS-сторінку: 6 карток товарів, усі 7 фото, обидва перемикачі кольорів, додавання, зміна ширини лише останнього зображення та видалення.

## Запуск

Потрібні Node.js та npm. Перевірено з Node.js 22.14.0, npm 10.9.2.

```sh
git clone https://github.com/pahinets/fe-lab7.git
cd fe-lab7
npm ci
npm start
```

Відкрити http://localhost:3000.

```sh
npm test -- --watchAll=false --runInBand
npm run build
```

Тести: 15 перевірок компонентів, незалежних палітр, клавіатури, додавання/видалення, зміни ширини останнього зображення, меж 150–1100 px, props карток, мінімального підпису та ліцензій фото. Production-файли створюються в `build`.

## Структура

- `public/index.html` — HTML-шаблон із `#root`.
- `src/index.js`, `src/App.js` — вхід і композиція сторінки.
- `src/components/Header.js`, `Content.js`, `Image.js`, `GoodsCard.js` — окремі компоненти.
- `src/data/goods.js` — шість навчальних товарів з умовними цінами за 1 кг.
- `src/assets` — локальні растрові фото та `sources.json` з джерелами й ліцензіями.
- `src/App.css`, `src/App.test.js`, `src/setupTests.js` — стилі та тести.

Біографічний текст і фотографію Львова перенесено з ЛР4. Кольори змінюються незалежно; Enter/Space підтримуються. Операції із зображеннями стосуються останнього; підпис має вигляд «Розмір зображення: 700px». На вузьких екранах CSS обмежує фактичну ширину контейнером.

## Фото товарів

Усі шість фото товарів замінено на CC0: зазначення авторства не є умовою використання. Нижнього блоку з підписами на сторінці немає. Джерела збережено в `src/assets/sources.json`; умови CC0: https://creativecommons.org/publicdomain/zero/1.0/.

| Файл | Джерело |
|---|---|
| apple.jpg | https://commons.wikimedia.org/wiki/File:Apples_fruit.jpg |
| pear.jpg | https://commons.wikimedia.org/wiki/File:Red_Sienna_Pride_pear_Australian.jpg |
| grapes.jpg | https://commons.wikimedia.org/wiki/File:Grapes_1.jpg |
| orange.jpg | https://commons.wikimedia.org/wiki/File:Sliced_orange_whitescreen.jpg |
| banana.jpg | https://commons.wikimedia.org/wiki/File:Bunch_of_bananas_on_sale.jpg |
| lemon.jpg | https://commons.wikimedia.org/wiki/File:Lemon_fruit_from_USA.jpg |

## Обмеження інструментів

Create React App застарів, але використаний відповідно до методички. `npm audit` зафіксував 29 вразливостей дерева залежностей: 9 low, 4 moderate, 16 high, 0 critical. Це не усунуто примусовою зміною `react-scripts` або заміною CRA на інший інструмент; результат audit не є перевіркою безпеки самого застосунку. Dev-сервер призначений лише для локальної навчальної роботи.
