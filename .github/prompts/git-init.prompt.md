# Command: `git-init`

## Призначення
Перевіряє коректність Git-репозиторію, створює або безпечно оновлює файл `.gitignore` та показує поточний стан Git.

## Передумови
- Встановлений `git` у системному `PATH`.
- Поточний робочий каталог є коренем проєкту.

## Дії
1. Перевірити наявність каталогу `.git` (за відсутності — виконати `git init -b develop`).
2. Створити або доповнити `.gitignore` обов’язковими записами без дублювання:
   - `node_modules/`
   - `build/`
   - `dist/`
   - `coverage/`
   - `*.log`
   - `.env` / `.env.*`
   - `*.pem` / `*.key`
3. Вивести `git branch --show-current` та `git status --short`.

## Очікувані файли
- `.git/`
- `.gitignore`

## Команди перевірки
```bash
git rev-parse --is-inside-work-tree
git status --short
```

## Обробка помилок та ідемпотентність
- Якщо `git` недоступний — зупинитися з повідомленням: `ERROR [git-init]: Git CLI not found in PATH.`
- Не виконує `git reset`, `git clean` або переписування історії. Повторний запуск не дублює рядки в `.gitignore`.
