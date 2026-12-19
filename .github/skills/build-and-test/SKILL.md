---
name: build-and-test
description: Налаштування системи складання TypeScript через npm scripts, модульних тестів Vitest та кросплатформних скриптів ci.bat / ci.sh.
---

# Skill: `build-and-test`

## Коли застосовувати
Застосовується після створення базового каркасу проєкту (команда `create-build`) для конфігурації компіляції TypeScript, підключення Vitest, створення виконуваної обгортки `hello` та локальних/CI-скриптів збірки.

## Вхідні параметри
- `build_system`: `npm scripts`.
- `test_framework`: `Vitest`.
- `source_dir`: `src/`.
- `out_dir`: `build/`.
- `required_test`: `BasicAddition`.

## Очікувані результати (виходи)
- `package.json` зі скриптами `build`, `start`, `test`, `check` та devDependencies (`typescript`, `vitest`, `@types/node`).
- `tsconfig.json` із суворим режимом (`"strict": true`), `"outDir": "build"`, `"rootDir": "src"`.
- `vitest.config.ts` для запуску тестів із каталогу `tests/`.
- `scripts/make-hello.mjs` для генерації `build/hello` (POSIX `chmod 0755`) та `build/hello.cmd` (Windows).
- `tests/math.test.ts` із тестом `BasicAddition` (`add(2, 3) === 5`) та перевіркою граничних випадків.
- `ci.sh` (Linux/macOS) та `ci.bat` (Windows), що виконують `npm ci`, `npm run build`, запуск `hello` та `npm test`.

## Приклад входу
```yaml
build_system: npm scripts
test_framework: Vitest
out_dir: build
required_test: BasicAddition
```

## Умови перевірки
1. `npm run build` завершується з кодом 0 без помилок TypeScript.
2. Створюються файли `build/index.js`, `build/hello`, `build/hello.cmd`.
3. Виконання `build/hello` (або `build\hello.cmd`) виводить рядок `Hello, World!`.
4. `npm test` виконує тест `BasicAddition` і завершується з кодом 0.

## Типовий сценарій помилки та відновлення
- **Помилка:** на Windows у `ci.bat` виклик `npm ci` без префіксу `call` завершує весь batch-скрипт до виконання `npm run build` та `npm test`.
- **Дія:** завжди використовувати `call npm ... || exit /b 1` та `call build\hello.cmd || exit /b 1`. Якщо `vitest` не знайдено, повідомити про необхідність `npm install` або `npm ci`.
