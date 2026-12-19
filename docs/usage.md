# Інструкція з використання агента та локальної перевірки

## 1. Запуск AI-агента у VS Code (GitHub Copilot)
1. Переконайтеся, що встановлено офіційне розширення **GitHub Copilot** та активовано студентський план **GitHub Education**.
2. Відкрийте каталог репозиторію у VS Code.
3. У панелі Copilot Chat виберіть агента `build-engineer` (файл `.github/agents/build-engineer.agent.md`).
4. Запустіть оркестратор командою:
   ```text
   /init
   ```
5. За потреби запускайте окремі команди:
   - `/git-init` — перевірити стан Git і `.gitignore`.
   - `/create-project` — створити каркас Hello World.
   - `/create-build` — налаштувати `npm scripts`, TypeScript, Vitest та `ci.bat`/`ci.sh`.
   - `/create-actions` — згенерувати `.github/workflows/ci.yml`.
   - `/check` — виконати перевірку без зміни файлів.

## 2. Локальна перевірка збірки і тестів

### Windows (PowerShell / CMD)
```bat
npm install
ci.bat
```
Або покроково:
```bat
npm ci
npm run build
call build\hello.cmd
npm test
```

### Linux / macOS
```bash
chmod +x ./ci.sh
./ci.sh
```

## 3. Перевірка чистоти Git-репозиторію
```bash
git status --short
git ls-files build node_modules .env
```
Остання команда має повернути порожній вивід.
