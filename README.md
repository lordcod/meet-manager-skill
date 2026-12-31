# Splash Meet Manager

Навык `meet-manager` помогает работать с базами соревнований по плаванию. [Карта задач](skills/meet-manager/SKILL.md) ведёт к [тематическим материалам](skills/meet-manager/INDEX.md). Для работы с MDB могут понадобиться драйверы Jet/DAO, SwimTab и Splash Meet Manager. Они устанавливаются отдельно.

## Установка из приватного репозитория

Для установки нужен доступ к репозиторию через GitHub. Если Git ещё не настроен, выполните `gh auth login` и `gh auth setup-git`.

```powershell
npx skills add lordcod/meet-manager-skill --skill meet-manager -g -a codex -y
npx skills update meet-manager -g
```

Первая команда устанавливает навык, вторая обновляет его из GitHub. Для ChatGPT скачайте [meet-manager.zip из последнего выпуска](https://github.com/lordcod/meet-manager-skill/releases/latest/download/meet-manager.zip).

## Установка и обновление из локальной папки

Откройте PowerShell в корне этого репозитория и выполните команду. После изменения исходников повторите её, чтобы обновить установленную копию.

```powershell
npx skills add ./skills/meet-manager -g -a codex -y
```

Перезапустите Codex. Пример запроса — «Используй $meet-manager и объясни, как исправить заявочное время, сохранив фактический результат».

## ChatGPT

Соберите пакет в PowerShell 7 из корня репозитория.

```powershell
./build.ps1
```

В ChatGPT откройте Skills → Add → Upload from your computer и выберите `dist/meet-manager.zip`. Доступность загрузки зависит от рабочего пространства. После правок пересоберите ZIP и загрузите новую версию отдельно. Установка через npx не синхронизируется с ChatGPT.

## Внесение изменений

Редактируйте файлы в `skills/meet-manager/`. Новые инциденты добавляйте в `incidents/` со ссылками из SKILL.md и INDEX.md. Сохраняйте оригинал в `archive/` без правок. При выпуске обновите metadata.version в SKILL.md. Перед распространением проверьте, кому можно предоставлять доступ к материалам и архиву.
