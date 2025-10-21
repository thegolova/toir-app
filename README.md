# TOiR v6-type — Dynamic routes + Zustand store (type)

- Динамические маршруты: `/[module]` и `/[module]/[section]`
- Левая навигация: 5 модулей — ТОиР, Модуль 2–5
- Внутренняя навигация: для ТОиР — «Смены» (рабочая) + "Бригады(тестовое)" + «Разделы 3–5»; для остальных модулей — «Разделы 1–5»
- `/toir/shifts` рендерит EntityBrowser с:
  - поиском по всем строковым полям
  - фильтрами (status/unit)
  - таблицей
  - правым сайдбаром с редактированием (zustand)

## Запуск
npm install
npm dev 

или 

yarn install
yarn dev
