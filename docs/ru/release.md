[English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · [Español](../es/release.md) · [Polski](../pl/release.md) · **Русский**

# Релиз и дистрибуция

> Порталы, репозитории пакетов, курируемые списки и браузерный промпт для них: [`distribution.md`](../distribution.md).

> Состояние: Промпт 017 (дизайн: `prompts/done/017-release-distribution.design.md`). **Релизы, теги, подпись и
> публикация только с явного одобрения Марка.** Лицензия: **MIT** (`LICENSE`, `license` в
> `Cargo.toml`/`package.json`, `bundle.license` в `tauri.conf.json`).

## Версия — единый источник

| Файл | Версия |
|---|---|
| `package.json` | **Источник** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` — Tauri читает её оттуда (приложение, пакеты, «О программе») |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Копия, обновляемая скриптом `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # обновляет package.json, Cargo.toml, Cargo.lock (без коммита и тега)
pnpm version:check          # часть `pnpm check` и CI; Rust-тест `about::tests` проверяет то же самое
```

Версия отображается в диалоге **О программе** (действие `OPEN_ABOUT_DLG`, меню «Справка» или нативное «О…» на macOS)
вместе с типом сборки, платформой и версией Tauri; кнопка «Копировать» помещает текст в буфер обмена для отчётов об
ошибках.

## Порядок выпуска релиза (чек-лист)

1. Ветка `main` зелёная (CI проходит на всех трёх ОС).
2. `pnpm version:set X.Y.Z`, обновить номер версии в текстах (`README.md`: alt-текст бейджа релиза, «Version X.Y.Z is
   available» наверху и в разделе «Installation»; `site/index.html`: дважды «Version X.Y.Z» — найти через
   `grep -n "Version [0-9]\|Release: v" README.md site/index.html`), `pnpm check`, коммит `chore: release X.Y.Z`.
3. Список изменений: `pnpm release:notes` (Conventional Commits с последнего тега, по группам: Breaking, Features,
   Fixes, Performance, Docs; `chore`/`test`/`ci` скрыты).
4. Отправить тег `vX.Y.Z` **или** Actions → Release → Run workflow. Workflow создаёт **черновик (draft)**.
5. Установить и запустить пакеты из черновика на одном компьютере каждого семейства ОС (см. «Проверка»), вставить
   список изменений и опубликовать черновик.

## Пакеты по ОС (`tauri.conf.json` → `bundle`)

| ОС | Пакеты | Параметры |
|---|---|---|
| macOS | `.app`, `.dmg` (универсальный: Apple Silicon + Intel) | `minimumSystemVersion` **12.0** (WKWebView ≥ Safari 17 для Angular 22), `hardenedRuntime`, категория `Utility` (→ `public.app-category.utilities`), окно DMG 660×400 |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (без прав администратора), языки английский/немецкий; WebView2 через bootstrapper; фиксированный WiX `upgradeCode` (обновления заменяют старую версию); SHA-256 + метка времени при подписи |
| Linux | `.deb`, `.rpm`, `.AppImage` | зависимости (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) добавляет Tauri; секция `utils`; AppImage без GStreamer (воспроизведение медиа не требуется) |

Собрано в контейнере (Linux x86_64, 2026-10-18): см. дизайн 017 «Прогресс» (размеры, проверка).

## Подпись и нотаризация (подготовлено, не настроено)

Без секретов `release.yml` собирает **неподписанные** пакеты. Последствия для пользователей: README «Установка».

### macOS — Developer ID + нотаризация

Условия: Apple Developer Program (Team), сертификат **Developer ID Application**.

Пошаговое руководство (сертификат, API-ключ, локальная сборка, проверка через `spctl`/`stapler`, промпт для браузера):
**[macos-signing.md](../macos-signing.md)** (Промпт 031).

| Секрет | Содержимое |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` сертификата Developer ID в base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | пароль от `.p12` |
| `APPLE_SIGNING_IDENTITY` | например, `Developer ID Application: GUI Expert GmbH (TEAMID)` |
| `APPLE_ID` | Apple ID для нотаризации |
| `APPLE_PASSWORD` | пароль для конкретного приложения от этого Apple ID |
| `APPLE_TEAM_ID` | Team ID |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | вместо Apple ID (рекомендуется): API-ключ App Store Connect — ID издателя, ID ключа, содержимое `.p8` |

Tauri подписывает с Hardened Runtime и отправляет на нотаризацию при заданных
`APPLE_ID`/`APPLE_PASSWORD`/`APPLE_TEAM_ID` (вместо Apple ID подходит и API-ключ App Store Connect: `APPLE_API_KEY`,
`APPLE_API_ISSUER`, `APPLE_API_KEY_PATH`). Entitlements приложению сейчас не нужны (без песочницы, без JIT помимо
WebView). **Примечание:** доступ к защищённым папкам (`~/Library/…`, другие тома) macOS запрашивает отдельно для
каждой папки — это не зависит от подписи.

### Windows — Подпись кода

Вариант A (классический, подготовлен в `release.yml`): сертификат OV/EV в виде `.pfx`.

| Секрет | Содержимое |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | пароль от `.pfx` |

Workflow импортирует его и задаёт `bundle.windows.certificateThumbprint`; Tauri подписывает `.exe`, `.msi` и
установщик NSIS (SHA-256, сервер меток времени `http://timestamp.digicert.com`). С 2023 года новые ключи OV/EV чаще
всего хранятся на аппаратном носителе/HSM — тогда **Вариант B**: Azure Trusted Signing или аналог через
`bundle.windows.signCommand` (команда в виде массива аргументов, например `trusted-signing-cli`); секреты тогда
`AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID`. Решение пока открыто (стоимость, юрлицо).

### Linux

Подпись не требуется. Опционально: контрольные суммы (`SHA256SUMS`) в релизе и GPG-подпись этого файла.

### Связка ключей и подпись (подключения к серверам, 034)

Сохранённые пароли серверов хранятся в системной связке ключей (служба `io.github.krocon.filesandfolders`). Связка
ключей macOS привязывает разрешение к **подписи кода**: неподписанная или ad-hoc подписанная сборка после каждой новой
сборки один раз спрашивает «… хочет получить доступ к связке ключей» («Всегда разрешать» действует только до следующей
сборки). При подписи Developer ID разрешение сохраняется между обновлениями. Windows (Диспетчер учётных данных) и Linux
(Secret Service) подпись не проверяют.

## Проверка обновлений (075) — реализовано, без автообновления

Приложение запрашивает `api.github.com/repos/krocon/files-and-folders-tauri/releases/latest` (вручную через «Проверить
обновления…», автоматически только при `general.checkForUpdates`) и ведёт на страницу релиза. **Обнаруживаются только
опубликованные релизы**: черновики (шаг 4 выше) и пре-релизы GitHub там не возвращает — новый релиз доходит до
пользователей лишь после публикации. Тег должен соответствовать SemVer (`vX.Y.Z`, как в `pnpm version:set`). Скачивание
и установка остаются за пользователем; полноценный механизм автообновления (ниже) пока отложен.

## Автообновление (`tauri-plugin-updater`) — оценено, **не включено**

| Пункт | Оценка |
|---|---|
| Польза | Обновления без повторного скачивания вручную; Windows/macOS/AppImage (не deb/rpm — там работает пакетный менеджер) |
| Требования | собственная пара ключей (`pnpm tauri signer generate`), открытый ключ в `tauri.conf.json` (`plugins.updater.pubkey`), закрытый как секрет `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`); `bundle.createUpdaterArtifacts: true`; конечная точка (`latest.json` релизов GitHub, генерируется `tauri-action`) |
| Безопасность | Проверка подписи в плагине; новая capability `updater:default` — узкая, соответствует CLAUDE.md §4. **Потеря ключа = конец обновлений** для установленных версий (хранить ключ надёжно) |
| macOS | Имеет смысл только при подписанном и нотаризованном приложении |
| Рекомендация | Только после лицензии, подписи и первого публичного релиза; до тех пор релизы GitHub вручную. Ключи не создавались. |

## Проверка (приёмка)

| ОС | Что проверить | Состояние 017 |
|---|---|---|
| Linux | установить `.deb` (`apt install ./…deb`), запустить, «О программе» показывает версию; запустить AppImage | собрано в контейнере, см. дизайн 017 |
| macOS | открыть `.dmg`, перетащить приложение в «Программы», запустить (неподписанное: правый клик → Открыть) | **открыто** (в контейнере нет macOS) |
| Windows | установить `-setup.exe` без прав админа, запустить; установить/удалить `.msi` | **открыто** (в контейнере нет Windows) |

## Лицензии зависимостей

Отчёт: [`licenses.md`](../licenses.md) (`pnpm licenses:report > docs/licenses.md`). Состояние 017: все рантайм-зависимости
npm пермиссивные (MIT, Apache-2.0, 0BSD); Rust: почти всё MIT/Apache/BSD/ISC/Zlib/Unicode, плюс **MPL-2.0** в 5 крейтах
(`cssparser`, `cssparser-macros`, `dtoa-short`, `selectors` — через обработку HTML в Tauri на этапе сборки; `option-ext`
— через `dirs`). MPL-2.0 — копилефт-лицензия на уровне отдельных файлов: при использовании без изменений достаточно
упоминания и ссылки на исходники; она совместима с любой собственной лицензией (включая проприетарную).
Уведомления о сторонних лицензиях: **`THIRD-PARTY-NOTICES.txt`** в корне репозитория, генерируется командой
`pnpm notices` (`scripts/notices.mjs`, без `cargo about`): полные тексты лицензий всех поставляемых компонентов —
Rust-крейтов из обычных зависимостей всех целевых платформ (`cargo metadata`), рантайм-пакетов npm, Font Awesome
(OFL 1.1 + MIT, `scripts/notices/`) и лицензии UnRAR. Одинаковые тексты приводятся один раз со списком всех
компонентов; крейты без файла лицензии получают стандартный текст заявленной лицензии (MIT/BSD с авторами из
`Cargo.toml`). Файл включается в каждый пакет (`bundle.resources` в `tauri.conf.json`); `pnpm check` и workflow релиза
проверяют его актуальность через `pnpm notices:check` — после изменения зависимостей запускайте `pnpm notices`.
