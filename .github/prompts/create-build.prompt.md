# Command: `create-build`

## Призначення
Викликає skill `.github/skills/build-and-test/SKILL.md`, формує конфігурацію складання TypeScript (`npm scripts`), тести **Vitest**, генератор виконуваного файлу `hello` та скрипти `ci.bat` / `ci.sh`.

## Передумови
- Існують файли `src/index.ts` та `src/math.ts`.
- Встановлені `node` та `npm`.

## Дії
1. Застосувати інструкції skill `build-and-test`.
2. Створити `package.json`, `tsconfig.json`, `vitest.config.ts`.
3. Створити `scripts/make-hello.mjs` для генерації `build/hello` і `build/hello.cmd`.
4. Створити `tests/math.test.ts` із тестом `BasicAddition`.
5. Створити скрипти `ci.sh` (POSIX) і `ci.bat` (Windows).

## Очікувані файли
- `package.json`
- `tsconfig.json`
- `vitest.config.ts`
- `scripts/make-hello.mjs`
- `tests/math.test.ts`
- `ci.sh`, `ci.bat`

## Команди перевірки
```bash
npm run build
npm test
```

## Обробка помилок та ідемпотентність
- Якщо компіляція TypeScript або тест `BasicAddition` завершується помилкою — зупинитися: `ERROR [create-build]: Build or unit tests failed.`
- Не використовує `|| true` або приховування помилок. Повторний запуск оновлює конфігурацію без дублювання скриптів.
