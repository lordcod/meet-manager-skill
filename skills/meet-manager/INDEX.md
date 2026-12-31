# Индекс знаний Splash Meet Manager

Начало работы: [SKILL.md](SKILL.md). Загружай конкретные главы по задаче; не читай всё подряд.

| Документ | Что искать |
| --- | --- |
| [Создание](references/creation.md) | Правила и приоритеты, программа, сессии, группы, создание MDB, реальные примеры и решения |
| [Заявки](references/athletes-entries.md) | ФИО, годы рождения, импорт заявок, `ENTRYTIME` и `AGEGROUPID` |
| [Результаты](references/results.md) | `SWIMTIME`, нормативы, сплиты, места, ручные отсечки |
| [Протоколы](references/reports.md) | Печать, макеты, SwimTab, HTML, FTP |
| [Структура MDB](references/mdb-schema.md) | Типы, служебные поля, связи, идентификаторы Jet |
| [Восстановление](references/recovery.md) | E_FAIL, Record is deleted, диагностика, сохранение данных, проверка и выдача |

**Развёрнутые приложения:** [схема и индексы](appendices/schema-and-relations.md), [макеты и начальные значения](appendices/settings-and-layouts.md), [справочные значения](appendices/reference-values.md), [история исследований](appendices/history-and-variants.md).

**Подтверждённые инциденты:** [Люблино и конфликт страниц](incidents/jet-page-ownership.md), [Access 3049 и индекс `FK_SWIMRESULT_SWIMEVENT`](incidents/access-3049.md), [Record is deleted](incidents/record-is-deleted.md), [E_FAIL при импорте](incidents/efail-import.md).

Полный первоисточник: [Meet_Reference_v4.md](archive/Meet_Reference_v4.md) — **2537 строк**, сохранён без удаления основных разделов и приложений. При смене задачи не нужно повторно загружать весь документ.
