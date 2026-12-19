# Command: `create-actions`

## Призначення
Викликає skill `.github/skills/github-actions/SKILL.md` і створює `.github/workflows/ci.yml` для автоматичної перевірки проєкту на Windows, Linux і macOS.

## Передумови
- Існують `ci.bat`, `ci.sh` та `package.json`.

## Дії
1. Застосувати інструкції skill `github-actions`.
2. Створити каталог `.github/workflows/` (за потреби).
3. Створити `.github/workflows/ci.yml` із тригерами `push` та `pull_request` для `develop` і `master`, однією job із матрицею `[ubuntu-latest, windows-latest, macos-latest]`.
4. Забезпечити виклик виключно `ci.bat` (на Windows) та `./ci.sh` (на Linux/macOS) без дублювання команд збірки в YAML.
5. Додати завантаження артефактів `build/hello*`.

## Очікувані файли
- `.github/workflows/ci.yml`

## Команди перевірки
```bash
grep -E "ubuntu-latest|windows-latest|macos-latest" .github/workflows/ci.yml
```

## Обробка помилок та ідемпотентність
- Якщо відсутній будь-який з `ci.bat` або `ci.sh` — зупинитися: `ERROR [create-actions]: Missing ci.bat or ci.sh script.`
- Заборонено додавати токени або паролі у YAML. Повторний запуск не дублює jobs.
