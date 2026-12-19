---
name: project-scaffold
description: Створення мінімальної структури кросплатформного TypeScript-проєкту Hello World, README.md та базового .gitignore.
---

# Skill: `project-scaffold`

## Коли застосовувати
Застосовується на етапі початкового створення проєкту (команда `create-project`), коли репозиторій ініціалізовано, але ще не містить структури каталогів `src/`, `tests/`, `scripts/` або базової точки входу.

## Вхідні параметри
- `language`: мова реалізації (`TypeScript`).
- `project_name`: назва проєкту (`apks-lab1-hello-ts`).
- `student`: ПІБ, група, варіант (`Конончук Андрій Олександрович, КІ-406, варіант 6`).

## Очікувані результати (виходи)
- Каталоги: `src/`, `tests/`, `scripts/`, `docs/`.
- Файл `src/index.ts` — точка входу, що виводить привітання `Hello, World!` та результат тестового обчислення.
- Файл `src/math.ts` — чиста функція `add(a: number, b: number): number` і функція `getGreeting(target?: string): string`.
- Файл `README.md` з інформацією про студента, варіант, опис проєкту та команди запуску.
- Актуальний `.gitignore` (містить `node_modules/`, `build/`, `dist/`, `.env*`, `*.log`).

## Приклад входу
```yaml
language: TypeScript
project_name: apks-lab1-hello-ts
entry_file: src/index.ts
greeting: "Hello, World!"
```

## Умови перевірки
1. Існують файли `src/index.ts`, `src/math.ts`, `README.md`, `.gitignore`.
2. У `src/index.ts` присутній виклик `getGreeting` / вивід `Hello, World!`.
3. У `.gitignore` наявні записи `node_modules/` та `build/`.
4. Вміст `README.md` містить ПІБ, групу, варіант 6 та інструкцію запуску.

## Типовий сценарій помилки та відновлення
- **Помилка:** каталог `src/` відсутній або `README.md` перезаписується з втратою користувацької інформації.
- **Дія:** створити відсутні каталоги без видалення існуючих; перед оновленням `README.md` перевірити наявність ключових секцій і доповнювати лише відсутні. Якщо вхідна мова не `TypeScript`, зупинити виконання з кодом помилки `E_UNSUPPORTED_LANG`.
