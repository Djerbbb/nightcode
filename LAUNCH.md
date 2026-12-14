# NIGHTCODE / CEF.LAB — запуск и «удочки» в сообщества

Цель: получить первые входящие обращения без платформ, холодных рассылок и звонков.  
Правило: **один полезный пост в сообществе, где самопрезентация разрешена**. Не дублировать одно и то же в 20 чатов, не писать владельцам серверов в личку без повода.

> Актуально на 14.12.2026: платные направления — FiveM UI, веб-приложения, боты, Electron/Capacitor, Minecraft-моды. Раздел 2.6 (CS2/SourceMod), сервер под ключ, античит и лаунчер под ключ не использовать. Свежие тексты — в `READY-TO-POST.md`.

---

## 1. Что публикуем первым

1. GitHub-репозиторий `nightcode-fivem-ui` (или `ceflab-fivem-ui-kit`):
   - README + скриншоты;
   - исходники;
   - живое демо (GitHub Pages, `docs/demo/`);
   - лендинг (GitHub Pages, `docs/`).
2. Пост-релиз на forum.cfx.re (English).
3. Короткий пост в FiveM Discord (showcase).
4. Пост в 1–2 русскоязычных FiveM-сообществах.
5. Пост в Minecraft-сообществе (плагины/сборки).
6. Пост в CS2/SourceMod-сообществе.
7. Пост в Discord-сообществе разработчиков/владельцев серверов (боты).
8. 5–10 тёплых личных сообщений знакомым: «знаешь кого-то, кто держит сервер?»

---

## 2. Тексты

### 2.1. GitHub Releases / описание релиза

**Заголовок:** CEF.LAB — open-source FiveM UI kit: HUD, phone, admin panel

**Текст:**

> Выложил бесплатное ядро интерфейсов для FiveM: HUD, телефон и админ-панель на React 19 + TypeScript + Vite.
>
> Внутри: игрок/деньги/статы/радар, телефон с сообщениями, банком, работами и такси, админка с игроками, репортами и логами. Есть `fxmanifest.lua`, client/server Lua и NUI-события.
>
> Демо: `https://djerbbb.github.io/nightcode/demo/`  
> Лендинг: `https://djerbbb.github.io/nightcode/`  
> Исходники: `https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip`
>
> MIT. Можно использовать на своих серверах. Кастомные интерфейсы, интеграции с ESX/QBCore/Qbox и сборка под ключ — пишите в Telegram `@djerbbb`.

### 2.2. forum.cfx.re (English, Releases / Showcase)

**Title:** [Release] CEF.LAB — Free React UI kit for FiveM (HUD, Phone, Admin Panel)

**Body:**

> Hey everyone,
>
> I built an open-source UI kit for FiveM and want to share the free core.
>
> **What's inside**
> - HUD: player, cash/bank, health, armor, hunger, thirst, stamina, radar, location, time
> - Phone: home screen, messages, bank, jobs, taxi, settings
> - Admin panel: players, search, reports, logs, quick actions (teleport, give cash, kick, ban)
> - Built with React 19 + TypeScript + Vite, plain CSS, no heavy UI library
> - `fxmanifest.lua`, `client.lua`, `server.lua` included
> - NUI events: `openPhone`, `closePhone`, `openAdmin`, `closeAdmin`, `toggleHud`, `setPlayer`
>
> **Demo:** `https://djerbbb.github.io/nightcode/demo/`  
> **Source (MIT):** `https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip`  
> **Landing / custom work:** `https://djerbbb.github.io/nightcode/`
>
> The demo data is mock data. The HUD accepts `setPlayer`; wire it to your framework and permissions for production.
>
> If you need a custom UI for your server (HUD, phone, admin panel, job UI), integrations with ESX/QBCore/Qbox, or a full server build — I do custom work. Payment via card (RU), 50% upfront, text-only. Telegram: `@djerbbb`.
>
> Feedback and PRs welcome.

**Правила:** проверить, что в разделе Releases/Showcase разрешены бесплатные релизы и ссылки на услуги; если ссылка на услуги запрещена — убрать последний абзац, оставить контакт в профиле.

### 2.3. FiveM Discord (showcase) — коротко

> Released a free React UI kit for FiveM: HUD, phone and admin panel. Open source (MIT).
>
> HUD with stats/radar, phone with bank/jobs/taxi, admin panel with reports/logs. React 19 + TypeScript + Vite, NUI included.
>
> Demo: `https://djerbbb.github.io/nightcode/demo/` · Source: `https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip`
>
> Custom UI / ESX/QBCore/Qbox integrations — DM or Telegram `@djerbbb`.

### 2.4. Русскоязычные FiveM-сообщества (Telegram/Discord, где можно)

> Ребята, выложил бесплатный открытый UI-кит для FiveM: HUD, телефон и админ-панель на React + TypeScript.
>
> Внутри: деньги/статы/радар, телефон с банком, работами и такси, админка с игроками и репортами. Есть `fxmanifest.lua`, Lua-обвязка и NUI-события. MIT — можно брать на свой сервер.
>
> Демо: `https://djerbbb.github.io/nightcode/`  
> Исходники: `https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip`
>
> Если нужен кастомный интерфейс под ваш сервер, интеграция с ESX/QBCore/Qbox или сборка под ключ — пишите в Telegram `@djerbbb`. Работаю по 50% предоплате, без звонков.

### 2.5. Minecraft-сообщества (Rubukkit / SpigotMC.ru / Discord / VK)

> Привет. Делаю кастомные плагины и оптимизацию для Paper/Folia: механики, мини-игры, TPS/лаги, донат-интеграции (ЮKassa/Telegram), сборка сервера под ключ.
>
> Не плагин за 500 ₽: беру задачи, где важны стабильность, производительность и удержание игроков. Есть примеры интерфейсов и работ: `https://djerbbb.github.io/nightcode/`.
>
> Если у вас есть сервер с онлайном 50+ и болит TPS, лаги или кастомная механика — напишите, посмотрю бесплатно и скажу, что можно сделать. Telegram `@djerbbb`.

**Где:** Rubukkit, SpigotMC.ru, Minecraft-чаты владельцев серверов, Discord-серверы по разработке плагинов. Проверить правила на рекламу; если нельзя — отвечать на запросы «ищу разработчика» в соответствующих ветках, а не создавать отдельную тему.

### 2.6. CS2 / SourceMod (HLMod, CSDevs, Discord)

> Привет. Пишу кастомные плагины и сборки для CS2/SourceMod: режимы, магазин/донат, кейсы, статистика, античит-конфиги, интеграции с MySQL/LR WEB.
>
> Есть портфолио и примеры работ: `https://djerbbb.github.io/nightcode/`. Работаю по ТЗ, 50% предоплата, исходники после сдачи. Без читов и обхода лицензий — только серверная разработка.
>
> Если нужен плагин под ваш сервер или доработка существующего — напишите, обсудим. Telegram `@djerbbb`.

**Где:** HLMod, CSDevs, тематические Discord/Telegram. Если реклама запрещена — искать разделы «Ищу исполнителя» и отвечать по делу, а не спамить.

### 2.7. Discord-сообщества разработчиков/владельцев серверов

> Делаю ботов для игровых сообществ: верификация, роли, тикеты, статус сервера, донат-алерты, модерация. Node.js/TypeScript, база, админка.
>
> Плюс могу собрать всё в одном стиле: бот + лендинг + лаунчер. Примеры тут: `https://djerbbb.github.io/nightcode/`.
>
> Если нужен бот под ваш сервер — напишите в Telegram `@djerbbb`, обсудим ТЗ текстом.

### 2.8. Тёплые личные сообщения (не массовая рассылка)

> Привет! Запустил новое направление: интерфейсы и плагины для игровых серверов (FiveM, Minecraft, CS2, Discord).
>
> Если у тебя или знакомых есть сервер, которому нужен HUD/телефон/админка или кастомный плагин — скинь, пожалуйста, контакт или перешли это сообщение. Первым 3 клиентам сделаю дешевле за отзыв.
>
> Демо: `https://djerbbb.github.io/nightcode/`

**Кому:** 5–10 знакомых, которые играют в GTA RP, Minecraft, CS2 или админят серверы. Не писать всем подряд.

---

## 3. Ответ на первое сообщение «сколько стоит?»

> Привет! Чтобы назвать точную цену, задам 5 вопросов:
> 1. Что за сервер/проект и на какой платформе (FiveM, Minecraft Paper/Folia, CS2, Discord)?
> 2. Что нужно: HUD, телефон, админка, плагин, сборка, бот или лаунчер?
> 3. Какие функции обязательны, а какие можно отложить?
> 4. Есть ли референсы/примеры, которые нравятся?
> 5. К какому сроку нужно?
>
> После ответов пришлю фиксированную цену и срок. Работаю по 50% предоплате, исходники после сдачи. Без звонков.

---

## 4. Первые 14 дней

- День 1–2: опубликовать репозиторий и лендинг, проверить демо.
- День 3–5: forum.cfx.re + FiveM Discord + русское FiveM-сообщество.
- День 6–8: Minecraft-сообщество + CS2-сообщество.
- День 9–10: Discord-сообщество + 5 тёплых контактов.
- День 11–14: отвечать на входящие, сделать первый платный заказ (можно 4 990–9 990 ₽ за кастомизацию/небольшой ресурс).

**Метрики:** 3+ содержательных ответа/лайка на релиз, 1+ входящий запрос за 7–10 дней, 1 пилотный заказ за 14–21 день.

---

## 5. Ограничения

- Не использовать пиратские клиенты, читы и обход лицензий.
- Не выдавать демо-данные за реальных клиентов.
- Не обещать «гарантию победы» или «доход» — только конкретный объём работ.
- Не публиковать номер карты в открытых постах. Реквизиты — только в личном чате после согласования ТЗ.
- Соблюдать правила каждого сообщества: где реклама запрещена — не публиковать её.
