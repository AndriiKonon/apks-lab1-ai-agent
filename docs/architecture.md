# Архітектура AI-агента `build-engineer`

## 1. Які проблеми вирішує агент
При створенні нового кросплатформного проєкту розробники часто витрачають час на рутинну ініціалізацію, припускаються помилок у `.gitignore` (комітять `build/` чи `node_modules/`), пишуть неузгоджені команди збірки у YAML-файлах або пропускають тестування на одній з ОС. Агент **`build-engineer`** формалізує весь процес у вигляді повторюваних інструкцій із суворими перевірками.

## 2. Відповідність файлів архітектурним ролям
У проєкті використано стандартний формат **GitHub Copilot (VS Code)**:

| Файл | Архітектурна роль |
|---|---|
| `.github/agents/build-engineer.agent.md` | Agent manifest (роль, правила безпеки, обмеження, критерії завершення) |
| `.github/skills/project-scaffold/SKILL.md` | Skill 1: створення каркасу Hello World та документації |
| `.github/skills/build-and-test/SKILL.md` | Skill 2: налаштування TypeScript (`npm scripts`), Vitest, `ci.bat`/`ci.sh` |
| `.github/skills/github-actions/SKILL.md` | Skill 3: створення `.github/workflows/ci.yml` |
| `.github/prompts/git-init.prompt.md` | Command: перевірка Git та `.gitignore` |
| `.github/prompts/create-project.prompt.md` | Command: запуск `project-scaffold` |
| `.github/prompts/create-build.prompt.md` | Command: запуск `build-and-test` |
| `.github/prompts/create-actions.prompt.md` | Command: запуск `github-actions` |
| `.github/prompts/check.prompt.md` | Command: неруйнівний аудит результатів |
| `.github/prompts/init.prompt.md` | Orchestrator: послідовний запуск усіх команд |

## 3. Передача даних між етапами
1. **`git-init` → `create-project`**: шлях кореня репозиторію, активна гілка, підтверджений `.gitignore`.
2. **`create-project` → `create-build`**: мова (`TypeScript`), каталог коду (`src/`), точка входу (`src/index.ts`).
3. **`create-build` → `create-actions`**: каталог результату збірки (`build/`), виконувані файли (`build/hello`, `build/hello.cmd`), скрипти запуску (`ci.bat`, `ci.sh`).
4. **`create-actions` → `check`**: шлях `.github/workflows/ci.yml` та перелік ОС матриці.

## 4. Обробка помилок оркестратором
Оркестратор `init` застосовує політику **fail-fast**:
- Кожен крок має явні передумови та команди верифікації.
- При ненульовому коді завершення або відсутності очікуваного файлу виконання негайно зупиняється із зазначенням номера кроку, причини та рекомендованого виправлення.
- Команди не використовують приховування помилок (`continue-on-error: true`, `|| true`, `--passWithNoTests`).
- Завершити сценарій зі статусом `PASS` можна лише після проходження команди `check`.
