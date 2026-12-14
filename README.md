# NIGHTCODE · CEF.LAB — FiveM UI Kit

Открытый React-кит интерфейсов для FiveM: **HUD**, **игровой телефон** и **админ-панель**.  
Next.js не нужен: Vite + React 19 + TypeScript + чистый CSS. Собирается в NUI, подключается к Lua.

![HUD](screens/01-hud.png)

## Что внутри

- **HUD** — игрок, деньги, здоровье, броня, голод, жажда, выносливость, радар, локация и время.
- **Телефон** — домашний экран, сообщения с чатом, банк с переводами, работы, такси, настройки.
- **Админ-панель** — игроки, поиск, репорты, логи, быстрый действия (телепорт, деньги, кик, бан).
- **Демо-режим** — кнопки в верхней панели или клавиши `F1` / `F2` / `H`.
- **NUI-интеграция** — `fxmanifest.lua`, `client.lua`, `server.lua`, события открытия/закрытия.
- **Живое демо** — `docs/demo/index.html` (или GitHub Pages после публикации).

**Публичные ссылки сейчас:**
- Лендинг: https://djerbbb.github.io/nightcode/
- Демо: https://djerbbb.github.io/nightcode/demo/
- Видео-демо (20 сек): https://djerbbb.github.io/nightcode/downloads/nightcode-demo.webm
- GitHub: https://github.com/Djerbbb/nightcode
- Исходники архивом (MIT): https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip
- Резервное зеркало (Tailscale): https://dsh-laptop.tail2bd678.ts.net:8443/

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
- `docs/index.html` — лендинг NIGHTCODE; `docs/demo/` — собранное демо для GitHub Pages.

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
```

## Кастомизация

- Цвета — CSS-переменные в `src/styles.css` (`--lime`, `--cyan`, `--orange`).
- Контент и цены — `src/data.ts`.
- HUD — `src/components/Hud.tsx`.
- Телефон — `src/components/Phone.tsx`.
- Админка — `src/components/AdminPanel.tsx`.
- Логотип и название сервера — в `Hud.tsx`, `AdminPanel.tsx` и `src/styles.css`.

## Что можно заказать отдельно

Этот репозиторий — бесплатное ядро. Под конкретный сервер делаю:

- кастомный HUD/телефон/админку под ваш бренд;
- интеграцию с ESX/QBCore/Qbox, MySQL, заработками, домами, транспортом;
- магазин, донат, работы, такси, репутацию;
- сборку сервера под ключ;
- Minecraft-плагины, CS2/SourceMod, Discord-ботов и лаунчеры.

**Цены-ориентиры:** UI-пакет — 9 900–29 900 ₽, кастомный ресурс — 5 900–19 900 ₽, сервер под ключ — 19 900–49 900 ₽.  
Оплата: 50% вперёд на карту, 50% после демо. Самозанятый, чек. Без звонков.

**Связь:** Telegram [@djerbbb](https://t.me/djerbbb) · GitHub: [Djerbbb](https://github.com/Djerbbb).

## Лицензия

MIT. Можно использовать в коммерческих серверах, менять, форкать.  
При перепродаже как отдельного продукта — укажи автора NIGHTCODE / CEF.LAB.

## Дисклеймер

Это независимый демо-проект. Не связан с Rockstar Games, Cfx.re или Mojang.  
Все имена, суммы и сервер в демо вымышлены.  
Не используем пиратские клиенты, читы и обход лицензий.
