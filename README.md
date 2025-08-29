# catfact-shortest-lastpage (Node.js)

Скрипт получает самый короткий факт о котах (по количеству символов) с последней страницы публичного API [catfact.ninja](https://catfact.ninja/facts).

## Что делает скрипт
1. Делает GET-запрос на `https://catfact.ninja/facts` (первая страница).
2. Извлекает `total` и `per_page`.
3. Вычисляет номер последней страницы.
4. Делает GET-запрос `?page=last_page`.
5. Находит самый короткий факт и выводит его в консоль.

## Требования
- Node.js **v18+** (т.к. используется встроенный `fetch`).
  - Если у вас более старая версия Node.js, установите `node-fetch`:
    ```bash
    npm install node-fetch
    ```
    и замените `fetch(...)` на:
    ```js
    import fetch from "node-fetch";
    ```

## Установка и запуск
```bash
git clone <URL_вашего_репозитория>
cd catfact-shortest-lastpage-js
npm install   # (если добавите зависимости)
npm start
