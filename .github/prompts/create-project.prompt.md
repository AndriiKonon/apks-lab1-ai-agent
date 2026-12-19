# Command: `create-project`

## Призначення
Викликає skill `.github/skills/project-scaffold/SKILL.md` і створює початковий кросплатформний проєкт Hello World на TypeScript.

## Передумови
- Виконано `git-init`, існує `.gitignore`.

## Дії
1. Застосувати інструкції skill `project-scaffold`.
2. Створити каталоги `src/`, `tests/`, `scripts/`, `docs/` (якщо відсутні).
3. Створити `src/math.ts` (`add`, `getGreeting`) та `src/index.ts` (виводить `Hello, World!`).
4. Створити або оновити `README.md` з ПІБ, групою `КІ-406`, варіантом `6` та інструкцією запуску.

## Очікувані файли
- `src/index.ts`
- `src/math.ts`
- `README.md`

## Команди перевірки
```bash
test -f src/index.ts && test -f src/math.ts && test -f README.md
```

## Обробка помилок та ідемпотентність
- Якщо будь-який файл не створено або порожній — зупинитися з повідомленням: `ERROR [create-project]: Missing required scaffold file.`
- Повторний запуск не знищує існуючі реалізації функцій і не створює дубльованих файлів.
