# Command (Orchestrator): `init`

## Призначення
Головна команда-оркестратор AI-агента `build-engineer`. Послідовно перевіряє передумови, викликає commands у суворому порядку, передає контекст між етапами, зупиняється при першій помилці та формує підсумковий звіт.

## Передумови
- Встановлені `git`, `node` (>= 18), `npm`.
- У поточному каталозі немає небажаних конфліктів або секретних файлів.

## Послідовність виконання
1. **`git-init`** -> перевіряє/ініціалізує Git-репозиторій та `.gitignore`.
   - *У разі помилки:* зупинити сценарій (`STOP at step 1/5: git-init`).
2. **`create-project`** -> викликає skill `project-scaffold`, створює `src/index.ts`, `src/math.ts`, `README.md`.
   - *У разі помилки:* зупинити сценарій (`STOP at step 2/5: create-project`).
3. **`create-build`** -> викликає skill `build-and-test`, створює `package.json`, `tsconfig.json`, `vitest.config.ts`, `scripts/make-hello.mjs`, `tests/math.test.ts`, `ci.bat`, `ci.sh`.
   - *У разі помилки:* зупинити сценарій (`STOP at step 3/5: create-build`).
4. **`create-actions`** -> викликає skill `github-actions`, створює `.github/workflows/ci.yml`.
   - *У разі помилки:* зупинити сценарій (`STOP at step 4/5: create-actions`).
5. **`check`** -> виконує неруйнівну перевірку структури, складання, запуску `hello`, тестів Vitest та GitHub Actions YAML.
   - *У разі помилки:* зупинити сценарій (`STOP at step 5/5: check`).

## Передача даних між етапами
- `git-init` передає шлях до репозиторію та активну гілку в `create-project`.
- `create-project` передає структуру `src/` та ім’я точки входу в `create-build`.
- `create-build` передає назви скриптів (`ci.bat`, `ci.sh`) і каталог артефактів (`build/`) у `create-actions`.
- `create-actions` передає шлях `.github/workflows/ci.yml` у `check`.

## Підсумковий звіт оркестратора
Після успішного завершення вивести таблицю зі статусами всіх 5 кроків (`PASS` / `FAIL`), списком створених файлів, результатом запуску `hello` та результатом `Vitest` (`BasicAddition`).

## Ідемпотентність та безпека
- Повторний запуск `init` не руйнує існуючий код і не дублює конфігураційні рядки.
- Оркестратор **ніколи** не приховує помилки та не вважає роботу виконаною, доки команда `check` не поверне статус `PASS`.
