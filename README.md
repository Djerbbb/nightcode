# NIGHTCODE · CEF.LAB — FiveM UI Kit

Открытый React-кит интерфейсов для FiveM: **HUD**, **игровой телефон** и **админ-панель**.  
Vite + React 19 + TypeScript. Собирается в NUI, подключается к Lua.

Сайт-портфолио — отдельное React-приложение в `site/`: Motion, Lenis, Lucide, собственный дизайн.
Демо-стенд использует обложку с реальным кадром GTA V Enhanced; в FiveM фон автоматически
отключается (`window.invokeNative` → `html.is-nui`), и NUI становится прозрачным.

![HUD](screens/01-hud.png)

## Что внутри

- **HUD** — игрок, деньги, здоровье, броня, голод, жажда, выносливость, радар, локация и время.
- **Телефон** — домашний экран, сообщения с чатом, банк с переводами, работы, такси, настройки.
- **Админ-панель** — игроки, поиск, репорты, логи, быстрые действия (телепорт, деньги, кик, бан).
- **Демо-режим** — кнопки в верхней панели или клавиши `F1` / `F2` / `H`.
- **NUI-интеграция** — `fxmanifest.lua`, `client.lua`, `server.lua`, события открытия/закрытия.
- **Живое демо** — `docs/demo/index.html` (или GitHub Pages после публикации).
- **Сайт-портфолио** — `site/` → `docs/index.html` (React + Motion + Lenis).

**Публичные ссылки сейчас:**
- Лендинг: https://djerbbb.github.io/nightcode/
- Демо: https://djerbbb.github.io/nightcode/demo/
- Гайд по установке и NUI-фокусу: https://djerbbb.github.io/nightcode/guide/fivem-ui-kit/
- Minecraft-моды и плагины: https://djerbbb.github.io/nightcode/minecraft/
- Видео-демо (20 сек): https://djerbbb.github.io/nightcode/downloads/nightcode-demo.webm
- GitHub: https://github.com/Djerbbb/nightcode
- Исходники архивом (MIT): https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip

![Админ-панель](screens/06-admin.png)

![Телефон](screens/02-phone-home.png)

## Быстрый старт

```bash
npm install
npm run dev
```

Открой `http://localhost:5173`.

Демо-режим: `F1` — телефон, `F2` — админ-панель, `H` — HUD.  
Для чистых скриншотов: `/?clean=1`, `/?view=phone&clean=1`, `/?view=admin&clean=1`.

## Сборка

```bash
npm run build:all
```

Что делает:
- `npm run build` — TypeScript + Vite, результат в `dist/`.
- `node scripts/copy-build.mjs` — копирует `dist/` в `fivem/web/` и `docs/demo/`.
- `docs/demo/` — собранное демо; `docs/index.html` — лендинг из `site/`.

### Сайт-портфолио

```bash
cd site
npm install
npm run build
```

Сборка кладёт готовый лендинг в `docs/` (не удаляя `docs/demo/`, `docs/media/` и `docs/downloads/`).
Для разработки: `npm run dev` в папке `site/` (порт 4310).

Использованы: React 19, Vite 8, TypeScript, Motion, Lenis, Lucide; приёмы spotlight-карточек,
бегущей строки, parallax-героя и accordion в духе Aceternity UI / Magic UI / React Bits.

## Установка в FiveM

1. Скопируй папку `fivem/` в `resources/ceflab-ui`.
2. Добавь в `server.cfg`:

```cfg
ensure ceflab-ui
```

3. Перезапусти сервер. Команды:
   - `/ceflab_phone` — открыть телефон;
   - `/ceflab_admin` — открыть админ-панель;
   - `/ceflab_hud` — показать/скрыть HUD.
4. Клавиши по умолчанию: `F1` — телефон, `F2` — админка, `F6` — HUD. Меняются в `fivem/client.lua`.

### NUI-события

| Событие | Что делает |
|---|---|
| `openPhone` | Открыть телефон |
| `closePhone` | Закрыть телефон, снять NUI-фокус |
| `openAdmin` | Открыть админ-панель |
| `closeAdmin` | Закрыть админ-панель |
| `toggleHud` | Показать/скрыть HUD (`visible`) |
| `setPlayer` | Передать данные игрока (id, name, job, cash, bank, health, armor, hunger, thirst, stamina) |

В `fivem/client.lua` уже есть демо-отправка `setPlayer`. Для реальных данных подключите свой сервер/БД и проверку прав администратора.

В NUI-режиме (`window.invokeNative`) демо-панель, подписи и фоновый стенд автоматически скрываются — NUI остаётся прозрачным. Закрытие по `F1` / `F2` / `Escape` отправляет `closePhone` / `closeAdmin`, чтобы снять NUI-фокус. Серверная команда `/admin` шлёт клиенту `ceflab:openAdmin`; перед продакшеном добавьте проверку прав под свой фреймворк.

## Структура

```
fivem/                  готовая папка ресурса
  fxmanifest.lua
  client.lua
  server.lua
  web/                  собранный NUI (после build:all)
src/
  App.tsx               демо-режим, клавиши, NUI-события
  data.ts               демо-данные
  components/Hud.tsx
  components/Phone.tsx
  components/AdminPanel.tsx
  components/Icon.tsx
  styles.css
docs/                   лендинг + docs/demo (GitHub Pages)
screens/                скриншоты для портфолио
site/                   исходники React-лендинга (сборка → docs/)
public/backdrop.jpg     фон демо-стенда: официальный кадр GTA V Enhanced
```

## Кастомизация

- Цвета — CSS-переменные в `src/styles.css` (`--lime`, `--cyan`, `--orange`).
- Контент и услуги — `src/data.ts`.
- HUD — `src/components/Hud.tsx`.
- Телефон — `src/components/Phone.tsx`.
- Админка — `src/components/AdminPanel.tsx`.
- Логотип и название сервера — в `Hud.tsx`, `AdminPanel.tsx` и `src/styles.css`.

## Что можно заказать отдельно

Этот репозиторий — бесплатное ядро. NIGHTCODE делает интерфейсы и веб-системы:

- кастомный HUD/телефон/админку FiveM под ваш бренд (React + NUI, Lua-обвязка);
- веб-приложения и панели: Next.js 15, React 19, TypeScript, Supabase (Auth, Postgres, RLS, Edge Functions);
- лендинги и сайты, включая дизайн, анимации, SEO и деплой;
- Telegram/Discord-ботов с веб-админкой, AI-ассистенты и автоматизацию;
- упаковку веб-приложений в Electron (Windows) и Capacitor (Android);
- Minecraft-моды и плагины: Fabric, NeoForge, Paper.

Не берём: CS2/SourceMod, античит, полную сборку игрового сервера, игры на Unity/Unreal и мобильные приложения с публикацией в сторах.

**Цены договорные:** стоимость зависит от объёма задачи и фиксируется после брифа. Публичных прайс-листов и «цен-ориентиров» нет — маленький лендинг и большое приложение не должны стоить одинаково.  
Оплата: 50% вперёд на карту, 50% после демо. Самозанятый, чек. Без звонков.

**Связь:** Telegram [@djerbbb](https://t.me/djerbbb) · GitHub: [Djerbbb](https://github.com/Djerbbb).

## Лицензия

MIT. Можно использовать в коммерческих серверах, менять, форкать.  
При перепродаже как отдельного продукта — укажи автора NIGHTCODE / CEF.LAB.
MIT распространяется на код и собственные материалы NIGHTCODE. Сторонние изображения и
товарные знаки (GTA V Enhanced, Minecraft и др.) остаются у их правообладателей.

## Дисклеймер

Это независимый демо-проект. Не связан с Rockstar Games, Cfx.re, Mojang или Valve.  
Все имена, суммы и сервер в демо вымышлены.  
Фоны: официальный кадр GTA V Enhanced (Steam) и официальный кадр Minecraft (Microsoft Store) —
используются для демонстрации интерфейсов; права принадлежат правообладателям.
Панель Minecraft на лендинге — концепт, а не скриншот готового мода.
Не используем пиратские клиенты, читы и обход лицензий.
