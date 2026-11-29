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

Тести: 12 перевірок компонентів, незалежних палітр, клавіатури, додавання/видалення, зміни ширини останнього зображення, меж 150–1100 px і props карток. Production-файли створюються в `build`.

## Структура

- `public/index.html` — HTML-шаблон із `#root`.
- `src/index.js`, `src/App.js` — вхід і композиція сторінки.
- `src/components/Header.js`, `Content.js`, `Image.js`, `GoodsCard.js` — окремі компоненти.
- `src/data/goods.js` — шість навчальних товарів з умовними цінами за 1 кг.
- `src/assets` — локальні растрові фото та `sources.json` з атрибуцією.
- `src/App.css`, `src/App.test.js`, `src/setupTests.js` — стилі та тести.

Біографічний текст і фотографію Львова перенесено з ЛР4. Кольори змінюються незалежно; Enter/Space підтримуються. Операції із зображеннями стосуються останнього; на вузьких екранах CSS обмежує його фактичну ширину контейнером.

## Фото товарів

Файли з Wikimedia Commons зменшено та збережено як JPEG без кадрування. Джерела й ліцензії також показано на сторінці та записано в `src/assets/sources.json`.

| Файл | Автор | Ліцензія | Джерело |
|---|---|---|---|
| apple.jpg | Abhijit Tembhekar | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Red_Apple.jpg |
| pear.jpg | Augustus Binu | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Pear_DS.jpg |
| grapes.jpg | Fir0002/Flagstaffotos | GFDL 1.2 | https://commons.wikimedia.org/wiki/File:Table_grapes_on_white.jpg |
| orange.jpg | Evan-Amos | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Orange-Whole_%26_Split.jpg |
| banana.jpg | Steve Hopson | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Bananas.jpg |
| lemon.jpg | André Karwath (Aka) | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Lemon.jpg |

## Обмеження інструментів

Create React App застарів, але використаний відповідно до методички. `npm audit` зафіксував 29 вразливостей дерева залежностей: 9 low, 4 moderate, 16 high, 0 critical. Це не усунуто примусовою зміною `react-scripts` або заміною CRA на інший інструмент; результат audit не є перевіркою безпеки самого застосунку. Dev-сервер призначений лише для локальної навчальної роботи.
