# APKS Lab 1 — AI-Agent for Dev & CI/CD Automation

- **Студент:** Конончук Андрій Олександрович
- **Група:** КІ-406
- **Варіант:** 6
- **Технологічний стек:** TypeScript, npm scripts, Vitest, GitHub Actions (Windows / Linux / macOS)

## Опис проєкту
Репозиторій містить спеціалізованого AI-агента **`build-engineer`** (manifest, 3 skills, 5 commands та оркестратор `init`), який автоматизує створення, складання, юніт-тестування та налаштування кросплатформного CI/CD для мінімального проєкту **Hello World** на **TypeScript**.

## Структура репозиторію
- `.github/agents/build-engineer.agent.md` — manifest AI-агента.
- `.github/skills/` — повторно використовувані навички (`project-scaffold`, `build-and-test`, `github-actions`).
- `.github/prompts/` — команди (`git-init`, `create-project`, `create-build`, `create-actions`, `check`, `init`).
- `.github/workflows/ci.yml` — CI workflow для `ubuntu-latest`, `windows-latest`, `macos-latest`.
- `src/` — вихідний код TypeScript (`index.ts`, `math.ts`).
- `tests/` — модульні тести Vitest (`math.test.ts`, включно з `BasicAddition`).
- `scripts/make-hello.mjs` — генератор кросплатформного виконуваного файлу `build/hello` та `build/hello.cmd`.
- `ci.sh`, `ci.bat` — скрипти збірки та тестування для Unix і Windows.
- `docs/` — архітектура (`architecture.md`), інструкції (`usage.md`) та журнал AI (`ai-journal.md`).

## Як запустити AI-агента
1. Відкрийте репозиторій у VS Code з активним розширенням **GitHub Copilot**.
2. У **Copilot Chat** оберіть агента `@build-engineer`.
3. Для повного сценарію запустіть команду-оркестратор `/init` (послідовно виконає `git-init`, `create-project`, `create-build`, `create-actions`, `check`).
4. Для окремих операцій використовуйте `/git-init`, `/create-project`, `/create-build`, `/create-actions` або `/check`.

## Як запустити збілдений проєкт локально
```bash
npm ci
npm run build
npm test
```
Запуск згенерованого виконуваного файлу:
- **Windows:** `build\hello.cmd`
- **Linux / macOS:** `./build/hello`
- **Універсально через npm:** `npm start`

Або виконайте повний CI-сценарій локально:
- **Windows:** `ci.bat`
- **Linux / macOS:** `./ci.sh`
