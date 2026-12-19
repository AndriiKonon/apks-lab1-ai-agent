---
name: github-actions
description: Генерація кросплатформного GitHub Actions workflow (.github/workflows/ci.yml) для Windows, Linux і macOS через ci.bat та ci.sh.
---

# Skill: `github-actions`

## Коли застосовувати
Застосовується на етапі налаштування безперервної інтеграції (команда `create-actions`), коли вже існують `package.json`, тести Vitest та скрипти `ci.bat` / `ci.sh`.

## Вхідні параметри
- `branches`: `[develop, master]`.
- `os_matrix`: `[ubuntu-latest, windows-latest, macos-latest]`.
- `node_version`: `"20"`.
- `windows_script`: `ci.bat`.
- `unix_script`: `./ci.sh`.

## Очікувані результати (виходи)
- `.github/workflows/ci.yml`, який:
  - запускається при `push` та `pull_request` до гілок `develop` і `master`;
  - використовує єдину job `build-and-test` із матрицею `ubuntu-latest`, `windows-latest`, `macos-latest`;
  - виконує `actions/checkout@v4` та `actions/setup-node@v4`;
  - **делегує всю збірку, генерацію виконуваних файлів та запуск тестів виключно скриптам `ci.bat` (Windows) та `ci.sh` (Linux/macOS)**;
  - завантажує згенеровані виконувані файли (`build/hello*`) як артефакт job за допомогою `actions/upload-artifact@v4`.

## Приклад входу
```yaml
branches: [develop, master]
os_matrix: [ubuntu-latest, windows-latest, macos-latest]
node_version: "20"
```

## Умови перевірки
1. Файл `.github/workflows/ci.yml` синтаксично коректний YAML.
2. Присутні всі три ОС: `ubuntu-latest`, `windows-latest`, `macos-latest`.
3. У кроці збірки/тестування немає дублювання команд `tsc`/`vitest` — викликаються лише `ci.bat` та `./ci.sh`.
4. У файлі відсутні секрети, токени, паролі та `continue-on-error: true`.

## Типовий сценарій помилки та відновлення
- **Помилка:** на Linux/macOS скрипт `ci.sh` не має прав на виконання (`Permission denied`).
- **Дія:** перед запуском `./ci.sh` у workflow додати `chmod +x ./ci.sh` (і зафіксувати executable-біт у Git через `git update-index --chmod=+x ci.sh`).
